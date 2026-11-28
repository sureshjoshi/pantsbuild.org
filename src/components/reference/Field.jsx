import React from "react";
import styles from "./styles.module.css";

export default function Field({ children, type_repr, default_repr, backend }) {
  const hasMultilineDefault = Boolean(
    default_repr && default_repr.includes("\n")
  );

  return (
    <div className={styles.entry}>
      <div className={styles.metaRow}>
        {type_repr && (
          <span className={styles.metaItem}>
            <span className={styles.metaKey}>Type:</span>
            <code className={`${styles.metaCode} ${styles.typeCode}`}>
              {type_repr}
            </code>
          </span>
        )}

        {!default_repr && (
          <span className={styles.requiredBadge}>Required</span>
        )}

        {default_repr && !hasMultilineDefault && (
          <span className={styles.metaItem}>
            <span className={styles.metaKey}>Default:</span>
            <code className={styles.metaCode}>{default_repr}</code>
          </span>
        )}

        {backend && (
          <span className={styles.metaItem}>
            <span className={styles.metaKey}>Backend:</span>
            <code className={styles.metaCode}>{backend}</code>
          </span>
        )}
      </div>

      {hasMultilineDefault && (
        <div className={styles.multilineDefault}>
          <span className={styles.metaKey}>Default:</span>
          <pre className={styles.defaultPre}>
            <code>{default_repr}</code>
          </pre>
        </div>
      )}

      {children && <div className={styles.body}>{children}</div>}
    </div>
  );
}
