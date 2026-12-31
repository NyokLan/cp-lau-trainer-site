import site from './content/settings/site.json';

/** Site base path ('' normally, '/cp-lau-trainer-site' on a GitHub Pages project site). */
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Prefix an internal path or uploaded image (e.g. '/courses', '/uploads/x.jpg') with the base path. */
export const u = (p?: string) => (p && p.startsWith('/') && !p.startsWith('//') ? BASE + p : p || '');

/** WhatsApp click-to-chat link with an optional subject (e.g. a course name). */
export function waLink(subject?: string): string {
  const number = String(site.whatsapp).replace(/[^0-9]/g, '');
  const text = subject ? `${site.whatsappMessage} ${subject}.` : `${site.whatsappMessage} your training programs.`;
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

export const themeClass = (theme = '') => 't-' + theme.toLowerCase().replace(/[^a-z0-9]+/g, '-');

export function fmtDate(d: Date) {
  return {
    day: d.toLocaleDateString('en-MY', { day: 'numeric', timeZone: 'Asia/Kuala_Lumpur' }),
    mon: d.toLocaleDateString('en-MY', { month: 'short', timeZone: 'Asia/Kuala_Lumpur' }),
    full: d.toLocaleDateString('en-MY', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kuala_Lumpur' }),
  };
}

export { site };
