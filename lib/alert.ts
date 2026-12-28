import { site } from './site';

/**
 * Alerte par e-mail via l'API Brevo, indépendante de la boîte Hostinger : elle
 * doit fonctionner justement quand le SMTP est en panne. ALERT_EMAIL doit donc
 * être une adresse HORS de kaylowsphere.com.
 *
 * Ne JAMAIS y mettre de données du visiteur (nom, e-mail, message) : seulement
 * la référence et la nature de la panne.
 */
export async function sendAlert(subject: string, text: string): Promise<boolean> {
  const apiKey = process.env.BREVO_API_KEY;
  const to = process.env.ALERT_EMAIL;
  if (!apiKey || !to) return false;

  try {
    const res = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'api-key': apiKey },
      body: JSON.stringify({
        // Expéditeur déjà validé dans Brevo.
        sender: { name: `Alerte ${site.name}`, email: 'facture@kaylowsphere.com' },
        to: [{ email: to }],
        subject,
        textContent: text,
      }),
      signal: AbortSignal.timeout(8_000),
    });
    if (!res.ok) console.error('[alert] Brevo a répondu', res.status);
    return res.ok;
  } catch (err) {
    console.error('[alert] Brevo injoignable :', err instanceof Error ? err.name : 'erreur');
    return false;
  }
}

/**
 * Garde la clé Brevo active : elle expire après 90 jours sans utilisation, or
 * une alerte ne part presque jamais. Simple lecture de compteurs : aucun e-mail
 * envoyé, aucune donnée du visiteur transmise.
 * Renvoie true si la clé est acceptée.
 */
export async function keepAlertKeyAlive(): Promise<boolean> {
  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey || !process.env.ALERT_EMAIL) return false;

  try {
    const res = await fetch('https://api.brevo.com/v3/smtp/statistics/aggregatedReport?days=1', {
      headers: { 'api-key': apiKey },
      cache: 'no-store',
      signal: AbortSignal.timeout(3_000),
    });
    if (!res.ok) console.error('[alert] Clé Brevo refusée :', res.status);
    return res.ok;
  } catch (err) {
    console.error('[alert] Brevo injoignable :', err instanceof Error ? err.name : 'erreur');
    return false;
  }
}
