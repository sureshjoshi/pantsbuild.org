import React from "react";
import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import CodeBlock from "@theme/CodeBlock";
import VersionedDocsLink from "@site/src/components/VersionedDocsLink";
import InstallCommand from "@site/src/components/home/InstallCommand";
import TerminalDemo from "@site/src/components/home/TerminalDemo";
import LogoMarquee from "@site/src/components/home/LogoMarquee";
import styles from "./index.module.css";

const LANGUAGES = [
  { label: "Python", path: "docs/python/overview" },
  { label: "Go", path: "docs/go" },
  { label: "JVM", path: "docs/jvm/java-and-scala" },
  { label: "JavaScript & TS", path: "docs/javascript/overview" },
  { label: "Docker", path: "docs/docker" },
  { label: "Shell", path: "docs/shell" },
  { label: "Terraform", path: "docs/terraform" },
  { label: "Helm", path: "docs/helm" },
];

const SAMPLE_BUILD = `python_sources()

python_tests(name="tests")

# Dependencies are inferred from imports.
# Run \`pants tailor\` to generate BUILD files.`;

const SAMPLE_PLUGIN = `@rule(desc="Package custom artifact", level=LogLevel.DEBUG)
async def package_artifact(field_set: CustomFieldSet) -> BuiltPackage:
    sources = await hydrate_sources(
        HydrateSourcesRequest(field_set.sources), **implicitly()
    )
    return BuiltPackage(digest=sources.snapshot.digest, artifacts=())

def rules():
    return collect_rules()`;

const PATHWAYS = [
  {
    eyebrow: "5-minute setup",
    title: "Get Started",
    description:
      "Install Pants, generate your initial pants.toml and BUILD files, and run your first cached test suite.",
    cta: "Start the guide",
    path: "docs/getting-started",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        width="22"
        height="22"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 12h14" />
        <path d="m13 5 7 7-7 7" />
      </svg>
    ),
  },
  {
    eyebrow: "Mental model",
    title: "Core Concepts",
    description:
      "Understand goals, targets, dependency inference, hermetic sandboxes, and fine-grained caching.",
    cta: "Explore concepts",
    path: "docs/using-pants/key-concepts",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        width="22"
        height="22"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    ),
  },
  {
    eyebrow: "Lookup",
    title: "CLI & Config Reference",
    description:
      "Search 350+ goals, subsystems, targets, BUILD file symbols, and pants.toml options.",
    cta: "Browse reference",
    path: "reference/global-options",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        width="22"
        height="22"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      </svg>
    ),
  },
  {
    eyebrow: "Customization",
    title: "Extending Pants",
    description:
      "Add custom linters, codegen, packagers, and internal workflows using typed async Python 3.",
    cta: "Write a plugin",
    path: "docs/writing-plugins/overview",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        width="22"
        height="22"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
];

const COMMUNITY_ITEMS = [
  {
    title: "Welcoming Slack Community",
    description:
      "Get fast, friendly answers from maintainers and everyday Pants users in Slack or browse our searchable Linen archive.",
    cta: "Get help & join Slack",
    to: "/community/getting-help",
  },
  {
    title: "Real-World Case Studies",
    description:
      "Read how teams at IBM, Coinbase, Astranis, and iManage cut CI times and tamed growing monorepos.",
    cta: "Read case studies",
    to: "/spotlight/media#case-studies",
  },
  {
    title: "What Engineers Say",
    description:
      "See why teams migrating from ad-hoc bash scripts, Conda, and heavier build tools stick with Pants.",
    cta: "Read testimonials",
    to: "/spotlight/testimonials",
  },
  {
    title: "Open Source & Open Governance",
    description:
      "Apache 2.0 licensed, community-maintained, with transparent design discussions and contributor mentorship.",
    cta: "Meet the community",
    to: "/community/members",
  },
];

