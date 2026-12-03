import Link from 'next/link';
import { FOUNDER } from '@/config/site';

export function MadeBy() {
  return (
    <p
      style={{
        fontSize: '0.875rem',
        color: 'var(--muted, #64748b)',
        margin: '16px 0',
        lineHeight: 1.5,
      }}
    >
      Built by {FOUNDER.name} with AI coding assistants (Google Gemini and Claude). Karan
      reviews every page before it is published.{' '}
      <Link href="/editorial-policy/" style={{ color: 'inherit', textDecoration: 'underline' }}>
        How we build and check our tools
      </Link>
    </p>
  );
}

export default MadeBy;
