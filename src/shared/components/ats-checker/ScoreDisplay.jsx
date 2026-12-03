"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  XCircle,
  FileText,
  Target,
  Lightbulb,
  Sparkles,
  ShieldCheck,
  Search,
  Info,
} from "lucide-react";

// ======================================================
// GENERAL HELPERS
// ======================================================

const clampScore = value => {
  const number = Number(value);
  if (!Number.isFinite(number)) return 0;
  return Math.min(100, Math.max(0, Math.round(number)));
};

const humanize = value =>
  String(value || "")
    .replace(/[_-]/g, " ")
    .replace(/\b\w/g, char => char.toUpperCase());

const getKeywordName = item => {
  if (typeof item === "string") return item;
  if (!item || typeof item !== "object") return "";
  return item.keyword || item.name || item.term || item.text || item.value || "";
};

const getScoreColor = score => {
  if (score >= 80) return "#527B65";
  if (score >= 60) return "#68769D";
  if (score >= 40) return "#B77936";
  return "#C45D56";
};

const getScoreLabel = score => {
  if (score >= 90) return "Excellent";
  if (score >= 80) return "Very good";
  if (score >= 60) return "Good";
  if (score >= 40) return "Needs improvement";
  return "Needs attention";
};

// ======================================================
// SEVERITY HELPERS
// ======================================================

const getSeverity = severity => {
  const normalized = String(severity || "info").toLowerCase();

  if (["high", "critical", "error", "urgent"].includes(normalized)) {
    return "high";
  }

  if (["medium", "warning", "moderate"].includes(normalized)) {
    return "medium";
  }

  if (["low", "success", "minor", "suggestion"].includes(normalized)) {
    return "low";
  }

  return "info";
};

const getSeverityStyles = severity => {
  const styles = {
    high: {
      icon: XCircle,
      iconColor: "text-[#B6534D]",
      background: "bg-[#FAF0EE]",
      border: "border-[#EAD2CE]",
      label: "High priority",
      labelColor: "text-[#A34842]",
    },
    medium: {
      icon: AlertTriangle,
      iconColor: "text-[#A8732E]",
      background: "bg-[#F8F1E5]",
      border: "border-[#E8D9BD]",
      label: "Medium priority",
      labelColor: "text-[#936322]",
    },
    low: {
      icon: Lightbulb,
      iconColor: "text-[#527B65]",
      background: "bg-[#EDF3EE]",
      border: "border-[#D5E3D8]",
      label: "Suggestion",
      labelColor: "text-[#456B55]",
    },
    info: {
      icon: Info,
      iconColor: "text-[#68769D]",
      background: "bg-[#F0F1F6]",
      border: "border-[#DDE0EA]",
      label: "Information",
      labelColor: "text-[#566486]",
    },
  };

  return styles[severity] || styles.info;
};

// ======================================================
// RECOMMENDATION HELPERS
// ======================================================

const normalizeRecommendations = data => {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.recommendations)) return data.recommendations;
  if (Array.isArray(data?.items)) return data.items;
  if (Array.isArray(data?.results)) return data.results;
  return [];
};

const getRecommendationCategory = item => {
  if (!item || typeof item !== "object") return "";
  return String(item.category || item.type || "").trim();
};

const getRecommendationTitle = item => {
  if (typeof item === "string") return item;
  if (!item || typeof item !== "object") return "Resume improvement";

  const category = getRecommendationCategory(item).toLowerCase();

  const candidates = [
    item.title,
    item.heading,
    item.name,
    item.label,
    item.recommendationTitle,
    item.issueTitle,
    item.message,
    item.suggestion,
    item.recommendation,
  ];

  for (const candidate of candidates) {
    if (typeof candidate !== "string" || !candidate.trim()) continue;

    const value = candidate.trim();

    if (
      value.toLowerCase() === category ||
      value.toLowerCase() === String(item.type || "").toLowerCase()
    ) {
      continue;
    }

    return value;
  }

  return category ? humanize(category) : "Resume improvement";
};

