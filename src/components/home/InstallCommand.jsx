import React, { useState, useRef, useEffect } from "react";
import VersionedDocsLink from "@site/src/components/VersionedDocsLink";
import { copyToClipboard } from "@site/src/js/copyToClipboard";
import styles from "./InstallCommand.module.css";

const INSTALL_CMD =
  "curl --proto '=https' --tlsv1.2 -fsSL https://static.pantsbuild.org/setup/get-pants.sh | bash";

export default function InstallCommand() {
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
      await copyToClipboard(INSTALL_CMD);
      setCopied(true);
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      timerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.commandBox}>
        <span className={styles.prompt} aria-hidden="true">
          $
        </span>
        <code className={styles.code}>{INSTALL_CMD}</code>
        <button
          type="button"
          className={styles.copyButton}
          onClick={handleCopy}
          aria-label={
            copied
              ? "Copied install command"
              : "Copy Pants install command to clipboard"
          }
        >
          {copied ? (
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              width="16"
              height="16"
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
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="7" y="7" width="9" height="9" rx="1.5" />
              <path d="M13 7V5.5A1.5 1.5 0 0 0 11.5 4h-6A1.5 1.5 0 0 0 4 5.5v6A1.5 1.5 0 0 0 5.5 13H7" />
            </svg>
          )}
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <span className={styles.srOnly} role="status" aria-live="polite">
        {copied ? "Install command copied to clipboard." : ""}
      </span>
      <p className={styles.footnote}>
        Installs the <code>pants</code> launcher into <code>~/.local/bin</code>.{" "}
        <VersionedDocsLink
          version="last-stable"
          unversionedPath="docs/getting-started/installing-pants"
        >
          Homebrew &amp; other install options →
        </VersionedDocsLink>
      </p>
    </div>
  );
}
