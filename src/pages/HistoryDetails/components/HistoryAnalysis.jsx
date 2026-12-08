import DetailedAnalysis from "./DetailedAnalysis";
import KeyInsights from "./KeyInsights";
import TopicsToPractice from "./TopicsToPractice";
import QuestionsToAsk from "./QuestionsToAsk";
import TitleAndTags from "./TitleAndTags";

import strengthsIcon from "../../../assets/svg/06-history-details/insight-strengths.svg";
import improveIcon from "../../../assets/svg/06-history-details/insight-areas-to-improve.svg";
import nextStepsIcon from "../../../assets/svg/06-history-details/insight-next-steps.svg";

import JSON5 from "json5";

function parseResult(analysis) {
  const raw = analysis.result;
  if (raw == null) return null; // pending or failed
  if (typeof raw !== "string") return raw; // already an object

  let cleaned = raw.trim().replace(/^```(?:json)?\s*|\s*```$/g, "");
  let resumeRev;
  try {
    if (analysis.type === "resume-review") {
      resumeRev = JSON.parse(cleaned);
      return resumeRev.result;
    }
    return JSON.parse(cleaned); // strict JSON
  } catch {
    try {
      if (analysis.type === "resume-review") {
        resumeRev = JSON5.parse(cleaned);
        return resumeRev.result;
      }
      return JSON5.parse(cleaned); // unquoted keys, trailing commas, etc.
    } catch (err) {
      console.error(`parseResult failed for ${analysis.type}:`, err.message);
      return null;
    }
  }
}

function HistoryAnalysis({ analysis, onSaveTitle, onAddTag, onRemoveTag }) {
  const result = parseResult(analysis);

  let content;
  if (analysis.status === "pending") {
    content = <p>This analysis is still being generated…</p>;
  } else if (!result) {
    content = (
      <p>
        We couldn&apos;t load the result of this analysis. Try creating it
        again.
      </p>
    );
  } else if (analysis.type === "resume-review") {
    content = <DetailedAnalysis analysis={result} />;
  } else if (analysis.type === "strengths-weaknesses") {
    // Convert DeepSeek's shape into the array KeyInsights expects
    const insights = [
      {
        icon: strengthsIcon,
        title: "Strengths",
        items: result.strengths ?? [],
      },
      {
        icon: improveIcon,
        title: "Areas to improve",
        items: result.weaknesses ?? [],
      },
      {
        icon: nextStepsIcon,
        title: "Suggested next steps",
        items: result.nextSteps ?? [],
      },
    ];
    content = <KeyInsights insights={insights} />;
  } else {
    content = (
      <>
        <TopicsToPractice
          topics={Array.isArray(result.topics) ? result.topics : []}
        />
        <QuestionsToAsk questions={result.questionsToAsk ?? []} />
      </>
    );
  }

  return (
    <>
      {content}
      <TitleAndTags
        title={analysis.title}
        tags={analysis.tags ?? []}
        onSaveTitle={onSaveTitle}
        onAddTag={onAddTag}
        onRemoveTag={onRemoveTag}
      />
    </>
  );
}

export default HistoryAnalysis;
