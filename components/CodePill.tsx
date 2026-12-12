"use client";

import { useId, useState } from "react";

export default function CodePill({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  const uid = useId();
  return (
    <button
      type="button"
      className="code-pill"
      aria-labelledby={`${uid}-label ${uid}-code`}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(code);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        } catch {
          setCopied(false);
        }
      }}
    >
      <span className="font-mono">{code}</span>
      <span id={`${uid}-label`} className="text-xs font-sans font-bold text-arcane-700">
        {copied ? "Copied!" : "Copy"}
      </span>
    </button>
  );
}
