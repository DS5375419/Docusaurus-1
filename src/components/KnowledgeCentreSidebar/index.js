
import Link from '@docusaurus/Link';

const domains = [
  {
    label: 'Products & Solutions',
    to: '/docs/products-solutions/',
  },
  {
    label: 'Documentation & Support',
    to: '/docs/documentation-support/',
  },
  {
    label: 'Knowledge & Insights',
    to: '/docs/knowledge-insights/',
  },
  {
    label: 'People & Organization',
    to: '/docs/people-organization/',
  },
  {
    label: 'Learning & Development',
    to: '/docs/learning-development/',
  },
];

export default function KnowledgeCentreSidebar() {
  return (
    <aside className="knowledge-sidebar">
      <h3>Knowledge Domains</h3>
    <div className="knowledge-sidebar-active">
    Knowledge Centre Home
    </div>
      <nav aria-label="Knowledge Centre domains">
        {domains.map((domain) => (
          <div key={domain.to} style={{marginBottom: '16px'}}>
            <Link
              to={domain.to}
              style={{
                color: 'var(--ifm-font-color-base)',
                fontWeight: 500,
                textDecoration: 'none',
              }}
            >
              {domain.label}
            </Link>
          </div>
        ))}
      </nav>
    </aside>
  );
}
