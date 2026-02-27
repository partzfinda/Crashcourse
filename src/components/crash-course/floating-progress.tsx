import { CourseProgress } from "@/hooks/use-course-progress";
import { motion } from "framer-motion";

interface FloatingProgressProps {
  progress: CourseProgress;
  sidebarWidth: number;
}

export function FloatingProgress({ progress, sidebarWidth }: FloatingProgressProps) {
  const { totalCompleted, totalItems, overallProgress } = progress;

  return (
    <motion.div
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.3, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
      className="fixed top-0 right-0 z-20 flex items-center gap-4 px-6 py-3"
      style={{
        left: sidebarWidth,
        backgroundColor: "rgba(26,29,35,0.85)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div className="flex items-center gap-3 ml-auto">
        <div className="flex items-center gap-2">
          <span
            className="text-xs font-medium"
            style={{ color: "rgba(244,241,234,0.5)", fontFamily: "Manrope, sans-serif" }}
          >
            Course Progress
          </span>
          <span
            className="text-sm font-bold"
            style={{ color: "#ff9500", fontFamily: "Space Grotesk, sans-serif" }}
          >
            {totalCompleted}/{totalItems}
          </span>
        </div>

        {/* Progress bar */}
        <div className="relative w-40 h-2 rounded-full overflow-hidden" style={{ backgroundColor: "rgba(255,149,0,0.15)" }}>
          <motion.div
            className="absolute inset-y-0 left-0 rounded-full"
            style={{ backgroundColor: "#ff9500" }}
            initial={{ width: 0 }}
            animate={{ width: `${overallProgress}%` }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </div>

        <span
          className="text-xs font-bold min-w-[36px] text-right"
          style={{ color: "#ff9500", fontFamily: "Space Grotesk, sans-serif" }}
        >
          {Math.round(overallProgress)}%
        </span>
      </div>
    </motion.div>
  );
}
