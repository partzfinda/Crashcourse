import { courseData, getDayItemsCount } from "@/data/course-data";
import { CourseProgress } from "@/hooks/use-course-progress";
import { Lock, Check, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  TooltipProvider,
} from "@/components/ui/tooltip";

interface DaySidebarProps {
  progress: CourseProgress;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export function DaySidebar({
  progress,
  collapsed,
  onToggleCollapse,
}: DaySidebarProps) {
  return (
    <TooltipProvider delayDuration={300}>
      <motion.aside
        initial={false}
        animate={{ width: collapsed ? 72 : 280 }}
        transition={{ duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
        className="fixed left-0 top-0 h-screen z-30 flex flex-col border-r"
        style={{
          backgroundColor: "#1a1d23",
          borderColor: "rgba(255,255,255,0.06)",
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-5 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
          <AnimatePresence mode="wait">
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col overflow-hidden"
              >
                <span
                  className="text-sm font-bold tracking-wider uppercase"
                  style={{ color: "#ff9500", fontFamily: "Space Grotesk, sans-serif" }}
                >
                  S.pareLink
                </span>
                <span className="text-xs mt-0.5" style={{ color: "rgba(244,241,234,0.5)" }}>
                  CTO Crash Course
                </span>
              </motion.div>
            )}
          </AnimatePresence>
          <button
            onClick={onToggleCollapse}
            className="p-1.5 rounded-md transition-colors hover:bg-white/5"
            style={{ color: "rgba(244,241,234,0.5)" }}
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Day nodes */}
        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-2">
          {courseData.map((day, index) => {
            const isUnlocked = progress.isDayUnlocked(index);
            const isActive = progress.activeDay === index;
            const dayProgress = progress.getDayProgress(index);
            const completedCount = progress.getDayCompletedCount(index);
            const totalCount = getDayItemsCount(index);
            const isComplete = dayProgress >= 100;

            return (
              <Tooltip key={index}>
                <TooltipTrigger asChild>
                  <motion.button
                    onClick={() => isUnlocked && progress.setActiveDay(index)}
                    className={cn(
                      "w-full flex items-center gap-3 rounded-lg transition-all duration-200 relative group",
                      collapsed ? "justify-center p-2" : "px-3 py-3",
                      isActive && isUnlocked && "shadow-lg",
                      !isUnlocked && "cursor-not-allowed opacity-40"
                    )}
                    style={{
                      backgroundColor: isActive && isUnlocked
                        ? "rgba(255,149,0,0.1)"
                        : "transparent",
                    }}
                    whileHover={isUnlocked ? { y: -1 } : {}}
                    whileTap={isUnlocked ? { scale: 0.98 } : {}}
                  >
                    {/* Progress ring node */}
                    <div className="relative shrink-0">
                      <svg width="40" height="40" viewBox="0 0 40 40" className="transform -rotate-90">
                        {/* Background circle */}
                        <circle
                          cx="20"
                          cy="20"
                          r="16"
                          fill="none"
                          stroke="rgba(255,255,255,0.08)"
                          strokeWidth="3"
                        />
                        {/* Progress circle */}
                        {isUnlocked && (
                          <motion.circle
                            cx="20"
                            cy="20"
                            r="16"
                            fill="none"
                            stroke={isComplete ? "#7fb069" : "#ff9500"}
                            strokeWidth="3"
                            strokeLinecap="round"
                            initial={{ strokeDashoffset: 100.53 }}
                            animate={{
                              strokeDashoffset: 100.53 - (100.53 * dayProgress) / 100,
                            }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                            strokeDasharray="100.53"
                          />
                        )}
                      </svg>
                      {/* Center content */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        {!isUnlocked ? (
                          <Lock className="w-3.5 h-3.5" style={{ color: "rgba(244,241,234,0.3)" }} />
                        ) : isComplete ? (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", stiffness: 400, damping: 15 }}
                          >
                            <Check className="w-4 h-4" style={{ color: "#7fb069" }} />
                          </motion.div>
                        ) : (
                          <span
                            className="text-xs font-bold"
                            style={{
                              color: isActive ? "#ff9500" : "rgba(244,241,234,0.6)",
                              fontFamily: "Space Grotesk, sans-serif",
                            }}
                          >
                            {day.day}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Label */}
                    <AnimatePresence mode="wait">
                      {!collapsed && (
                        <motion.div
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          transition={{ duration: 0.15 }}
                          className="flex flex-col items-start text-left overflow-hidden min-w-0"
                        >
                          <span
                            className="text-xs font-semibold truncate w-full"
                            style={{
                              color: isActive
                                ? "#ff9500"
                                : isUnlocked
                                ? "rgba(244,241,234,0.9)"
                                : "rgba(244,241,234,0.3)",
                              fontFamily: "Manrope, sans-serif",
                            }}
                          >
                            Day {day.day}
                          </span>
                          <span
                            className="text-[11px] truncate w-full"
                            style={{ color: "rgba(244,241,234,0.4)" }}
                          >
                            {isUnlocked
                              ? `${completedCount}/${totalCount} items`
                              : "Locked"}
                          </span>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Active indicator */}
                    {isActive && isUnlocked && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="absolute right-0 top-1/2 -translate-y-1/2 w-[3px] h-6 rounded-l-full"
                        style={{ backgroundColor: "#ff9500" }}
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                  </motion.button>
                </TooltipTrigger>
                {!isUnlocked && (
                  <TooltipContent
                    side="right"
                    className="text-xs"
                    style={{
                      backgroundColor: "#242830",
                      color: "#f4f1ea",
                      border: "1px solid rgba(255,255,255,0.1)",
                    }}
                  >
                    Complete 80% of Day {index} to unlock
                  </TooltipContent>
                )}
                {collapsed && isUnlocked && (
                  <TooltipContent
                    side="right"
                    className="text-xs"
                    style={{
                      backgroundColor: "#242830",
                      color: "#f4f1ea",
                      border: "1px solid rgba(255,255,255,0.1)",
                    }}
                  >
                    Day {day.day}: {day.title}
                  </TooltipContent>
                )}
              </Tooltip>
            );
          })}
        </div>

        {/* Reset button */}
        <div className="px-3 py-4 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
          <AnimatePresence mode="wait">
            {!collapsed ? (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={progress.resetProgress}
                className="w-full text-xs py-2 px-3 rounded-md transition-colors hover:bg-white/5"
                style={{ color: "rgba(244,241,234,0.3)", fontFamily: "Manrope, sans-serif" }}
              >
                Reset Progress
              </motion.button>
            ) : (
              <Tooltip>
                <TooltipTrigger asChild>
                  <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={progress.resetProgress}
                    className="w-full flex justify-center py-2 rounded-md transition-colors hover:bg-white/5"
                    style={{ color: "rgba(244,241,234,0.3)" }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="1 4 1 10 7 10" />
                      <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
                    </svg>
                  </motion.button>
                </TooltipTrigger>
                <TooltipContent side="right" style={{ backgroundColor: "#242830", color: "#f4f1ea", border: "1px solid rgba(255,255,255,0.1)" }}>
                  Reset Progress
                </TooltipContent>
              </Tooltip>
            )}
          </AnimatePresence>
        </div>
      </motion.aside>
    </TooltipProvider>
  );
}
