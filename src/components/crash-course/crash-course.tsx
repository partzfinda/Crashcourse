import { useState, useEffect } from "react";
import { useCourseProgress } from "@/hooks/use-course-progress";
import { DaySidebar } from "./day-sidebar";
import { DayContent } from "./day-content";
import { FloatingProgress } from "./floating-progress";
import { MobileNav } from "./mobile-nav";
import { QuickReferenceDrawer } from "./quick-reference-drawer";
import { ConfettiCelebration } from "./confetti-celebration";
import { BookOpen } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function CrashCourse() {
  const progress = useCourseProgress();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [showUnlockToast, setShowUnlockToast] = useState<number | null>(null);
  const [triggerConfetti, setTriggerConfetti] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [showCompletionOverlay, setShowCompletionOverlay] = useState(false);

  const sidebarWidth = isMobile ? 0 : sidebarCollapsed ? 72 : 280;

  // Responsive detection
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Handle day unlock animation
  useEffect(() => {
    if (progress.justUnlockedDay !== null) {
      setShowUnlockToast(progress.justUnlockedDay);
      setTimeout(() => {
        setShowUnlockToast(null);
        progress.clearJustUnlocked();
      }, 3000);
    }
  }, [progress.justUnlockedDay]);

  // Handle day completion
  useEffect(() => {
    if (progress.justCompletedDay !== null) {
      setTriggerConfetti(true);
      // Check if all days are complete
      if (progress.overallProgress >= 100) {
        setTimeout(() => setShowCompletionOverlay(true), 1500);
      }
      progress.clearJustCompleted();
    }
  }, [progress.justCompletedDay]);

  return (
    <div
      className="min-h-screen relative"
      style={{
        backgroundColor: "#1a1d23",
        backgroundImage:
          "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.03) 1px, transparent 0)",
        backgroundSize: "24px 24px",
      }}
    >
      {/* Sidebar - desktop only */}
      {!isMobile && (
        <DaySidebar
          progress={progress}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
      )}

      {/* Floating progress header */}
      <FloatingProgress progress={progress} sidebarWidth={sidebarWidth} />

      {/* Main content */}
      <motion.main
        initial={false}
        animate={{ marginLeft: sidebarWidth }}
        transition={{ duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
        className="pb-20 md:pb-0"
      >
        <DayContent progress={progress} />
      </motion.main>

      {/* Mobile bottom nav */}
      {isMobile && <MobileNav progress={progress} />}

      {/* Quick reference FAB */}
      <motion.button
        onClick={() => setDrawerOpen(true)}
        className="fixed z-20 rounded-full p-3.5 shadow-xl"
        style={{
          backgroundColor: "#00d9ff",
          color: "#1a1d23",
          bottom: isMobile ? 80 : 24,
          right: 24,
          boxShadow: "0 0 24px rgba(0,217,255,0.3)",
        }}
        whileHover={{ scale: 1.1, boxShadow: "0 0 32px rgba(0,217,255,0.5)" }}
        whileTap={{ scale: 0.95 }}
      >
        <BookOpen className="w-5 h-5" />
      </motion.button>

      {/* Quick reference drawer */}
      <QuickReferenceDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />

      {/* Confetti */}
      <ConfettiCelebration
        trigger={triggerConfetti}
        onComplete={() => setTriggerConfetti(false)}
      />

      {/* Unlock toast notification */}
      <AnimatePresence>
        {showUnlockToast !== null && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 50, x: "-50%" }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="fixed bottom-8 left-1/2 z-50 flex items-center gap-3 px-6 py-4 rounded-xl"
            style={{
              backgroundColor: "#242830",
              border: "1px solid rgba(255,149,0,0.3)",
              boxShadow: "0 8px 32px rgba(0,0,0,0.4), 0 0 24px rgba(255,149,0,0.1)",
            }}
          >
            <span className="text-xl">🔓</span>
            <div>
              <p
                className="text-sm font-bold"
                style={{ color: "#ff9500", fontFamily: "Space Grotesk, sans-serif" }}
              >
                Day {showUnlockToast + 1} Unlocked!
              </p>
              <p className="text-xs mt-0.5" style={{ color: "rgba(244,241,234,0.5)" }}>
                Keep up the great work!
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Course completion overlay */}
      <AnimatePresence>
        {showCompletionOverlay && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center"
            style={{ backgroundColor: "rgba(26,29,35,0.9)", backdropFilter: "blur(8px)" }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.2 }}
              className="text-center px-8 py-12 rounded-2xl max-w-lg mx-4"
              style={{
                backgroundColor: "#242830",
                border: "1px solid rgba(255,149,0,0.3)",
                boxShadow: "0 0 64px rgba(255,149,0,0.1)",
              }}
            >
              <span className="text-6xl block mb-6">🏆</span>
              <h2
                className="text-3xl font-extrabold mb-4"
                style={{ color: "#ff9500", fontFamily: "Space Grotesk, sans-serif" }}
              >
                Course Complete!
              </h2>
              <p
                className="text-base leading-relaxed mb-8"
                style={{ color: "rgba(244,241,234,0.6)", fontFamily: "Inter, sans-serif" }}
              >
                Congratulations! You've completed all 7 days of the CTO Crash Course.
                You now have the foundation to speak developer language, make technical
                decisions, and lead your engineering team with confidence.
              </p>
              <div className="flex gap-3 justify-center">
                <button
                  onClick={() => {
                    progress.resetProgress();
                    setShowCompletionOverlay(false);
                  }}
                  className="px-5 py-2.5 rounded-lg text-sm font-medium transition-colors hover:bg-white/5"
                  style={{
                    color: "rgba(244,241,234,0.5)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    fontFamily: "Manrope, sans-serif",
                  }}
                >
                  Restart Course
                </button>
                <button
                  onClick={() => {
                    setShowCompletionOverlay(false);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="px-5 py-2.5 rounded-lg text-sm font-bold"
                  style={{
                    color: "#1a1d23",
                    backgroundColor: "#ff9500",
                    fontFamily: "Manrope, sans-serif",
                  }}
                >
                  Review Content
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
