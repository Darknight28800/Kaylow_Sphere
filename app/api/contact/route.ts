import { NextResponse } from 'next/server';
import { z } from 'zod';
import { keepAlertKeyAlive, sendAlert } from '@/lib/alert';
import { markSent, saveContact } from '@/lib/contact-backup';
import { clientIp, forwardedChain, isAllowedOrigin } from '@/lib/http';
import { sendContactEmail } from '@/lib/mailer';
import { createRateLimiter } from '@/lib/rate-limit';
import { site } from '@/lib/site';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const required = (msg: string) => ({ error: msg });

const schema = z.object({
  name: z.string(required('Indiquez votre nom')).trim().min(2, 'Nom trop court').max(120),
  email: z
    .string(required('Indiquez votre adresse e-mail'))
    .trim()
    .email('Adresse e-mail invalide')
    .max(180),
  phone: z.string().trim().max(30, 'Numéro de téléphone trop long').optional(),
  trade: z.string().trim().max(120, 'Métier : 120 caractères maximum').optional(),
  projectType: z.string().trim().max(80).optional(),
  message: z
    .string(required('Écrivez votre message'))
    .trim()
    .min(10, 'Message trop court')
    .max(5000),
  // Référence du ticket affiché au visiteur (ex. KS-7F3K), reprise dans l'e-mail
  ref: z
    .string()
    .regex(/^KS-[A-Z0-9]{4}$/)
    .optional()
    .catch(undefined),
  // Champ anti-robot masqué. Nom neutre : « company » pouvait être rempli par le
  // navigateur du visiteur, et sa demande était perdue.
  control: z.string().max(200).nullish(),
});

// 5 envois / 15 min / visiteur, et un plafond global (toutes IP confondues)
// qui borne le spam même si l'IP est falsifiée (cf. lib/http.ts).
const perIp = createRateLimiter({ windowMs: 15 * 60_000, max: 5 });
const global = createRateLimiter({ windowMs: 60 * 60_000, max: 30 });

const TOO_MANY = 'Trop de demandes envoyées. Merci de réessayer dans quelques minutes.';

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) {
    return NextResponse.json({ error: 'Origine non autorisée.' }, { status: 403 });
  }

  const ip = clientIp(request);
  if (!perIp.hit(ip).ok || !global.hit('all').ok) {
    return NextResponse.json({ error: TOO_MANY }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Requête invalide.' }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Données invalides.' },
      { status: 400 },
    );
  }

  // Champ anti-robot rempli → on répond OK sans rien envoyer.
  if (parsed.data.control) {
    return NextResponse.json({ ok: true });
  }

  // Copie de secours AVANT l'envoi : une panne SMTP ne fait plus perdre la demande.
  const file = await saveContact(parsed.data);
  const saved = file !== null;

  try {
    await sendContactEmail({ ...parsed.data, meta: { ip, chain: forwardedChain(request) } });
    if (file) await markSent(file);
    const alertReady = await keepAlertKeyAlive();
    // `saved` et `alertReady` : contrôle de la sauvegarde et de la clé Brevo en prod.
    return NextResponse.json({ ok: true, saved, alertReady });
  } catch (err) {
    console.error('[api/contact] Échec de l’envoi :', err);
    const code = smtpErrorCode(err);
    const alerted = await sendAlert(
      '⚠️ Formulaire kaylowsphere.com : une demande n’est pas partie',
      [
        'Le formulaire du site n’a pas pu envoyer une demande vers votre boîte mail.',
        '',
        `Référence : ${parsed.data.ref ?? '—'}`,
        `Erreur : ${code}`,
        saved
          ? 'La demande est sauvegardée : hPanel → Gestionnaire de fichiers → dossier kaylowsphere-demandes, fichier « NON-ENVOYE ».'
          : 'ATTENTION : la sauvegarde a échoué aussi. Le visiteur a été invité à écrire par e-mail.',
      ].join('\n'),
    );

    // Demande conservée ET David prévenu : pour le visiteur, elle est bien reçue.
    if (saved && alerted) return NextResponse.json({ ok: true, saved, code });

    return NextResponse.json(
      {
        error: `Le message n'a pas pu être envoyé pour le moment. Vous pouvez m'écrire directement à ${site.email}.`,
        // Catégorie grossière, sans détail sensible : permet de diagnostiquer
        // la prod sans accès aux journaux de l'hébergeur.
        code,
        saved,
        alerted,
      },
      { status: 502 },
    );
  }
}

/** Classe une erreur nodemailer en grande famille (aucune valeur de config exposée). */
function smtpErrorCode(err: unknown): string {
  const e = err as { code?: string; responseCode?: number; message?: string };
  if (e?.message?.startsWith('Configuration SMTP incomplète')) return 'smtp_config';
  if (e?.code === 'EAUTH' || e?.responseCode === 535) return 'smtp_auth';
  if (['ECONNECTION', 'ETIMEDOUT', 'ECONNREFUSED', 'ESOCKET', 'EDNS'].includes(e?.code ?? ''))
    return 'smtp_connect';
  if (e?.code === 'EENVELOPE' || e?.responseCode === 550 || e?.responseCode === 553)
    return 'smtp_envelope';
  return 'smtp_other';
}
