import React from "react";
import styles from "./TerminalDemo.module.css";

const OUTPUT_LINES = [
  {
    target: "src/python/billing/rates_test.py:tests",
    status: "succeeded in 0.42s",
    badge: "cached",
  },
  {
    target: "src/python/api/auth_test.py:tests",
    status: "succeeded in 1.18s",
    badge: null,
  },
  {
    target: "src/go/gateway/router_test.go",
    status: "succeeded in 0.89s",
    badge: "memoized",
  },
  {
    target: "src/docker/worker/smoke_test.py:tests",
    status: "succeeded in 2.34s",
    badge: null,
  },
];

export default function TerminalDemo() {
  return (
    <div
      className={styles.terminal}
      role="region"
      aria-label="Example Pants terminal session"
    >
      <div className={styles.chrome}>
        <span className={styles.dots} aria-hidden="true">
          <span className={styles.dotRed} />
          <span className={styles.dotYellow} />
          <span className={styles.dotGreen} />
        </span>
        <span className={styles.title}>monorepo — zsh</span>
      </div>

      <div className={styles.body}>
        <div className={styles.commandRow}>
          <span className={styles.prompt} aria-hidden="true">
            $
          </span>
          <span className={styles.command}>
            pants --changed-since=origin/main --changed-dependents=transitive
            test
          </span>
        </div>

        <ul className={styles.outputList}>
          {OUTPUT_LINES.map((line) => (
            <li key={line.target} className={styles.outputRow}>
              <span className={styles.check} aria-hidden="true">
                ✓
              </span>
              <span className={styles.target}>{line.target}</span>
              <span className={styles.meta}>
                {line.status}
                {line.badge && (
                  <span className={styles.badge}>{line.badge}</span>
                )}
              </span>
            </li>
          ))}
        </ul>

        <div className={styles.summary}>
          4 targets passed — 142 unaffected targets skipped automatically
        </div>
      </div>
    </div>
  );
}
