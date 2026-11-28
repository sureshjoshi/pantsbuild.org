import React, { useState } from "react";
import Link from "@docusaurus/Link";
import styles from "./LogoMarquee.module.css";

const ROW_ONE = [
  {
    name: "Coinbase",
    src: require("@site/src/pages/spotlight/users/coinbase.png").default,
  },
  {
    name: "Datadog",
    src: require("@site/src/pages/spotlight/users/datadog.png").default,
  },
  {
    name: "Rippling",
    src: require("@site/src/pages/spotlight/users/rippling.png").default,
  },
  {
    name: "Salesforce",
    src: require("@site/src/pages/spotlight/users/salesforce.png").default,
  },
  {
    name: "Aiven",
    src: require("@site/src/pages/spotlight/users/aiven.png").default,
  },
  {
    name: "Astranis",
    src: require("@site/src/pages/spotlight/users/astranis.png").default,
  },
  {
    name: "Orca Security",
    src: require("@site/src/pages/spotlight/users/orca-security.png").default,
  },
  {
    name: "Foursquare",
    src: require("@site/src/pages/spotlight/users/foursquare.png").default,
  },
  {
    name: "Chartbeat",
    src: require("@site/src/pages/spotlight/users/chartbeat.png").default,
  },
  {
    name: "Doctrine",
    src: require("@site/src/pages/spotlight/users/doctrine.png").default,
  },
  {
    name: "Embark Studios",
    src: require("@site/src/pages/spotlight/users/embark.png").default,
  },
  {
    name: "iManage",
    src: require("@site/src/pages/spotlight/users/iManage.png").default,
  },
];

const ROW_TWO = [
  {
    name: "HousingAnywhere",
    src: require("@site/src/pages/spotlight/users/housing-anywhere.png")
      .default,
  },
  {
    name: "People Data Labs",
    src: require("@site/src/pages/spotlight/users/people-data-labs.png")
      .default,
  },
  {
    name: "Ocrolus",
    src: require("@site/src/pages/spotlight/users/ocrolus.png").default,
  },
  {
    name: "Tessian",
    src: require("@site/src/pages/spotlight/users/tessian.png").default,
  },
  {
    name: "Kaiko",
    src: require("@site/src/pages/spotlight/users/kaiko.png").default,
  },
  {
    name: "Unit",
    src: require("@site/src/pages/spotlight/users/unit.png").default,
  },
  {
    name: "Valon",
    src: require("@site/src/pages/spotlight/users/valon.png").default,
  },
  {
    name: "Pave",
    src: require("@site/src/pages/spotlight/users/pave.png").default,
  },
  {
    name: "ExoFlare",
    src: require("@site/src/pages/spotlight/users/exoflare.png").default,
  },
  {
    name: "Brand24",
    src: require("@site/src/pages/spotlight/users/brand24.png").default,
  },
  {
    name: "Lablup",
    src: require("@site/src/pages/spotlight/users/lablup.png").default,
  },
  {
    name: "ESL Gaming",
    src: require("@site/src/pages/spotlight/users/esl.png").default,
  },
];

function MarqueeRow({ logos, reverse = false, paused }) {
  return (
    <div className={styles.viewport}>
      <div
        className={`${styles.track} ${reverse ? styles.reverse : ""} ${
          paused ? styles.paused : ""
        }`}
      >
        <ul className={styles.group}>
          {logos.map((logo) => (
            <li key={logo.name} className={styles.logoCard}>
              <img
                src={logo.src}
                alt={logo.name}
                className={styles.logoImg}
                loading="lazy"
                decoding="async"
              />
            </li>
          ))}
        </ul>
        <ul
          className={`${styles.group} ${styles.duplicate}`}
          aria-hidden="true"
        >
          {logos.map((logo) => (
            <li key={`${logo.name}-dup`} className={styles.logoCard}>
              <img
                src={logo.src}
                alt=""
                className={styles.logoImg}
                loading="lazy"
                decoding="async"
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function LogoMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <p className={styles.kicker}>
          Trusted in production by engineering teams at companies of all sizes
        </p>
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.pauseButton}
            onClick={() => setPaused((prev) => !prev)}
          >
            {paused ? "Play marquee" : "Pause marquee"}
          </button>
          <Link to="/spotlight/users" className={styles.allUsersLink}>
            View all users →
          </Link>
        </div>
      </div>

      <div className={styles.rows}>
        <MarqueeRow logos={ROW_ONE} paused={paused} />
        <MarqueeRow logos={ROW_TWO} reverse paused={paused} />
      </div>
    </div>
  );
}
