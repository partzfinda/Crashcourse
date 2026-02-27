import { courseData } from "@/data/course-data";
import { CourseProgress } from "@/hooks/use-course-progress";
import { Lock, Check } from "lucide-react";
import { motion } from "framer-motion";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  TooltipProvider,
} from "@/components/ui/tooltip";

interface MobileNavProps {
  progress: CourseProgress;
}

export function MobileNav({ progress }: MobileNavProps) {
  return (
    <TooltipProvider delayDuration={300}>
      <div
        className="fixed bottom-0 left-0 right-0 z-30 flex items-center justify-around px-2 py-3 md:hidden"
        style={{
          backgroundColor: "rgba(26,29,35,0.95)",
          backdropFilter: "blur(12px)",
          borderTop: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        {courseData.map((day, index) => {
          const isUnlocked = progress.isDayUnlocked(index);
          const isActive = progress.activeDay === index;
          const dayProgress = progress.getDayProgress(index);
          const isComplete = dayProgress >= 100;

          return (
            <Tooltip key={index}>
              <TooltipTrigger asChild>
                <button
                  onClick={() => isUnlocked && progress.setActiveDay(index)}
                  className="relative flex flex-col items-center gap-1"
                  style={{ opacity: isUnlocked ? 1 : 0.3 }}
                >
                  <div className="relative">
                    <svg width="32" height="32" viewBox="0 0 32 32" className="transform -rotate-90">
                      <circle
                        cx="16"
                        cy="16"
                        r="13"
                        fill="none"
                        stroke="rgba(255,255,255,0.08)"
                        strokeWidth="2.5"
                      />
                      {isUnlocked && (
                        <motion.circle
                          cx="16"
                          cy="16"
                          r="13"
                          fill="none"
                          stroke={isComplete ? "#7fb069" : "#ff9500"}
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeDasharray={81.68}
                          initial={{ strokeDashoffset: 81.68 }}
                          animate={{
                            strokeDashoffset: 81.68 - (81.68 * dayProgress) / 100,
                          }}
                          transition={{ duration: 0.5 }}
                        />
                      )}
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      {!isUnlocked ? (
                        <Lock className="w-3 h-3" style={{ color: "rgba(244,241,234,0.3)" }} />
                      ) : isComplete ? (
                        <Check className="w-3.5 h-3.5" style={{ color: "#7fb069" }} />
                      ) : (
                        <span
                          className="text-[10px] font-bold"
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

                  {/* Active dot */}
                  {isActive && (
                    <motion.div
                      layoutId="mobileActiveIndicator"
                      className="w-1 h-1 rounded-full"
                      style={{ backgroundColor: "#ff9500" }}
                    />
                  )}
                </button>
              </TooltipTrigger>
              {!isUnlocked && (
                <TooltipContent
                  side="top"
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
            </Tooltip>
          );
        })}
      </div>
    </TooltipProvider>
  );
}
