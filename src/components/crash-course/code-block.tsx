import { useState, useCallback } from "react";
import { Check, Copy } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface CodeBlockProps {
  code: string;
  language: string;
  annotation?: string;
}

export function CodeBlock({ code, language, annotation }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [code]);

  return (
    <div className="my-6 rounded-lg overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
      {/* Header */}
      <div
        className="flex items-center justify-between px-4 py-2"
        style={{ backgroundColor: "rgba(255,255,255,0.03)" }}
      >
        <span
          className="text-xs font-medium uppercase tracking-wider"
          style={{ color: "rgba(244,241,234,0.3)", fontFamily: "Manrope, sans-serif" }}
        >
          {language}
        </span>
      </div>

      {/* Code */}
      <div
        className="relative"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <pre
          className="p-4 overflow-x-auto text-sm leading-relaxed"
          style={{
            backgroundColor: "#1e2127",
            fontFamily: "JetBrains Mono, monospace",
            color: "rgba(244,241,234,0.8)",
          }}
        >
          <code>{code}</code>
        </pre>

        {/* Copy button */}
        <AnimatePresence>
          {isHovered && (
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.15 }}
              onClick={handleCopy}
              className="absolute top-3 right-3 p-2 rounded-md transition-colors"
              style={{
                backgroundColor: copied ? "rgba(127,176,105,0.2)" : "rgba(255,255,255,0.1)",
                color: copied ? "#7fb069" : "rgba(244,241,234,0.6)",
              }}
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Annotation */}
      {annotation && (
        <div
          className="px-4 py-3"
          style={{
            backgroundColor: "rgba(0,217,255,0.03)",
            borderTop: "1px solid rgba(0,217,255,0.1)",
          }}
        >
          <p
            className="text-xs leading-relaxed"
            style={{ color: "rgba(0,217,255,0.7)", fontFamily: "Inter, sans-serif" }}
          >
            💡 {annotation}
          </p>
        </div>
      )}
    </div>
  );
}
