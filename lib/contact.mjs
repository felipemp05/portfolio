// Pure contract, shared by the server route and automated tests.
// No personal contact information is stored here.
const forbiddenHeaderChars = /[\r\n\u0000]/;
export function config(env) {
  const token = env.RESEND_API_KEY?.trim();
  const from = env.CONTACT_FROM?.trim();
  const to = env.CONTACT_TO?.trim();
  return token && from && to && !forbiddenHeaderChars.test(from + to) ? { token, from, to } : null;
}
export function validateContact(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const name = typeof value.name === 'string' ? value.name.trim() : '';
  const email = typeof value.email === 'string' ? value.email.trim() : '';
  const message = typeof value.message === 'string' ? value.message.trim() : '';
  const website = typeof value.website === 'string' ? value.website.trim() : '';
  if (website || name.length < 2 || name.length > 100 || forbiddenHeaderChars.test(name) ||
      email.length > 254 || forbiddenHeaderChars.test(email) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      message.length < 10 || message.length > 4000) return null;
  return { name, email, message };
}
export async function sendContact(input, settings, fetcher = fetch) {
  const res = await fetcher('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + settings.token, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: settings.from, to: [settings.to], reply_to: input.email,
      subject: 'Nuevo mensaje del portafolio / New portfolio message',
      text: `Nombre / Name: ${input.name}\nCorreo / Email: ${input.email}\n\n${input.message}` }),
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) return false;
  const payload = await res.json();
  return typeof payload.id === 'string' && payload.id.length > 0;
}
