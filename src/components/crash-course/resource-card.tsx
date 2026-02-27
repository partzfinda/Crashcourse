import { ResourceCard as ResourceCardType } from "@/data/course-data";
import { ExternalLink, Clock, Play, Globe, Github, BookOpen } from "lucide-react";
import { motion } from "framer-motion";

interface ResourceCardProps {
  resource: ResourceCardType;
  isCompleted: boolean;
  onToggle: () => void;
}

function getPlatformIcon(platform: string) {
  if (platform.toLowerCase().includes("youtube")) return <Play className="w-4 h-4" />;
  if (platform.toLowerCase().includes("github")) return <Github className="w-4 h-4" />;
  if (platform.toLowerCase().includes("bolt") || platform.toLowerCase().includes("sql")) return <BookOpen className="w-4 h-4" />;
  return <Globe className="w-4 h-4" />;
}

function getPlatformColor(platform: string) {
  if (platform.toLowerCase().includes("youtube")) return "#ff0000";
  if (platform.toLowerCase().includes("github")) return "#f4f1ea";
  return "#00d9ff";
}

export function ResourceCard({ resource, isCompleted, onToggle }: ResourceCardProps) {
  return (
    <motion.div
      className="relative rounded-lg overflow-hidden group cursor-pointer"
      style={{
        backgroundColor: "#242830",
        border: `1px solid ${isCompleted ? "rgba(127,176,105,0.3)" : "rgba(255,255,255,0.08)"}`,
      }}
      whileHover={{ y: -2, boxShadow: "0 8px 32px rgba(0,0,0,0.3)" }}
      transition={{ duration: 0.15 }}
    >
      <div className="flex items-center gap-4 p-4">
        {/* Platform icon */}
        <div
          className="shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
          style={{
            backgroundColor: `${getPlatformColor(resource.platform)}15`,
            color: getPlatformColor(resource.platform),
          }}
        >
          {getPlatformIcon(resource.platform)}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h4
            className="text-sm font-semibold truncate"
            style={{
              color: isCompleted ? "rgba(244,241,234,0.4)" : "rgba(244,241,234,0.9)",
              fontFamily: "Manrope, sans-serif",
              textDecoration: isCompleted ? "line-through" : "none",
            }}
          >
            {resource.title}
          </h4>
          <div className="flex items-center gap-2 mt-1">
            <span
              className="text-xs"
              style={{ color: getPlatformColor(resource.platform) }}
            >
              {resource.platform}
            </span>
            <span style={{ color: "rgba(244,241,234,0.2)" }}>·</span>
            <span className="flex items-center gap-1 text-xs" style={{ color: "rgba(244,241,234,0.4)" }}>
              <Clock className="w-3 h-3" />
              {resource.duration}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Checkbox */}
          <motion.button
            onClick={(e) => {
              e.stopPropagation();
              onToggle();
            }}
            className="w-5 h-5 rounded border-2 flex items-center justify-center transition-colors"
            style={{
              borderColor: isCompleted ? "#7fb069" : "rgba(255,255,255,0.2)",
              backgroundColor: isCompleted ? "#7fb069" : "transparent",
            }}
            whileTap={{ scale: 0.85 }}
          >
            {isCompleted && (
              <motion.svg
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.2 }}
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                stroke="white"
                strokeWidth="2"
              >
                <motion.path d="M2 6L5 9L10 3" />
              </motion.svg>
            )}
          </motion.button>

          {/* Open link */}
          <a
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="p-1.5 rounded-md transition-colors hover:bg-white/5"
            style={{ color: "rgba(244,241,234,0.3)" }}
          >
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}
