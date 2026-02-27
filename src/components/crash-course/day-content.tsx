import { courseData, getDayItemsCount } from "@/data/course-data";
import { CourseProgress } from "@/hooks/use-course-progress";
import { ContentSectionBlock } from "./content-section";
import { motion } from "framer-motion";

interface DayContentProps {
  progress: CourseProgress;
}

export function DayContent({ progress }: DayContentProps) {
  const day = courseData[progress.activeDay];
  const dayProgress = progress.getDayProgress(progress.activeDay);
  const completedCount = progress.getDayCompletedCount(progress.activeDay);
  const totalCount = getDayItemsCount(progress.activeDay);

  return (
    <div className="max-w-[920px] mx-auto px-6 md:px-16 pt-24 pb-20">
      {/* Day header */}
      <motion.div
        key={progress.activeDay}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
        className="mb-16"
      >
        {/* Day label */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-3xl">{day.icon}</span>
          <span
            className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full"
            style={{
              color: "#ff9500",
              backgroundColor: "rgba(255,149,0,0.1)",
              fontFamily: "Manrope, sans-serif",
              border: "1px solid rgba(255,149,0,0.2)",
            }}
          >
            Day {day.day} of 7
          </span>
        </div>

        {/* Title */}
        <h1
          className="text-4xl md:text-5xl font-extrabold leading-tight"
          style={{
            color: "#f4f1ea",
            fontFamily: "Space Grotesk, sans-serif",
          }}
        >
          {day.title}
        </h1>

        {/* Subtitle */}
        <p
          className="text-lg mt-4 leading-relaxed"
          style={{
            color: "rgba(244,241,234,0.5)",
            fontFamily: "Inter, sans-serif",
          }}
        >
          {day.subtitle}
        </p>

        {/* Day progress bar */}
        <div className="mt-8 flex items-center gap-4">
          <div
            className="flex-1 h-2.5 rounded-full overflow-hidden"
            style={{ backgroundColor: "rgba(255,149,0,0.1)" }}
          >
            <motion.div
              className="h-full rounded-full"
              style={{
                backgroundColor: dayProgress >= 100 ? "#7fb069" : "#ff9500",
              }}
              initial={{ width: 0 }}
              animate={{ width: `${dayProgress}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          </div>
          <span
            className="text-sm font-bold shrink-0"
            style={{
              color: dayProgress >= 100 ? "#7fb069" : "#ff9500",
              fontFamily: "Space Grotesk, sans-serif",
            }}
          >
            {completedCount}/{totalCount} — {Math.round(dayProgress)}%
          </span>
        </div>

        {/* Unlock hint */}
        {dayProgress < 80 && progress.activeDay < 6 && (
          <p
            className="text-xs mt-3"
            style={{ color: "rgba(244,241,234,0.3)", fontFamily: "Inter, sans-serif" }}
          >
            Complete 80% to unlock Day {day.day + 1}
          </p>
        )}
        {dayProgress >= 80 && dayProgress < 100 && progress.activeDay < 6 && (
          <p
            className="text-xs mt-3"
            style={{ color: "rgba(127,176,105,0.7)", fontFamily: "Inter, sans-serif" }}
          >
            ✅ Day {day.day + 1} unlocked! Keep going to complete this day.
          </p>
        )}
        {dayProgress >= 100 && (
          <p
            className="text-xs mt-3"
            style={{ color: "#7fb069", fontFamily: "Inter, sans-serif" }}
          >
            🎉 Day {day.day} complete!{" "}
            {progress.activeDay < 6 ? `Move on to Day ${day.day + 1}.` : "You've finished the course!"}
          </p>
        )}
      </motion.div>

      {/* Sections */}
      <motion.div
        key={`sections-${progress.activeDay}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.2 }}
        className="space-y-8"
      >
        {day.sections.map((section, idx) => (
          <motion.div
            key={section.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * idx, duration: 0.4 }}
          >
            <ContentSectionBlock section={section} progress={progress} />
          </motion.div>
        ))}
      </motion.div>

      {/* Bottom navigation */}
      <div className="mt-20 flex items-center justify-between">
        {progress.activeDay > 0 && (
          <motion.button
            onClick={() => progress.setActiveDay(progress.activeDay - 1)}
            className="flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-medium transition-colors hover:bg-white/5"
            style={{
              color: "rgba(244,241,234,0.5)",
              border: "1px solid rgba(255,255,255,0.08)",
              fontFamily: "Manrope, sans-serif",
            }}
            whileHover={{ x: -3 }}
            whileTap={{ scale: 0.97 }}
          >
            ← Day {progress.activeDay}
          </motion.button>
        )}
        <div className="flex-1" />
        {progress.activeDay < 6 && progress.isDayUnlocked(progress.activeDay + 1) && (
          <motion.button
            onClick={() => progress.setActiveDay(progress.activeDay + 1)}
            className="flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-bold transition-all"
            style={{
              color: "#1a1d23",
              backgroundColor: "#ff9500",
              fontFamily: "Manrope, sans-serif",
            }}
            whileHover={{ x: 3, boxShadow: "0 0 24px rgba(255,149,0,0.3)" }}
            whileTap={{ scale: 0.97 }}
          >
            Day {progress.activeDay + 2} →
          </motion.button>
        )}
      </div>
    </div>
  );
}
