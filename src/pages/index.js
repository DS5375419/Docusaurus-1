
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

export default function Home() {
  return (
    <Layout
      title="Home"
      description="Fintech Organisation Knowledge Centre">

      <header className="hero hero--primary">
        <div className="container">
          <h1 className="hero__title">
            Welcome to Fintech Organisation
          </h1>

          <p className="hero__subtitle">
            Your central knowledge hub for products, technology,
            insights and organisational resources.
          </p>

          <div>
            <Link
              className="button button--secondary button--lg"
              to="/knowledge-centre">
              Explore the Knowledge Centre
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="container margin-vert--lg">
          <h2>Discover Our Knowledge Centre</h2>

          <p>
            Explore a structured collection of information designed
            to help employees, business users, technology teams and
            other stakeholders understand our products, solutions,
            processes and areas of expertise.
          </p>
        </section>
      </main>

    </Layout>
  );
}
