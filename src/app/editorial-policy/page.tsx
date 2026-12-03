import type { Metadata } from 'next';
import Link from 'next/link';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import { buildMetadata } from '@/components/seo/buildMetadata';
import { ROUTES } from '@/lib/routes';
import { OWNER_EMAIL, SITE_NAME, SITE_URL } from '@/config/site';

const ROUTE = ROUTES.editorialPolicy;

export const metadata: Metadata = buildMetadata({
  title: ROUTE.title,
  description: ROUTE.description,
  path: ROUTE.path,
});

const breadcrumbs = [
  { name: 'Home', path: '/' },
  { name: 'Editorial Policy', path: ROUTE.path },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${SITE_URL}${ROUTE.path}#webpage`,
  url: `${SITE_URL}${ROUTE.path}`,
  name: ROUTE.title,
  description: ROUTE.description,
  datePublished: ROUTE.published,
  dateModified: ROUTE.updated,
};

export default function EditorialPolicyPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <Section>
        <Container size="narrow">
          <Breadcrumbs items={breadcrumbs} />
          <article className="prose">
            <h1>Editorial &amp; AI Policy</h1>
            <p>
              <strong>Published:</strong> {ROUTE.published} &middot;{' '}
              <strong>Last updated:</strong> {ROUTE.updated}
            </p>
            <p>
              This page explains how calculators, converters, and guides on {SITE_NAME} are built,
              checked, and maintained.
            </p>

            <h2>How tools are built</h2>
            <p>
              {SITE_NAME} is run by Karan Kumar. For each tool, Karan decides what it should do and
              writes the specification. The code, formulas and explanatory text are then written by AI
              coding assistants (Google Gemini in Antigravity, and Anthropic&rsquo;s Claude). Karan reads
              every page before it is published. Every calculator runs locally in your browser, and
              what you type into a tool is never sent to us.
            </p>

            <h2>How formulas and defaults are sourced and checked</h2>
            <ul>
              <li>
                <strong>Published formulas:</strong> Mathematical, financial, and engineering
                formulas are implemented from standard reference equations, and the calculation
                code is covered by automated unit tests. Numbers are not checked by hand, so if a
                result looks wrong, please tell us.
              </li>
              <li>
                <strong>Editable defaults:</strong> Where material densities or waste factors vary,
                tools expose editable inputs rather than locking you into a single assumption. Where
                we have no source for a local price or labour rate, you enter your own number instead
                of us guessing one.
              </li>
              <li>
                <strong>Sources:</strong> Reference defaults cite the underlying standard or
                public source where applicable.
              </li>
            </ul>

            <h2>What &ldquo;Last updated&rdquo; means</h2>
            <p>
              The &ldquo;Last updated&rdquo; date on a page changes only when there is a
              significant update to the tool&apos;s formula, defaults, sources, main content, or
              structured data. Styling, layout, and code refactoring changes do not bump the
              date.
            </p>

            <h2>How corrections work</h2>
            <p>
              If you spot a wrong number, a broken assumption, or an unclear explanation, email{' '}
              <a href={`mailto:${OWNER_EMAIL}`}>{OWNER_EMAIL}</a> or use the{' '}
              <Link href="/contact/">contact page</Link>. Confirmed issues are fixed, and the
              page&apos;s &ldquo;Last updated&rdquo; date changes when the fix affects a number, formula or source.
            </p>

            <h2>No paid placements or ads at present</h2>
            <p>
              {SITE_NAME} does not accept paid placements, sponsored tool rankings, or affiliate
              promotions, and currently displays no third-party advertising.
            </p>
          </article>
        </Container>
      </Section>
    </>
  );
}
