"use client";

import { useRef, useState } from "react";
import type { PyodideInterface } from "@/lib/pyodide";

interface LabProps {
  // Accept either a `code` prop or string children (both work in MDX)
  code?: string;
  children?: React.ReactNode;
  title?: string;
}

type Status = "idle" | "loading" | "running" | "done" | "error";

const STATUS_LABEL: Record<Status, string> = {
  idle: "▶ RUN",
  loading: "LOADING...",
  running: "RUNNING...",
  done: "▶ RUN AGAIN",
  error: "▶ RUN AGAIN",
};

function resolveCode(code?: string, children?: React.ReactNode): string {
  if (typeof code === "string") return code.trim();
  if (typeof children === "string") return children.trim();
  if (Array.isArray(children)) {
    const str = children.find((c) => typeof c === "string" && c.trim() !== "");
    if (typeof str === "string") return str.trim();
  }
  return "";
}

export default function Lab({ code: codeProp, children, title }: LabProps) {
  const [code, setCode] = useState(() => resolveCode(codeProp, children));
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

  return (
    <div
      className="my-8 border font-mono text-sm"
      style={{ borderColor: "var(--color-border-bright)" }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between border-b px-4 py-2"
        style={{
          borderColor: "var(--color-border)",
          backgroundColor: "var(--color-surface)",
        }}
      >
        <span
          className="text-xs uppercase tracking-widest"
          style={{ color: "var(--color-text-muted)" }}
        >
          LAB{title ? ` · ${title}` : ""}
        </span>

        <div className="flex items-center gap-3">
          <span
            className="text-[10px] uppercase tracking-widest opacity-40"
            style={{ color: "var(--color-text-muted)" }}
          >
            Python · Pyodide
          </span>
          <button
            type="button"
            onClick={run}
            disabled={busy}
            className="px-3 py-1 text-xs uppercase tracking-widest transition-opacity disabled:opacity-40 hover:opacity-80"
            style={{
              color: "var(--color-accent-green)",
              border: "1px solid var(--color-accent-green)",
            }}
          >
            {STATUS_LABEL[status]}
          </button>
        </div>
      </div>

      {/* Code editor */}
      <textarea
        value={code}
        rows={rows}
        onChange={(e) => setCode(e.target.value)}
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        className="w-full resize-y bg-transparent p-4 leading-relaxed outline-none"
        style={{
          color: "var(--color-text-secondary)",
          fontFamily: "var(--font-mono, ui-monospace, monospace)",
          fontSize: "0.8125rem",
          tabSize: 4,
        }}
      />

      {/* Output */}
      {(output || busy) && (
        <div
          className="border-t"
          style={{ borderColor: "var(--color-border)" }}
        >
          <div
            className="px-4 py-2 text-[10px] uppercase tracking-widest"
            style={{
              color: "var(--color-text-muted)",
              borderBottom: "1px solid var(--color-border)",
            }}
          >
            {status === "error" ? "ERROR" : "OUTPUT"}
          </div>
          <pre
            className="p-4 leading-relaxed"
            style={{
              fontSize: "0.8125rem",
              color:
                status === "error"
                  ? "#ef4444"
                  : "var(--color-accent-green)",
              backgroundColor: "rgba(0,255,157,0.02)",
              whiteSpace: "pre-wrap",
              wordBreak: "break-all",
            }}
          >
            {busy
              ? status === "loading"
                ? "Initializing Python runtime…"
                : "Running…"
              : output}
          </pre>
        </div>
      )}
    </div>
  );
}
