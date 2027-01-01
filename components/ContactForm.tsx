'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Icon from './Icon';
import ReceiptPrinter, { type PrinterPhase, type Receipt } from './ReceiptPrinter';

type Status = 'idle' | 'sending' | 'success' | 'error';

/** Référence courte et lisible pour le ticket, ex. KS-7F3K. */
function makeRef() {
  return `KS-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
}

const PROJECT_TYPES = [
  'Création ou refonte de site',
  'Application métier',
  'Automatisation ou IA',
  'Logiciel par abonnement',
  'Maquette seule',
  'Suivi ou modification de site',
  'Je ne sais pas encore',
];

/** /contact?besoin=web → besoin déjà choisi quand on vient d'une page d'activité. */
const FROM_PAGE: Record<string, string> = {
  web: PROJECT_TYPES[0],
  solutions: PROJECT_TYPES[1],
  automate: PROJECT_TYPES[2],
  saas: PROJECT_TYPES[3],
};

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const [printed, setPrinted] = useState(false);
  const [need, setNeed] = useState('');

  useEffect(() => {
    const from = new URLSearchParams(window.location.search).get('besoin');
    if (from && FROM_PAGE[from]) setNeed(FROM_PAGE[from]);
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const draft: Receipt = {
      ref: makeRef(),
      name: String(data.get('name') ?? '').trim(),
      projectType: String(data.get('projectType') || 'À préciser'),
      date: new Date(),
    };

    // Honeypot anti-spam : champ masqué, rempli uniquement par les robots.
    if (data.get('ks_control')) {
      setReceipt(draft);
      setStatus('success');
      form.reset();
      return;
    }

    if (!data.get('consent')) {
      setStatus('error');
      setErrorMsg('Merci de cocher la case de consentement pour que je puisse vous répondre.');
      return;
    }

    setStatus('sending');
    setErrorMsg('');
    setPrinted(false);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          phone: data.get('phone'),
          trade: data.get('trade'),
          projectType: data.get('projectType') || undefined,
          ref: draft.ref,
          control: data.get('ks_control'),
          message: data.get('message'),
        }),
      });

      if (!res.ok) {
        const body = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(body?.error ?? "L'envoi a échoué.");
      }

      setReceipt(draft);
      setStatus('success');
      form.reset();
    } catch (err) {
      setStatus('error');
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "L'envoi a échoué. Vous pouvez aussi m'écrire directement par e-mail.",
      );
    }
  }

  const printing = status === 'sending' || status === 'success';
  const phase: PrinterPhase = status === 'sending' ? 'sending' : printed ? 'done' : 'printing';

  return (
    <>
      {/* Imprimante : visible pendant l'envoi puis pour le ticket récapitulatif */}
      {printing && (
        <div className="flex flex-col items-center gap-8 py-4">
          <ReceiptPrinter
            phase={phase}
            receipt={status === 'success' ? receipt : null}
            onPrinted={() => setPrinted(true)}
          />
          {printed && (
            <div className="max-w-sm text-center">
              <p className="prose-light">
                Je reviens vers vous sous 48 h ouvrées. Pensez à vérifier vos spams si vous ne
                recevez rien.
              </p>
              <button
                type="button"
                onClick={() => {
                  setStatus('idle');
                  setReceipt(null);
                  setPrinted(false);
                }}
                className="link-arrow mt-5"
              >
                Envoyer un autre message
                <Icon name="arrow-right" className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* Le formulaire reste monté pendant l'envoi : en cas d'erreur, la saisie est conservée */}
      <div className={printing ? 'hidden' : 'glass-panel'}>
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Nom" name="name" required autoComplete="name" />
            <Field
              label="E-mail"
              name="email"
              type="email"
              required
              autoComplete="email"
              inputMode="email"
            />
            <Field label="Téléphone" name="phone" type="tel" autoComplete="tel" inputMode="tel" />
            <Field label="Votre métier" name="trade" placeholder="Plombier, association…" />
          </div>

          <div>
            <label htmlFor="projectType" className="mb-1.5 block text-sm font-medium text-white/80">
              Votre besoin
            </label>
            <select
              id="projectType"
              name="projectType"
              className="w-full rounded-xl border border-white/15 bg-white/[0.03] px-3.5 py-2.5 text-sm text-white focus:border-accent"
              value={need}
              onChange={(e) => setNeed(e.target.value)}
            >
              <option value="">Choisissez…</option>
              {PROJECT_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-white/80">
              Votre message <span className="text-accent">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              minLength={10}
              placeholder="Ce qui vous manque aujourd'hui, en quelques mots. Un lien vers votre site si vous en avez un."
              className="w-full rounded-xl border border-white/15 bg-white/[0.03] px-3.5 py-2.5 text-sm text-white placeholder:text-white/45 focus:border-accent"
            />
          </div>

          {/* Honeypot — masqué aux humains */}
          <div aria-hidden="true" className="hidden">
            <input name="ks_control" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          <label className="flex items-start gap-3 text-sm text-white/70">
            <input
              type="checkbox"
              name="consent"
              className="mt-0.5 h-4 w-4 rounded border-white/25 bg-navy accent-brand"
            />
            <span>
              J&apos;accepte que ces informations soient utilisées pour me recontacter au sujet de
              ma demande. <span className="text-accent">*</span>
            </span>
          </label>

          {status === 'error' && (
            <p
              className="rounded-lg border border-red-400/30 bg-red-400/10 px-3.5 py-2.5 text-sm text-red-200"
              role="alert"
            >
              {errorMsg}
            </p>
          )}

          <button type="submit" className="btn-primary w-full" disabled={status === 'sending'}>
            {status === 'sending' ? 'Envoi en cours…' : 'Envoyer ma demande'}
            {status !== 'sending' && <Icon name="arrow-right" className="h-4 w-4" />}
          </button>
          <p className="text-center text-sm text-white/60">
            Réponse sous 48 h ouvrées. Gratuit et sans engagement.
          </p>
        </form>
      </div>
    </>
  );
}

interface FieldProps {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  inputMode?: 'email' | 'text' | 'tel';
  placeholder?: string;
}

function Field({
  label,
  name,
  type = 'text',
  required,
  autoComplete,
  inputMode,
  placeholder,
}: FieldProps) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-white/80">
        {label} {required && <span className="text-accent">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        inputMode={inputMode}
        placeholder={placeholder}
        className="w-full rounded-xl border border-white/15 bg-white/[0.03] px-3.5 py-2.5 text-sm text-white placeholder:text-white/45 focus:border-accent"
      />
    </div>
  );
}