const getRecommendationDescription = item => {
  if (!item || typeof item !== "object") return "";

  const title = getRecommendationTitle(item).toLowerCase();

  const fields = [
    "description",
    "details",
    "explanation",
    "reason",
    "feedback",
    "action",
    "improvement",
    "fix",
    "tip",
    "issue",
    "text",
  ];

  for (const field of fields) {
    const value = item[field];

    if (typeof value === "string" && value.trim()) {
      if (value.trim().toLowerCase() !== title) return value.trim();
    }

    if (value && typeof value === "object" && !Array.isArray(value)) {
      const nested = value.description || value.message || value.text || value.suggestion;

      if (typeof nested === "string" && nested.trim()) {
        return nested.trim();
      }
    }
  }

  return "";
};

const getRecommendationSeverity = item => {
  if (!item || typeof item !== "object") return "info";
  return getSeverity(item.severity || item.priority || item.level);
};

// ======================================================
// KEYWORD HELPERS
// ======================================================

const getKeywordArray = (source, keys) => {
  for (const key of keys) {
    if (Array.isArray(source?.[key])) return source[key];
  }
  return [];
};

const getNumericCount = (source, keys, fallback) => {
  for (const key of keys) {
    const value = source?.[key];

    if (typeof value === "number" && Number.isFinite(value)) {
      return Math.max(0, value);
    }
  }

  return fallback;
};

const normalizeKeywordData = keywordGap => {
  const source = keywordGap || {};

  const matchedItems = getKeywordArray(source, [
    "matched",
    "found",
    "matchedKeywords",
    "foundKeywords",
  ]);

  const partialItems = getKeywordArray(source, [
    "partial",
    "partiallyMatched",
    "partialKeywords",
    "partiallyMatchedKeywords",
  ]);

  const missingItems = getKeywordArray(source, [
    "missing",
    "notFound",
    "missingKeywords",
    "unmatchedKeywords",
  ]);

  const matchedCount = getNumericCount(
    source,
    ["matchedCount", "matchedKeywordsCount", "foundCount"],
    matchedItems.length
  );

  const partialCount = getNumericCount(
    source,
    ["partialCount", "partialKeywordsCount", "partiallyMatchedCount"],
    partialItems.length
  );

  const missingCount = getNumericCount(
    source,
    ["missingCount", "missingKeywordsCount", "notFoundCount"],
    missingItems.length
  );

  const calculatedTotal = matchedCount + partialCount + missingCount;
  const apiTotal = Number(source.totalKeywords);

  const totalKeywords = Number.isFinite(apiTotal) && apiTotal > 0 ? apiTotal : calculatedTotal;

  const hasData =
    calculatedTotal > 0 ||
    matchedItems.length > 0 ||
    partialItems.length > 0 ||
    missingItems.length > 0;

  const coverage =
    totalKeywords > 0 ? Math.round(((matchedCount + partialCount * 0.5) / totalKeywords) * 100) : 0;

  return {
    matchedItems,
    partialItems,
    missingItems,
    matchedCount,
    partialCount,
    missingCount,
    totalKeywords,
    coverage,
    hasData,
  };
};

// ======================================================
// SCORE GAUGE
// ======================================================

function ScoreGauge({ score }) {
  const normalizedScore = clampScore(score);
  const color = getScoreColor(normalizedScore);

  const radius = 65;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (normalizedScore / 100) * circumference;

  return (
    <div className="relative flex h-40 w-40 shrink-0 items-center justify-center">
      <svg
        viewBox="0 0 160 160"
        className="h-full w-full -rotate-90"
        role="img"
        aria-label={`Resume score: ${normalizedScore} out of 100`}
      >
        <circle cx="80" cy="80" r={radius} fill="none" stroke="#EAE8E0" strokeWidth="10" />

        <motion.circle
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          className="text-4xl font-semibold tracking-tight text-[#24231F]"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {normalizedScore}
        </motion.span>

        <span className="mt-0.5 text-xs text-[#777970]">out of 100</span>
      </div>
    </div>
  );
}

