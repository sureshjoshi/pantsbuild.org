import React, { useState, useRef, useEffect } from "react";
import CodeBlock from "@theme/CodeBlock";
import Link from "@docusaurus/Link";
import { copyToClipboard } from "@site/src/js/copyToClipboard";
import styles from "./styles.module.css";

function CopyRow({ label, value, onCopied }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    try {
      await copyToClipboard(value);
      setCopied(true);
      onCopied(`Copied ${label} ${value}`);
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      timerRef.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className={styles.invocationRow}>
      <span className={styles.invocationLabel}>{label}</span>
      <span className={styles.invocationValue}>
        <code className={styles.invocationCode}>{value}</code>
      </span>
      <button
        type="button"
        className={`${styles.copyIconBtn} ${
          copied ? styles.copyIconBtnCopied : ""
        }`}
        onClick={handleCopy}
        aria-label={
          copied ? `Copied ${label} ${value}` : `Copy ${label} ${value}`
        }
      >
        {copied ? (
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            width="14"
            height="14"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4.5 10.5 8 14l7.5-8" />
          </svg>
        ) : (
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            width="14"
            height="14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="7" y="7" width="9" height="9" rx="1.5" />
            <path d="M13 7V5.5A1.5 1.5 0 0 0 11.5 4h-6A1.5 1.5 0 0 0 4 5.5v6A1.5 1.5 0 0 0 5.5 13H7" />
          </svg>
        )}
      </button>
    </div>
  );
}

function renderRemovalHint(hint) {
  if (!hint) return null;
  if (typeof hint !== "string") return hint;
  const paragraphs = hint
    .split(/(?:<br\s*\/?>\s*){2,}/i)
    .map((p) => p.trim())
    .filter(Boolean);

  return paragraphs.map((paragraph, pIndex) => {
    const lines = paragraph.split(/<br\s*\/?>/i);
    return (
      <p key={pIndex} className={styles.deprecationHint}>
        {lines.map((line, lIndex) => (
          <React.Fragment key={lIndex}>
            {lIndex > 0 && <br />}
            {line.trim()}
          </React.Fragment>
        ))}
      </p>
    );
  });
}

export default function Option({
  children,
  cli_repr,
  env_repr,
  toml_repr,
  one_of,
  default_repr,
  target_field_name,
  removal_version,
  removal_hint,
}) {
  const [statusMessage, setStatusMessage] = useState("");
  const hasCli = Boolean(cli_repr && cli_repr.trim());
  const hasEnv = Boolean(env_repr && env_repr.trim());
  const hasToml = Boolean(toml_repr && toml_repr.trim());
  const hasMultilineDefault = Boolean(
    default_repr && default_repr.includes("\n")
  );
  const choices = one_of
    ? one_of
        .split(",")
        .map((c) => c.trim())
        .filter(Boolean)
    : [];

  return (
    <div className={styles.entry}>
      {(hasCli || hasEnv) && (
        <div className={styles.invocationList}>
          {hasCli && (
            <CopyRow label="CLI" value={cli_repr} onCopied={setStatusMessage} />
          )}
          {hasEnv && (
            <CopyRow label="Env" value={env_repr} onCopied={setStatusMessage} />
          )}
          <span className={styles.srOnly} role="status" aria-live="polite">
            {statusMessage}
          </span>
        </div>
      )}

      {hasToml && (
        <div className={styles.codeWrap}>
          <CodeBlock language="toml" title="pants.toml">
            {toml_repr}
          </CodeBlock>
        </div>
      )}

      {(choices.length > 0 || (default_repr && !hasMultilineDefault)) && (
        <div className={styles.metaRow}>
          {default_repr && !hasMultilineDefault && (
            <span className={styles.metaItem}>
              <span className={styles.metaKey}>Default:</span>
              <code className={styles.metaCode}>{default_repr}</code>
            </span>
          )}
          {choices.length > 0 && (
            <span className={styles.metaItem}>
              <span className={styles.metaKey}>One of:</span>
              <span className={styles.choicesList}>
                {choices.map((choice) => (
                  <code key={choice} className={styles.metaCode}>
                    {choice}
                  </code>
                ))}
              </span>
            </span>
          )}
        </div>
      )}

      {hasMultilineDefault && (
        <div className={styles.multilineDefault}>
          <span className={styles.metaKey}>Default:</span>
          <pre className={styles.defaultPre}>
            <code>{default_repr}</code>
          </pre>
        </div>
      )}

      {removal_version && (
        <div className={styles.deprecationBox} role="note">
          <div className={styles.deprecationTitle}>
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M10 3.2 17.8 16.5H2.2L10 3.2Z" />
              <path d="M10 8v4" />
              <circle cx="10" cy="14.2" r="0.6" fill="currentColor" />
            </svg>
            <span>
              Deprecated — removed in <code>{removal_version}</code>
            </span>
          </div>
          {renderRemovalHint(removal_hint)}
        </div>
      )}

      {children && <div className={styles.body}>{children}</div>}

      {target_field_name && (
        <p className={styles.envOverride}>
          Overridable via <code>{target_field_name}</code> on{" "}
          <Link to="../targets/local_environment">
            <code>local_environment</code>
          </Link>
          ,{" "}
          <Link to="../targets/docker_environment">
            <code>docker_environment</code>
          </Link>
          , or{" "}
          <Link to="../targets/remote_environment">
            <code>remote_environment</code>
          </Link>{" "}
          targets.
        </p>
      )}
    </div>
  );
}
