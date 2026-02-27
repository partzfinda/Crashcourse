import { useState, useMemo } from "react";
import { Search, BookOpen, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { courseData } from "@/data/course-data";

// Extract all vocabulary/term items from course data
function getAllTerms() {
  const terms: { term: string; definition: string; day: number }[] = [];

  courseData.forEach((day) => {
    day.sections.forEach((section) => {
      section.items
        .filter((item) => item.type === "term")
        .forEach((item) => {
          const parts = item.text.split(" — ");
          if (parts.length >= 2) {
            terms.push({
              term: parts[0].trim(),
              definition: parts.slice(1).join(" — ").trim(),
              day: day.day,
            });
          }
        });
    });
  });

  return terms;
}

interface QuickReferenceDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function QuickReferenceDrawer({ isOpen, onClose }: QuickReferenceDrawerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const allTerms = useMemo(() => getAllTerms(), []);

  const filteredTerms = useMemo(() => {
    if (!searchQuery.trim()) return allTerms;
    const q = searchQuery.toLowerCase();
    return allTerms.filter(
      (t) => t.term.toLowerCase().includes(q) || t.definition.toLowerCase().includes(q)
    );
  }, [allTerms, searchQuery]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40"
            style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md flex flex-col"
            style={{
              backgroundColor: "#1a1d23",
              borderLeft: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-6 py-5 border-b"
              style={{ borderColor: "rgba(255,255,255,0.06)" }}
            >
              <div className="flex items-center gap-3">
                <BookOpen className="w-5 h-5" style={{ color: "#00d9ff" }} />
                <h2
                  className="text-lg font-bold"
                  style={{ color: "#f4f1ea", fontFamily: "Space Grotesk, sans-serif" }}
                >
                  Quick Reference
                </h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-lg transition-colors hover:bg-white/5"
                style={{ color: "rgba(244,241,234,0.4)" }}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Search */}
            <div className="px-6 py-4">
              <div
                className="flex items-center gap-3 px-4 py-2.5 rounded-lg"
                style={{
                  backgroundColor: "#242830",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <Search className="w-4 h-4" style={{ color: "rgba(244,241,234,0.3)" }} />
                <input
                  type="text"
                  placeholder="Search terms..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 bg-transparent text-sm outline-none"
                  style={{
                    color: "#f4f1ea",
                    fontFamily: "Inter, sans-serif",
                  }}
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery("")}>
                    <X className="w-3.5 h-3.5" style={{ color: "rgba(244,241,234,0.3)" }} />
                  </button>
                )}
              </div>
              <p className="text-xs mt-2" style={{ color: "rgba(244,241,234,0.3)" }}>
                {filteredTerms.length} terms found
              </p>
            </div>

            {/* Terms list */}
            <div className="flex-1 overflow-y-auto px-6 pb-6 space-y-2">
              {filteredTerms.map((term, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.02 }}
                  className="p-4 rounded-lg"
                  style={{
                    backgroundColor: "#242830",
                    border: "1px solid rgba(255,255,255,0.04)",
                  }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className="text-sm font-semibold"
                      style={{ color: "#00d9ff", fontFamily: "JetBrains Mono, monospace" }}
                    >
                      {term.term}
                    </span>
                    <span
                      className="text-[10px] px-2 py-0.5 rounded-full shrink-0"
                      style={{
                        color: "rgba(255,149,0,0.7)",
                        backgroundColor: "rgba(255,149,0,0.1)",
                        fontFamily: "Manrope, sans-serif",
                      }}
                    >
                      Day {term.day}
                    </span>
                  </div>
                  <p
                    className="text-sm mt-2 leading-relaxed"
                    style={{ color: "rgba(244,241,234,0.6)", fontFamily: "Inter, sans-serif" }}
                  >
                    {term.definition}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
