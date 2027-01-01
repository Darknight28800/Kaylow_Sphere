import { randomBytes } from 'node:crypto';
import { mkdir, readdir, rename, stat, unlink, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import path from 'node:path';
import type { ContactPayload } from './mailer';

/**
 * Copie de secours des demandes de contact, un fichier texte par demande.
 *
 * Le fichier est écrit AVANT l'envoi de l'e-mail (« …_NON-ENVOYE.txt »), puis
 * renommé « …_ENVOYE.txt » si l'envoi réussit : tout ce qui reste marqué
 * NON-ENVOYE est une demande à traiter à la main.
 *
 * Le dossier est hors du site (dossier personnel du compte d'hébergement) : il
 * n'est pas accessible depuis le web et n'est pas remplacé au déploiement.
 */
const FOLDER = 'kaylowsphere-demandes';
const RETENTION_DAYS = 90;
const FILE_PATTERN = /^\d{4}-\d{2}-\d{2}_.+_(NON-ENVOYE|ENVOYE)\.txt$/;

function backupDir(): string | null {
  if (process.env.CONTACT_BACKUP_DIR) return process.env.CONTACT_BACKUP_DIR;
  // En dev, rien n'est écrit sauf demande explicite.
  return process.env.NODE_ENV === 'production' ? path.join(homedir(), FOLDER) : null;
}

/** Enregistre la demande. Renvoie le chemin du fichier, ou null en cas d'échec. */
export async function saveContact(data: ContactPayload): Promise<string | null> {
  const dir = backupDir();
  if (!dir) return null;

  try {
    await mkdir(dir, { recursive: true, mode: 0o700 });
    const now = new Date();
    const stamp = now.toISOString().slice(0, 19).replace('T', '_').replace(/:/g, '-');
    const id = `${data.ref ?? 'SANS-REF'}-${randomBytes(3).toString('hex')}`;
    const file = path.join(dir, `${stamp}_${id}_NON-ENVOYE.txt`);
    const content = [
      `Référence    : ${data.ref ?? '—'}`,
      `Nom          : ${data.name}`,
      `E-mail       : ${data.email}`,
      `Téléphone    : ${data.phone || 'Non communiqué'}`,
      `Métier       : ${data.trade || 'Non précisé'}`,
      `Type projet  : ${data.projectType ?? 'Non précisé'}`,
      `Reçu le      : ${now.toLocaleString('fr-FR', { timeZone: 'Europe/Paris' })}`,
      '',
      'Message :',
      data.message,
      '',
    ].join('\n');
    await writeFile(file, content, { encoding: 'utf8', mode: 0o600, flag: 'wx' });
    await purgeOldFiles(dir).catch((err) => console.error('[backup] Échec de la purge :', err));
    return file;
  } catch (err) {
    console.error('[backup] Échec de la sauvegarde :', err);
    return null;
  }
}

/** Marque la demande comme envoyée par e-mail. */
export async function markSent(file: string): Promise<void> {
  try {
    await rename(file, file.replace(/_NON-ENVOYE\.txt$/, '_ENVOYE.txt'));
  } catch (err) {
    console.error('[backup] Échec du renommage :', err);
  }
}

/** Supprime les copies plus anciennes que la durée annoncée dans /confidentialite. */
async function purgeOldFiles(dir: string): Promise<void> {
  const limit = Date.now() - RETENTION_DAYS * 24 * 60 * 60_000;
  for (const name of await readdir(dir)) {
    if (!FILE_PATTERN.test(name)) continue;
    const file = path.join(dir, name);
    if ((await stat(file)).mtimeMs < limit) await unlink(file);
  }
}