const SPONSORS = [
  {
    name: "Klaviyo",
    href: "https://www.klaviyo.com/",
    src: require("./sponsor_logos/klaviyo.png").default,
  },
  {
    name: "Depot",
    href: "https://depot.dev/",
    src: require("./sponsor_logos/depot.png").default,
  },
  {
    name: "Continua",
    href: "https://www.continua.ai/",
    src: require("./sponsor_logos/continua.png").default,
  },
  {
    name: "ExoFlare",
    href: "https://www.exoflare.io/open-source/",
    src: require("./sponsor_logos/exoflare.png").default,
  },
  {
    name: "Stormfish",
    href: "/sponsors",
    src: require("./sponsor_logos/stormfish.png").default,
  },
];

export default function Home() {
  const logoUrl = useBaseUrl("img/logo.svg");

  return (
    <Layout
      title="The ergonomic build system"
      description="Pants is a fast, scalable, user-friendly build system for Python, Go, JVM, JavaScript, Shell, Docker, and multi-language codebases of all sizes."
    >
      <main>
        {/* Hero */}
        <header className={styles.hero}>
          <div className={styles.heroInner}>
            <div className={styles.heroLockup}>
              <img
                src={logoUrl}
                alt=""
                width="84"
                height="84"
                className={styles.heroLogo}
              />
              <h1 className={styles.heroTitle}>
                Pantsbuild:{" "}
                <span className={styles.heroAccent}>
                  the ergonomic build system
                </span>
              </h1>
            </div>

            <p className={styles.heroSubtitle}>
              Fast, scalable, and user-friendly builds for repositories of all
              sizes. Dependency inference, fine-grained caching, and concurrent
              execution—without boilerplate.
            </p>

            <div className={styles.heroCtas}>
              <VersionedDocsLink
                version="last-stable"
                unversionedPath="docs/getting-started"
                className={styles.primaryCta}
              >
                Get Started
              </VersionedDocsLink>
              <VersionedDocsLink
                version="last-stable"
                unversionedPath="docs/introduction/welcome-to-pants"
                className={styles.secondaryCta}
              >
                How Pants Works
              </VersionedDocsLink>
              <Link to="/slack" className={styles.ghostCta}>
                Join Slack →
              </Link>
            </div>

            <InstallCommand />

            <nav
              aria-label="Supported languages and tools"
              className={styles.langNav}
            >
              <span className={styles.langLabel}>Jump to a stack:</span>
              <ul className={styles.langList}>
                {LANGUAGES.map((lang) => (
                  <li key={lang.label}>
                    <VersionedDocsLink
                      version="last-stable"
                      unversionedPath={lang.path}
                      className={styles.langPill}
                    >
                      {lang.label}
                    </VersionedDocsLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </header>

        {/* Trusted By */}
        <section className={styles.trustSection}>
          <div className={styles.sectionInner}>
            <LogoMarquee />
          </div>
        </section>

        {/* Bento Feature Showcase */}
        <section className={styles.bentoSection}>
          <div className={styles.sectionInner}>
            <div className={styles.sectionHeader}>
              <p className={styles.sectionEyebrow}>Why Pants</p>
              <h2 className={styles.sectionHeading}>
                Build, test, and ship with confidence
              </h2>
              <p className={styles.sectionLead}>
                Designed for speed and correctness—and equally obsessed with
                ease of adoption, day-to-day ergonomics, and extensibility.
              </p>
            </div>

            <div className={styles.bentoGrid}>
              <article className={`${styles.bentoCard} ${styles.bentoWide}`}>
                <div className={styles.bentoText}>
                  <h3 className={styles.bentoTitle}>
                    Git-aware &amp; aggressively cached
                  </h3>
                  <p className={styles.bentoBody}>
                    Pants understands your dependency graph down to individual
                    files and speaks Git natively—so you only lint, test, and
                    package what actually changed, with local and remote result
                    caching.
                  </p>
                </div>
                <div className={styles.bentoMedia}>
                  <TerminalDemo />
                </div>
              </article>

              <article className={styles.bentoCard}>
                <div className={styles.bentoText}>
                  <h3 className={styles.bentoTitle}>
                    Minimal BUILD files—even generated for you
                  </h3>
                  <p className={styles.bentoBody}>
                    Static analysis infers dependencies from your imports
                    automatically. No 2,000-line handwritten manifests to keep
                    in sync.
                  </p>
                </div>
                <div className={styles.bentoMedia}>
                  <CodeBlock language="python" title="BUILD">
                    {SAMPLE_BUILD}
                  </CodeBlock>
                </div>
              </article>

              <article className={styles.bentoCard}>
                <div className={styles.bentoText}>
                  <h3 className={styles.bentoTitle}>
                    Supply-chain safe &amp; meets you where you are
                  </h3>
                  <p className={styles.bentoBody}>
                    Built-in lockfiles and multiple dependency resolves deliver
                    hermetic, repeatable builds—even when different services
                    need conflicting library versions or legacy codebases have
                    fine-grained tangles.
                  </p>
                </div>
                <ul className={styles.pillHighlights}>
                  <li>Multiple resolves &amp; lockfiles</li>
                  <li>Hermetic execution sandboxes</li>
                  <li>File-level dependency graph</li>
                  <li>Unified interface across every tool</li>
                </ul>
              </article>

              <article className={`${styles.bentoCard} ${styles.bentoWide}`}>
                <div className={styles.bentoText}>
                  <h3 className={styles.bentoTitle}>
                    First-class Python—not a restricted DSL
                  </h3>
                  <p className={styles.bentoBody}>
                    Need custom internal tooling? Pants is powered by a Rust
                    execution engine and extended via typed async Python 3
                    rules—the exact same API its built-in backends use.
                  </p>
                </div>
                <div className={styles.bentoMedia}>
                  <CodeBlock
                    language="python"
                    title="pants-plugins/register.py"
                  >
                    {SAMPLE_PLUGIN}
                  </CodeBlock>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Choose Your Path (Diátaxis Entrypoints) */}
        <section className={styles.pathSection}>
          <div className={styles.sectionInner}>
            <div className={styles.sectionHeader}>
              <p className={styles.sectionEyebrow}>Documentation</p>
              <h2 className={styles.sectionHeading}>
                Find what you need in seconds
              </h2>
              <p className={styles.sectionLead}>
                Jump straight to onboarding, core concepts, exact config flags,
                or plugin authoring depending on what you&apos;re working on.
              </p>
            </div>

            <div className={styles.pathGrid}>
              {PATHWAYS.map((item) => (
                <VersionedDocsLink
                  key={item.title}
                  version="last-stable"
                  unversionedPath={item.path}
                  className={styles.pathCard}
                >
                  <div className={styles.pathTop}>
                    <span className={styles.pathIcon}>{item.icon}</span>
                    <span className={styles.pathEyebrow}>{item.eyebrow}</span>
                  </div>
                  <h3 className={styles.pathTitle}>{item.title}</h3>
                  <p className={styles.pathDesc}>{item.description}</p>
                  <span className={styles.pathCta}>{item.cta} →</span>
                </VersionedDocsLink>
              ))}
            </div>
          </div>
        </section>

        {/* Community & Sponsors */}
        <section className={styles.communitySection}>
          <div className={styles.sectionInner}>
            <div className={styles.sectionHeader}>
              <p className={styles.sectionEyebrow}>Community</p>
              <h2 className={styles.sectionHeading}>
                Backed by a friendly, responsive community
              </h2>
            </div>

            <div className={styles.communityGrid}>
              {COMMUNITY_ITEMS.map((item) => (
                <article key={item.title} className={styles.communityCard}>
                  <h3 className={styles.communityTitle}>{item.title}</h3>
                  <p className={styles.communityDesc}>{item.description}</p>
                  <Link to={item.to} className={styles.communityLink}>
                    {item.cta} →
                  </Link>
                </article>
              ))}
            </div>

            <div className={styles.sponsorsBar}>
              <div className={styles.sponsorsHeader}>
                <span className={styles.sponsorsLabel}>
                  Proudly supported by our sponsors
                </span>
                <Link to="/sponsors" className={styles.sponsorsLink}>
                  Become a sponsor →
                </Link>
              </div>
              <ul className={styles.sponsorsList}>
                {SPONSORS.map((sponsor) => (
                  <li key={sponsor.name}>
                    <Link to={sponsor.href} className={styles.sponsorCard}>
                      <img
                        src={sponsor.src}
                        alt={sponsor.name}
                        className={styles.sponsorLogo}
                        loading="lazy"
                        decoding="async"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
