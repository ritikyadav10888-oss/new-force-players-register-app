import { Mail, Phone } from 'lucide-react';

/** Organizer contacts are stored one per line, e.g. "Viraj - 9321279077" or an email address. */
export function organizerContacts(raw?: string | null) {
  return String(raw || '')
    .split(/\r?\n|;/)
    .map((text) => text.trim())
    .filter(Boolean)
    .map((text) => {
      const email = text.match(/[^\s<>(),]+@[^\s<>(),]+\.[a-z]{2,}/i)?.[0];
      const digits = text.replace(/\D/g, '');
      const href = email ? `mailto:${email}` : digits.length >= 8 ? `tel:${digits.slice(-10)}` : '';
      return { text, href, email: Boolean(email) };
    });
}

export function OrganizerContactLinks({ raw, className }: { raw?: string | null; className?: string }) {
  return (
    <>
      {organizerContacts(raw).map((c) =>
        c.href ? (
          <a key={c.text} href={c.href} className={className} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            {c.email ? <Mail size={15} aria-hidden /> : <Phone size={15} aria-hidden />} {c.text}
          </a>
        ) : (
          <span key={c.text} className={className}>
            {c.text}
          </span>
        )
      )}
    </>
  );
}