// ======================================================
// STAT ITEM
// ======================================================

function StatCard({ icon: Icon, label, value, description, color = "blue" }) {
  const iconColors = {
    blue: "text-[#68769D] bg-[#F0F1F6]",
    green: "text-[#527B65] bg-[#EDF3EE]",
    purple: "text-[#68769D] bg-[#F0F1F6]",
  };

  return (
    <div className="min-w-0 border-t border-[#EAE8E0] px-1 py-4 sm:border-t-0 sm:px-4 sm:py-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm text-[#62645D]">{label}</span>

        <div
          className={`flex h-8 w-8 items-center justify-center rounded-lg ${
            iconColors[color] || iconColors.blue
          }`}
        >
          <Icon size={16} />
        </div>
      </div>

      <p className="mt-3 text-2xl font-semibold tabular-nums text-[#24231F]">{value}</p>

      <p className="mt-1 text-xs leading-5 text-[#777970]">{description}</p>
    </div>
  );
}

// ======================================================
// RECOMMENDATION ITEM
// ======================================================

function RecommendationCard({ recommendation }) {
  const severity = getRecommendationSeverity(recommendation);
  const styles = getSeverityStyles(severity);
  const Icon = styles.icon;

  const title = getRecommendationTitle(recommendation);
  const description = getRecommendationDescription(recommendation);
  const category = getRecommendationCategory(recommendation);

  return (
    <div className="border-t border-[#EAE8E0] py-5 first:border-t-0">
      <div className="flex items-start gap-3">
        <div
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${styles.background}`}
        >
          <Icon size={17} className={styles.iconColor} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="text-sm font-semibold leading-5 text-[#24231F]">{title}</h4>

            <span
              className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${styles.background} ${styles.labelColor}`}
            >
              {styles.label}
            </span>
          </div>

          {description && <p className="mt-2 text-sm leading-6 text-[#62645D]">{description}</p>}

          {category && (
            <span className="mt-3 inline-flex rounded-md bg-[#F5F3EC] px-2 py-1 text-[10px] font-medium capitalize text-[#777970]">
              {humanize(category)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

// ======================================================
// KEYWORD LIST
// ======================================================

function KeywordList({ title, items = [], type }) {
  const styles = {
    matched: {
      icon: CheckCircle2,
      color: "text-[#527B65]",
      background: "bg-[#EDF3EE]",
    },
    partial: {
      icon: AlertTriangle,
      color: "text-[#A8732E]",
      background: "bg-[#F8F1E5]",
    },
    missing: {
      icon: XCircle,
      color: "text-[#B6534D]",
      background: "bg-[#FAF0EE]",
    },
  };

  const style = styles[type] || styles.matched;
  const Icon = style.icon;
  const validItems = items.filter(item => getKeywordName(item));

  return (
    <div className="border-t border-[#EAE8E0] py-4">
      <div className="mb-3 flex items-center gap-2">
        <div className={`flex h-7 w-7 items-center justify-center rounded-md ${style.background}`}>
          <Icon size={14} className={style.color} />
        </div>

        <h4 className="text-sm font-semibold text-[#24231F]">{title}</h4>

        <span className="ml-auto text-xs tabular-nums text-[#777970]">{validItems.length}</span>
      </div>

      {validItems.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {validItems.map((item, index) => {
            const name = getKeywordName(item);

            return (
              <span
                key={`${name}-${index}`}
                className={`rounded-md px-2.5 py-1.5 text-xs font-medium ${style.background} ${style.color}`}
              >
                {name}
              </span>
            );
          })}
        </div>
      ) : (
        <p className="text-xs text-[#777970]">
          {type === "missing" ? "No missing keywords identified." : "No keywords in this category."}
        </p>
      )}
    </div>
  );
}

// ======================================================
// MAIN SCORE DISPLAY
// ======================================================

export default function ScoreDisplay({
  score,
  grade,
  summary,
  recommendations = [],
  checks = [],
  jdMatchScore,
  keywordGap,
}) {
  const [activeFilter, setActiveFilter] = useState("all");

  const normalizedScore = clampScore(score);
  const scoreColor = getScoreColor(normalizedScore);

  const recommendationItems = useMemo(
    () => normalizeRecommendations(recommendations),
    [recommendations]
  );

  const keywordData = useMemo(() => normalizeKeywordData(keywordGap), [keywordGap]);

  const filteredRecommendations = useMemo(() => {
    if (activeFilter === "all") return recommendationItems;

    return recommendationItems.filter(item => getRecommendationSeverity(item) === activeFilter);
  }, [recommendationItems, activeFilter]);

  const severityCounts = useMemo(() => {
    return recommendationItems.reduce(
      (counts, item) => {
        const severity = getRecommendationSeverity(item);
        counts[severity] += 1;
        return counts;
      },
      { high: 0, medium: 0, low: 0, info: 0 }
    );
  }, [recommendationItems]);

  const readability = !Array.isArray(checks)
    ? checks?.readability || checks?.dimensions?.readability || null
    : null;

  const readabilityScore =
    typeof readability?.score === "number" ? clampScore(readability.score) : null;

  const checkItems = Array.isArray(checks) ? checks : [];
  const hasJdMatch = typeof jdMatchScore === "number" || keywordData.hasData;

  const safeJdMatchScore =
    typeof jdMatchScore === "number"
      ? clampScore(jdMatchScore)
      : typeof keywordGap?.score === "number"
        ? clampScore(keywordGap.score)
        : null;

  const filters = [
    { id: "all", label: "All", count: recommendationItems.length },
    { id: "high", label: "High", count: severityCounts.high },
    { id: "medium", label: "Medium", count: severityCounts.medium },
    { id: "low", label: "Suggestions", count: severityCounts.low },
    { id: "info", label: "Info", count: severityCounts.info },
  ];

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 text-[#24231F]">
      {/* SCORE OVERVIEW */}

      <motion.section
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="overflow-hidden border border-[#EAE8E0] bg-white"
      >
        <div className="p-5 sm:p-8">
          <div className="flex flex-col items-center gap-6 sm:flex-row">
            <ScoreGauge score={normalizedScore} />

            <div className="min-w-0 flex-1 text-center sm:text-left">
              <div className="mb-3 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                <span
                  className="rounded-full px-3 py-1 text-xs font-semibold"
                  style={{
                    color: scoreColor,
                    backgroundColor: `${scoreColor}12`,
                  }}
                >
                  {getScoreLabel(normalizedScore)}
                </span>

                {grade && (
                  <span className="rounded-full bg-[#F5F3EC] px-3 py-1 text-xs font-semibold text-[#62645D]">
                    Grade {grade}
                  </span>
                )}
              </div>

              <h2 className="font-display text-2xl font-medium tracking-tight text-[#24231F] sm:text-3xl">
                Your resume analysis
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-6 text-[#62645D]">
                {summary ||
                  "Your resume has been analyzed. Review the findings and recommendations below to identify opportunities for improvement."}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-3 sm:justify-start">
                <span className="inline-flex items-center gap-1.5 text-xs text-[#777970]">
                  <ShieldCheck size={14} className="text-[#527B65]" />
                  Resume analysis
                </span>

                <span className="hidden text-[#D5D3CB] sm:inline">·</span>

                <span className="inline-flex items-center gap-1.5 text-xs text-[#777970]">
                  <FileText size={14} />
                  Actionable feedback
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 border-t border-[#EAE8E0] bg-[#FFFEF9] p-4 sm:grid-cols-3 sm:p-5">
          <StatCard
            icon={Target}
            label="Resume score"
            value={`${normalizedScore}/100`}
            description="Overall content assessment"
            color="blue"
          />

          <StatCard
            icon={Lightbulb}
            label="Recommendations"
            value={recommendationItems.length}
            description="Areas to review and improve"
            color="purple"
          />

          <StatCard
            icon={Search}
            label="JD keyword match"
            value={
              safeJdMatchScore !== null
                ? `${safeJdMatchScore}%`
                : keywordData.hasData
                  ? `${keywordData.matchedCount} matched`
                  : "Not checked"
            }
            description={
              hasJdMatch
                ? "Based on the supplied job description"
                : "Add a job description to compare"
            }
            color="green"
          />
        </div>
      </motion.section>

      {/* DOCUMENT READABILITY */}

      <motion.section
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="border border-[#EAE8E0] bg-white p-5 sm:p-6"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F0F1F6] text-[#68769D]">
              <FileText size={19} />
            </div>

            <div>
              <h3 className="font-semibold text-[#24231F]">Document readability</h3>
              <p className="text-xs text-[#777970]">
                PDF/DOCX text extraction and formatting checks
              </p>
            </div>
          </div>

          {readabilityScore !== null && (
            <span className="text-xl font-semibold tabular-nums text-[#24231F]">
              {readabilityScore}/100
            </span>
          )}
        </div>

        {readability ? (
          <div className="mt-5 space-y-3">
            {typeof readability.textExtractable === "boolean" && (
              <div className="flex items-center justify-between gap-3 border-t border-[#EAE8E0] py-3">
                <span className="text-sm text-[#62645D]">Text extraction</span>

                <span
                  className={`flex items-center gap-1.5 text-sm font-semibold ${
                    readability.textExtractable ? "text-[#527B65]" : "text-[#B6534D]"
                  }`}
                >
                  {readability.textExtractable ? (
                    <CheckCircle2 size={16} />
                  ) : (
                    <AlertCircle size={16} />
                  )}
                  {readability.textExtractable ? "Extractable" : "Issue detected"}
                </span>
              </div>
            )}

            {typeof readability.cleanFormatting === "boolean" && (
              <div className="flex items-center justify-between gap-3 border-t border-[#EAE8E0] py-3">
                <span className="text-sm text-[#62645D]">Document formatting</span>

                <span
                  className={`flex items-center gap-1.5 text-sm font-semibold ${
                    readability.cleanFormatting ? "text-[#527B65]" : "text-[#A8732E]"
                  }`}
                >
                  {readability.cleanFormatting ? (
                    <CheckCircle2 size={16} />
                  ) : (
                    <AlertTriangle size={16} />
                  )}
                  {readability.cleanFormatting ? "No detected issue" : "Needs review"}
                </span>
              </div>
            )}

            {Array.isArray(readability.issues) && readability.issues.length > 0 && (
              <div className="border border-[#E8D9BD] bg-[#F8F1E5] p-4">
                <p className="mb-2 text-sm font-semibold text-[#936322]">Detected issues</p>

                <ul className="space-y-2">
                  {readability.issues.map((issue, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-[#936322]">
                      <AlertTriangle size={15} className="mt-0.5 shrink-0" />
                      {issue}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {Array.isArray(readability.recommendations) &&
              readability.recommendations.length > 0 && (
                <div className="space-y-2 border-t border-[#EAE8E0] pt-4">
                  {readability.recommendations.map((item, index) => (
                    <p
                      key={index}
                      className="flex items-start gap-2 text-sm leading-6 text-[#62645D]"
                    >
                      <Info size={15} className="mt-0.5 shrink-0 text-[#68769D]" />
                      {item}
                    </p>
                  ))}
                </div>
              )}
          </div>
        ) : (
          <div className="mt-5 flex items-start gap-3 bg-[#F5F3EC] p-4">
            <Info size={17} className="mt-0.5 shrink-0 text-[#777970]" />
            <p className="text-sm leading-6 text-[#62645D]">
              Document readability details are not available for this analysis.
            </p>
          </div>
        )}
      </motion.section>

      {/* JOB DESCRIPTION MATCH */}

      {hasJdMatch && (
        <motion.section
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="border border-[#EAE8E0] bg-white p-5 sm:p-6"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F0F1F6] text-[#68769D]">
                <Target size={19} />
              </div>

              <div>
                <h3 className="font-semibold text-[#24231F]">Job description match</h3>
                <p className="text-xs text-[#777970]">Keyword comparison with your target role</p>
              </div>
            </div>

            {safeJdMatchScore !== null && (
              <div className="text-left sm:text-right">
                <p className="text-3xl font-semibold tabular-nums text-[#24231F]">
                  {safeJdMatchScore}%
                </p>
                <p className="text-xs text-[#777970]">Keyword match score</p>
              </div>
            )}
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="bg-[#EDF3EE] p-4">
              <p className="text-2xl font-semibold tabular-nums text-[#456B55]">
                {keywordData.matchedCount}
              </p>
              <p className="mt-1 text-xs font-medium text-[#456B55]">Matched keywords</p>
            </div>

            <div className="bg-[#F8F1E5] p-4">
              <p className="text-2xl font-semibold tabular-nums text-[#936322]">
                {keywordData.partialCount}
              </p>
              <p className="mt-1 text-xs font-medium text-[#936322]">Partial matches</p>
            </div>

            <div className="bg-[#FAF0EE] p-4">
              <p className="text-2xl font-semibold tabular-nums text-[#A34842]">
                {keywordData.missingCount}
              </p>
              <p className="mt-1 text-xs font-medium text-[#A34842]">Missing keywords</p>
            </div>
          </div>

          {keywordData.totalKeywords > 0 && (
            <div className="mt-5">
              <div className="mb-2 flex items-center justify-between gap-3 text-xs text-[#777970]">
                <span>Weighted keyword coverage</span>
                <span className="tabular-nums">
                  {keywordData.coverage}% · {keywordData.totalKeywords} keywords
                </span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-[#EAE8E0]">
                <div className="flex h-full">
                  <div
                    className="h-full bg-[#527B65]"
                    style={{
                      width: `${
                        (keywordData.matchedCount / (keywordData.totalKeywords || 1)) * 100
                      }%`,
                    }}
                  />

                  <div
                    className="h-full bg-[#C99A55]"
                    style={{
                      width: `${
                        ((keywordData.partialCount * 0.5) / (keywordData.totalKeywords || 1)) * 100
                      }%`,
                    }}
                  />
                </div>
              </div>

              <p className="mt-2 text-xs text-[#777970]">
                Exact matches count fully; partial matches count half.
              </p>
            </div>
          )}

          <div className="mt-5">
            <KeywordList title="Matched keywords" items={keywordData.matchedItems} type="matched" />

            <KeywordList
              title="Partially matched"
              items={keywordData.partialItems}
              type="partial"
            />

            <KeywordList title="Missing keywords" items={keywordData.missingItems} type="missing" />
          </div>

          <p className="mt-4 text-xs leading-5 text-[#777970]">
            Keyword matching indicates content relevance. It does not guarantee ATS ranking or
            interview selection. Only include skills and experience that accurately reflect your
            background.
          </p>
        </motion.section>
      )}

      {/* RESUME CHECKS */}

      {checkItems.length > 0 && (
        <section className="border border-[#EAE8E0] bg-white p-5 sm:p-6">
          <h3 className="mb-4 font-semibold text-[#24231F]">Resume checks</h3>

          <div className="grid grid-cols-1 gap-x-6 sm:grid-cols-2">
            {checkItems.map((check, index) => {
              const passed = check?.passed ?? check?.success ?? check?.status === "passed";

              return (
                <div key={index} className="flex items-start gap-3 border-t border-[#EAE8E0] py-4">
                  {passed ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#527B65]" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#A8732E]" />
                  )}

                  <div>
                    <p className="text-sm font-medium text-[#24231F]">
                      {check?.title || check?.name || check?.label || `Check ${index + 1}`}
                    </p>

                    {(check?.message || check?.description) && (
                      <p className="mt-1 text-sm leading-6 text-[#62645D]">
                        {check.message || check.description}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* IMPROVEMENT RECOMMENDATIONS */}

      <motion.section
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="border border-[#EAE8E0] bg-white p-5 sm:p-6"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F0F1F6] text-[#68769D]">
                <Sparkles size={17} />
              </div>

              <h3 className="text-lg font-semibold text-[#24231F]">Improvement recommendations</h3>
            </div>

            <p className="mt-2 text-sm text-[#62645D]">
              Focus on these changes to strengthen your resume.
            </p>
          </div>

          <span className="text-xs text-[#777970]">
            {recommendationItems.length} recommendations
          </span>
        </div>

        {recommendationItems.length > 0 ? (
          <>
            {/* FILTERS */}

            <div className="-mx-1 mt-5 overflow-x-auto px-1 pb-2">
              <div className="flex w-max gap-2">
                {filters.map(filter => {
                  const selected = activeFilter === filter.id;

                  return (
                    <button
                      key={filter.id}
                      type="button"
                      onClick={() => setActiveFilter(filter.id)}
                      aria-pressed={selected}
                      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#68769D] focus-visible:ring-offset-2 ${
                        selected
                          ? "border-[#24231F] bg-[#24231F] text-white"
                          : "border-[#EAE8E0] bg-white text-[#62645D] hover:border-[#B9B9B0] hover:bg-[#F5F3EC]"
                      }`}
                    >
                      {filter.label}

                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${
                          selected ? "bg-white/15 text-white" : "bg-[#F5F3EC] text-[#777970]"
                        }`}
                      >
                        {filter.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* RECOMMENDATION ITEMS */}

            <div className="mt-3">
              {filteredRecommendations.length > 0 ? (
                filteredRecommendations.map((recommendation, index) => (
                  <motion.div
                    key={
                      recommendation?.id ||
                      `${recommendation?.category || "recommendation"}-${index}`
                    }
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.2,
                      delay: Math.min(index * 0.04, 0.2),
                    }}
                  >
                    <RecommendationCard recommendation={recommendation} />
                  </motion.div>
                ))
              ) : (
                <div className="border-t border-[#EAE8E0] px-4 py-8 text-center">
                  <CheckCircle2 size={25} className="mx-auto text-[#527B65]" />

                  <p className="mt-2 text-sm font-semibold text-[#24231F]">
                    No recommendations in this category
                  </p>

                  <p className="mt-1 text-xs text-[#777970]">
                    Try another filter to see more feedback.
                  </p>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="mt-5 border-t border-[#EAE8E0] px-4 py-8 text-center">
            <CheckCircle2 size={28} className="mx-auto text-[#527B65]" />

            <p className="mt-3 text-sm font-semibold text-[#24231F]">
              No recommendations available
            </p>

            <p className="mt-1 text-xs text-[#777970]">
              There are no additional recommendations in this analysis.
            </p>
          </div>
        )}
      </motion.section>

      {/* NEXTCV CTA */}

      <motion.section
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="border-y border-[#EAE8E0] bg-[#F5F3EC] px-5 py-8 sm:px-8 sm:py-10"
      >
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl">
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-medium text-[#68769D]">
              <Sparkles size={13} />
              Take the next step
            </div>

            <h3 className="font-display text-2xl font-medium tracking-tight text-[#24231F] sm:text-3xl">
              Make your resume stronger.
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#62645D]">
              Use NextCV to create and improve your resume with AI writing assistance, professional
              templates and a live preview.
            </p>

            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#777970]">
              <span className="flex items-center gap-1.5">
                <Check size={13} className="text-[#527B65]" />
                Free to build and edit
              </span>

              <span className="flex items-center gap-1.5">
                <Check size={13} className="text-[#527B65]" />
                One-time payment
              </span>
            </div>
          </div>

          <div className="w-full shrink-0 sm:w-auto">
            <Link
              href="/dashboard/builder"
              className="group flex w-full items-center justify-center gap-2 bg-black px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#24231F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#68769D] focus-visible:ring-offset-2 sm:w-auto"
            >
              Improve My Resume
              <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
            </Link>

            <p className="mt-3 text-center text-[11px] text-[#777970] sm:text-right">
              Start building your resume
            </p>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
