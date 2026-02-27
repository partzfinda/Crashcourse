import { useState } from "react";
import { ContentSection as ContentSectionType } from "@/data/course-data";
import { CourseProgress } from "@/hooks/use-course-progress";
import { ChecklistItemRow } from "./checklist-item-row";
import { CodeBlock } from "./code-block";
import { DataTable } from "./data-table";
import { ResourceCard } from "./resource-card";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ContentSectionProps {
  section: ContentSectionType;
  progress: CourseProgress;
  depth?: number;
}

export function ContentSectionBlock({
  section,
  progress,
  depth = 0,
}: ContentSectionProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  const completedCount = section.items.filter((item) =>
    progress.isItemCompleted(item.id)
  ).length;
  const totalCount = section.items.length;
  const sectionProgress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="rounded-xl overflow-hidden"
      style={{
        backgroundColor: depth === 0 ? "#242830" : "rgba(255,255,255,0.02)",
        border: depth === 0 ? "1px solid rgba(255,255,255,0.06)" : "none",
        boxShadow: depth === 0 ? "0 4px 24px rgba(0,0,0,0.2)" : "none",
      }}
    >
      {/* Section header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center gap-4 px-6 py-5 text-left transition-colors hover:bg-white/[0.02] group"
      >
        {/* Section progress indicator */}
        <div className="relative shrink-0">
          <svg width="28" height="28" viewBox="0 0 28 28" className="transform -rotate-90">
            <circle cx="14" cy="14" r="11" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="2.5" />
            <motion.circle
              cx="14"
              cy="14"
              r="11"
              fill="none"
              stroke={sectionProgress >= 100 ? "#7fb069" : "#ff9500"}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={69.11}
              initial={{ strokeDashoffset: 69.11 }}
              animate={{ strokeDashoffset: 69.11 - (69.11 * sectionProgress) / 100 }}
              transition={{ duration: 0.5 }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span
              className="text-[9px] font-bold"
              style={{
                color: sectionProgress >= 100 ? "#7fb069" : "rgba(244,241,234,0.4)",
                fontFamily: "Space Grotesk, sans-serif",
              }}
            >
              {Math.round(sectionProgress)}
            </span>
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <h3
            className="text-lg font-bold"
            style={{
              color: "#f4f1ea",
              fontFamily: "Space Grotesk, sans-serif",
            }}
          >
            {section.title}
          </h3>
          {section.description && (
            <p
              className="text-sm mt-1"
              style={{ color: "rgba(244,241,234,0.4)", fontFamily: "Inter, sans-serif" }}
            >
              {section.description}
            </p>
          )}
        </div>

        {/* Item count */}
        <div className="shrink-0 flex items-center gap-3">
          <span
            className="text-xs font-medium"
            style={{
              color: "rgba(244,241,234,0.3)",
              fontFamily: "Manrope, sans-serif",
            }}
          >
            {completedCount}/{totalCount}
          </span>
          <motion.div
            animate={{ rotate: isExpanded ? 0 : -90 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronDown
              className="w-4 h-4"
              style={{ color: "rgba(244,241,234,0.3)" }}
            />
          </motion.div>
        </div>
      </button>

      {/* Section content */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6">
              {/* Table */}
              {section.table && <DataTable table={section.table} />}

              {/* Code block */}
              {section.codeBlock && (
                <CodeBlock
                  code={section.codeBlock.code}
                  language={section.codeBlock.language}
                  annotation={section.codeBlock.annotation}
                />
              )}

              {/* Resources */}
              {section.resources && section.resources.length > 0 && (
                <div className="grid gap-3 my-4">
                  {section.resources.map((resource) => {
                    const matchingItem = section.items.find(
                      (item) => item.type === "resource" && item.id.includes(resource.id.split("-").pop() || "")
                    );
                    return (
                      <ResourceCard
                        key={resource.id}
                        resource={resource}
                        isCompleted={matchingItem ? progress.isItemCompleted(matchingItem.id) : false}
                        onToggle={() => matchingItem && progress.toggleItem(matchingItem.id)}
                      />
                    );
                  })}
                </div>
              )}

              {/* Checklist items */}
              <div className="space-y-1 mt-2">
                {section.items
                  .filter((item) => {
                    // Don't show resource items separately if we have resource cards
                    if (section.resources && section.resources.length > 0 && item.type === "resource") {
                      return false;
                    }
                    return true;
                  })
                  .map((item) => (
                    <ChecklistItemRow
                      key={item.id}
                      item={item}
                      isCompleted={progress.isItemCompleted(item.id)}
                      onToggle={() => progress.toggleItem(item.id)}
                    />
                  ))}
              </div>

              {/* Subsections */}
              {section.subsections?.map((sub) => (
                <div key={sub.id} className="mt-6">
                  <ContentSectionBlock section={sub} progress={progress} depth={depth + 1} />
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
