import { motion } from "framer-motion";
import { ChecklistItem } from "@/data/course-data";
import { cn } from "@/lib/utils";

interface ChecklistItemRowProps {
  item: ChecklistItem;
  isCompleted: boolean;
  onToggle: () => void;
}

function getItemIcon(type: ChecklistItem["type"]) {
  switch (type) {
    case "term":
      return "📖";
    case "table-row":
      return "📊";
    case "resource":
      return "🔗";
    case "code":
      return "💻";
    case "command":
      return "⌨️";
    default:
      return null;
  }
}

export function ChecklistItemRow({ item, isCompleted, onToggle }: ChecklistItemRowProps) {
  const icon = getItemIcon(item.type);

  return (
    <motion.div
      className={cn(
        "flex items-start gap-3 py-2.5 px-3 rounded-lg transition-colors group cursor-pointer",
        "hover:bg-white/[0.02]"
      )}
      onClick={onToggle}
      whileTap={{ scale: 0.995 }}
    >
      {/* Custom checkbox */}
      <motion.div
        className="mt-0.5 shrink-0 w-[22px] h-[22px] rounded-md border-2 flex items-center justify-center"
        style={{
          borderColor: isCompleted ? "#7fb069" : "rgba(255,149,0,0.4)",
          backgroundColor: isCompleted ? "#7fb069" : "transparent",
          boxShadow: isCompleted ? "0 0 12px rgba(127,176,105,0.2)" : "none",
        }}
        animate={isCompleted ? { scale: [1, 1.2, 1] } : { scale: 1 }}
        transition={{ duration: 0.2, ease: [0.34, 1.56, 0.64, 1] }}
      >
        {isCompleted && (
          <motion.svg
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.25, delay: 0.05 }}
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <motion.path
              d="M2 6L5 9L10 3"
              stroke="white"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.25 }}
            />
          </motion.svg>
        )}
        {!isCompleted && (
          <div
            className="w-1.5 h-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
            style={{ backgroundColor: "rgba(255,149,0,0.4)" }}
          />
        )}
      </motion.div>

      {/* Text */}
      <div className="flex items-start gap-2 flex-1 min-w-0">
        {icon && <span className="text-sm mt-px shrink-0">{icon}</span>}
        <span
          className="text-sm leading-relaxed transition-all duration-200"
          style={{
            color: isCompleted ? "rgba(244,241,234,0.35)" : "rgba(244,241,234,0.85)",
            fontFamily: item.type === "command" ? "JetBrains Mono, monospace" : "Inter, sans-serif",
            textDecoration: isCompleted ? "line-through" : "none",
            fontSize: item.type === "command" ? "13px" : "14px",
          }}
        >
          {item.text}
        </span>
      </div>
    </motion.div>
  );
}
