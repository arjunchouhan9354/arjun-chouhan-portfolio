// Notice period ends 31 Dec 2026. From 1 Jan 2027 (midnight India time)
// the site switches to "Immediate Joiner" automatically, using the visitor's clock.
export const NOTICE_END = new Date('2027-01-01T00:00:00+05:30');

export const isAfterNotice = (now = new Date()) => now.getTime() >= NOTICE_END.getTime();

export function getWorkStatus(now = new Date()) {
  if (isAfterNotice(now)) {
    return {
      availability: 'Immediate Joiner – Available Now',
      availabilityNote:
        'Available to join immediately for Full Stack, MERN Stack, React/Next.js Frontend, or Node.js Backend engineering roles.',
      kifwatEnd: 'Dec 2026',
      kifwatBadge: 'Most Recent',
      resumePdfPath: '/Arjun_Chouhan_MERN_Developer-Jan.pdf',
    };
  }
  return {
    availability: 'Serving Notice Period – Immediate Joiner',
    availabilityNote:
      'Serving notice period (last day 31 Dec 2026) and available as an immediate joiner for Full Stack, MERN Stack, React/Next.js Frontend, or Node.js Backend engineering roles.',
    kifwatEnd: 'Present',
    kifwatBadge: 'Current Role',
    resumePdfPath: '/Arjun_Chouhan_MERN_Developer.pdf',
  };
}
