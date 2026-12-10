"use client";

import { useRef, useState } from "react";
import type { PyodideInterface } from "@/lib/pyodide";

interface LabProps {
  // Accept either a `code` prop or string children (both work in MDX)
  code?: string;
  children?: React.ReactNode;
  title?: string;
  locale?: string;
}

type Status = "idle" | "loading" | "running" | "done" | "error";



function resolveCode(code?: string, children?: React.ReactNode): string {
  if (typeof code === "string") return code.trim();
  if (typeof children === "string") return children.trim();
  if (Array.isArray(children)) {
    const str = children.find((c) => typeof c === "string" && c.trim() !== "");
    if (typeof str === "string") return str.trim();
  }
  return "";
}

export default function Lab({ code: codeProp, children, title, locale }: LabProps) {
  const [initialCode] = useState(() => resolveCode(codeProp, children));
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const pyRef = useRef<PyodideInterface | null>(null);

  const rows = Math.max(4, code.split("\n").length + 1);
  const busy = status === "loading" || status === "running";

  async function run() {
    setStatus("loading");
    setOutput("");

    try {
      if (!pyRef.current) {
        const { getPyodide } = await import("@/lib/pyodide");
        pyRef.current = await getPyodide();
      }

      setStatus("running");

      let stdout = "";
      let stderr = "";

      pyRef.current.setStdout({ batched: (t) => { stdout += t + "\n"; } });
      pyRef.current.setStderr({ batched: (t) => { stderr += t + "\n"; } });

      await pyRef.current.runPythonAsync(code);

      if (stderr.trim()) {
        setOutput(stderr.trim());
        setStatus("error");
      } else {
        setOutput(stdout.trim() || "(no output)");
        setStatus("done");
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setOutput(msg.trim());
      setStatus("error");
    }
  }

  const pt = locale === "pt";
  const runLabel: Record<Status, string> = pt
    ? { idle: "Rodar ▶", loading: "Carregando…", running: "Rodando…", done: "Rodar de novo ▶", error: "Rodar de novo ▶" }
    : { idle: "Run ▶", loading: "Loading…", running: "Running…", done: "Run again ▶", error: "Run again ▶" };

  return (
    <section
      className="wide my-10 rounded-2xl px-6 py-6 md:px-7"
      style={{ backgroundColor: "#13294B", color: "#FFFFFF" }}
      aria-label={`Lab${title ? `: ${title}` : ""}`}
    >
      <div className="flex flex-wrap items-center gap-3">
        <span className="rounded-full px-2.5 py-0.5 text-[13px] font-semibold" style={{ backgroundColor: "rgba(243, 244, 246, 0.14)" }}>
          {pt ? "Lab · roda no seu navegador" : "Lab · runs in your browser"}
        </span>
        <div className="flex-grow" />
        <button
          type="button"
          onClick={() => setCode(initialCode)}
          disabled={busy || code === initialCode}
          className="h-9 rounded-full border px-4 text-sm font-semibold disabled:opacity-40"
          style={{ borderColor: "rgba(243, 244, 246, 0.4)", color: "#FFFFFF" }}
        >
          {pt ? "Restaurar" : "Reset"}
        </button>
        <button
          type="button"
          onClick={run}
          disabled={busy}
          className="h-9 rounded-full px-5 text-sm font-bold disabled:opacity-60"
          style={{ backgroundColor: "#FFFFFF", color: "#13294B" }}
        >
          {runLabel[status]}
        </button>
      </div>
      {title && <p className="mt-3.5 text-xl font-bold">{title}</p>}
      <textarea
        value={code}
        rows={rows}
        onChange={(e) => setCode(e.target.value)}
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        aria-label={pt ? "Código Python editável" : "Editable Python code"}
        className="mt-3.5 w-full resize-y rounded-xl p-5 font-mono text-[15px] leading-[1.7] outline-none"
        style={{ backgroundColor: "#0E1B30", color: "#E6EAF0", tabSize: 4 }}
      />
      {(output || busy) && (
        <pre
          className="mt-3 whitespace-pre-wrap break-words font-mono text-[15px] leading-[1.6]"
          style={{ color: status === "error" ? "#F38B7E" : "rgba(243, 244, 246, 0.85)" }}
          aria-live="polite"
        >
          {busy ? (status === "loading" ? (pt ? "Carregando o Python (só na primeira vez)…" : "Loading Python (first run only)…") : (pt ? "Rodando…" : "Running…")) : `→ ${output}`}
        </pre>
      )}
    </section>
  );
}
