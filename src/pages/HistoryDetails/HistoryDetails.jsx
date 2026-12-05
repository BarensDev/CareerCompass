import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { deleteAnalysis } from "../../services/historyService";
import ConfirmModal from "../../components/ConfirmModal.jsx";
import modalStyles from "../../components/ConfirmModal.module.css";

import strengthsIcon from "../../assets/svg/06-history-details/insight-strengths.svg";
import improveIcon from "../../assets/svg/06-history-details/insight-areas-to-improve.svg";
import nextStepsIcon from "../../assets/svg/06-history-details/insight-next-steps.svg";
import arrowLeft from "../../assets/svg/07-icons/blue/arrow-left.svg";
import styles from "./HistoryDetails.module.css";
import HistoryDetailsTabs from "./components/HistoryDetailsTabs";
import HistoryResume from "./components/HistoryResume";
import HistoryAnalysis from "./components/HistoryAnalysis";
import { formatDate } from "../../utils/utils";

// Placeholder content until the analysis comes from Firebase
const insights = [
  {
    icon: strengthsIcon,
    title: "Strengths",
    items: [
      "Diverse experience across digital marketing channels.",
      "Demonstrated ability to work with cross-functional teams.",
      "Strong focus on data-driven decisions.",
    ],
  },
  {
    icon: improveIcon,
    title: "Areas to improve",
    items: [
      "Add more specific, measurable results where possible.",
      "Highlight key skills earlier in your resume.",
      "Consider including relevant industry keywords.",
    ],
  },
  {
    icon: nextStepsIcon,
    title: "Suggested next steps",
    items: [
      "Quantify impact with clear outcomes.",
      "Strengthen your professional summary.",
      "Tailor your experience to your target roles.",
    ],
  },
];

const tags = ["Marketing", "Resume"];

const analyses =
  "Your resume shows a solid foundation in marketing, with hands-on experience in campaign coordination, content creation and performance reporting. You demonstrate familiarity with digital channels and cross-functional collaboration, which are valuable skills in many marketing roles. To strengthen your profile, consider adding specific achievements and measurable results to demonstrate the impact of your work.";

const originalResume = `Jordan Davis
Marketing Professional
jordan.davis@email.com · Lisbon, Portugal

PROFESSIONAL SUMMARY
Marketing professional with 5+ years of experience in digital campaigns, content creation and performance analysis. Comfortable working with cross-functional teams to plan, launch and report on multi-channel campaigns.

EXPERIENCE
Marketing Specialist — Brightline Studio (2022 – Present)
- Coordinate paid social and email campaigns across four product lines.
- Produce weekly performance reports for the leadership team.
- Work with design and sales to align campaign messaging.

Marketing Coordinator — Northwind Agency (2019 – 2022)
- Managed the content calendar for three client accounts.
- Wrote blog posts, newsletters and social copy.
- Supported event planning and post-event follow-up.

EDUCATION
BA in Communication Sciences — University of Lisbon (2019)

SKILLS
Google Analytics, Meta Ads, Mailchimp, HubSpot, Copywriting, Canva`;

const AnalysisObject = {
  id: "an_8f3k2m",
  type: "interviewPrep",
  schemaVersion: 1,
  createdAt: "2026-12-01T12:23:00Z",

  source: {
    basedOn: "resume",
    jobPostProvided: false,
    targetRole: "Senior Marketing Specialist / Digital Marketing Manager",
    resumeName: "Jordan Davis",
  },

  summary: {
    readiness: "medium",
    overview:
      "Jordan has solid, well-rounded campaign experience across paid social, email and content. The biggest risk in interviews is the lack of measurable results — expect interviewers to push for numbers and impact.",
    strengths: [
      "5+ years of steady progression from coordinator to specialist",
      "Hands-on with a strong tool stack (Meta Ads, HubSpot, Google Analytics)",
      "Experience reporting directly to leadership",
    ],
    focusAreas: [
      "Quantifying campaign results",
      "Explaining strategy, not just execution",
      "Budget and channel decision-making",
    ],
    nextSteps: [
      "Pick 2–3 campaigns and write down their key numbers (CTR, conversions, ROAS) before the interview",
      "Prepare 3 STAR stories: a success, a failure and a disagreement with another team",
      "Practice the high-priority questions out loud, aiming for 2 minutes per answer",
      "Add measurable results to your CV's Brightline Studio section",
      "Research the company's ads and emails so you can comment on them in the interview",
    ],
    note: "No job post was provided, so questions are based on the resume and typical roles at the next career level. Add a job post for more targeted preparation.",
  },

  topics: [
    {
      id: "t1",
      name: "Campaign performance and results",
      priority: "high",
      whyItMatters:
        "You produce weekly performance reports, but your CV shows no metrics. Interviewers will want proof of impact.",
      questions: [
        {
          id: "t1q1",
          type: "experience",
          question:
            "Tell me about the most successful campaign you ran at Brightline Studio. How did you measure its success?",
          tips: [
            "Pick one campaign and give concrete numbers (CTR, conversions, ROAS, revenue).",
            "Explain the baseline so the improvement has context.",
            "Mention what you learned and repeated later.",
          ],
        },
        {
          id: "t1q2",
          type: "technical",
          question:
            "Which KPIs do you include in your weekly leadership reports, and why those?",
          tips: [
            "Separate vanity metrics from business metrics.",
            "Show you adapt the report to what leadership decides on.",
          ],
        },
        {
          id: "t1q3",
          type: "behavioral",
          question:
            "Describe a time a campaign underperformed. What did you do?",
          tips: [
            "Use the STAR method: Situation, Task, Action, Result.",
            "Focus on how you diagnosed the problem with data.",
          ],
        },
      ],
    },
    {
      id: "t2",
      name: "Paid social strategy",
      priority: "high",
      whyItMatters:
        "Meta Ads across four product lines is your strongest hands-on area — expect deep questions on it.",
      questions: [
        {
          id: "t2q1",
          type: "technical",
          question:
            "How do you split a paid social budget across four product lines with different goals?",
          tips: [
            "Talk about prioritizing by margin, goal or funnel stage.",
            "Mention testing a small budget before scaling.",
          ],
        },
        {
          id: "t2q2",
          type: "technical",
          question: "How do you structure A/B tests for ad creatives on Meta?",
          tips: [
            "Change one variable at a time.",
            "Mention sample size and how long you let a test run.",
          ],
        },
        {
          id: "t2q3",
          type: "experience",
          question:
            "Walk me through how you set up targeting for a new product launch.",
          tips: [
            "Cover audiences: lookalikes, retargeting, interests.",
            "Explain how you refined targeting after launch.",
          ],
        },
      ],
    },
    {
      id: "t3",
      name: "Email marketing and automation",
      priority: "medium",
      whyItMatters:
        "You list Mailchimp and HubSpot. Interviewers may test whether you build automated journeys or only send campaigns.",
      questions: [
        {
          id: "t3q1",
          type: "technical",
          question:
            "How would you build a welcome email sequence for new subscribers in HubSpot?",
          tips: [
            "Describe the number of emails, timing and goal of each.",
            "Mention segmentation and personalization.",
          ],
        },
        {
          id: "t3q2",
          type: "technical",
          question:
            "Open rates dropped 20% over two months. How do you investigate?",
          tips: [
            "Check deliverability, list health and subject lines.",
            "Mention privacy changes that affect open-rate tracking.",
          ],
        },
      ],
    },
    {
      id: "t4",
      name: "Cross-functional collaboration",
      priority: "medium",
      whyItMatters:
        "You work with design and sales to align messaging — a common source of behavioral questions.",
      questions: [
        {
          id: "t4q1",
          type: "behavioral",
          question:
            "Tell me about a time sales and marketing disagreed on campaign messaging. How was it resolved?",
          tips: [
            "Show you listened to both sides.",
            "End with the outcome and what changed afterwards.",
          ],
        },
        {
          id: "t4q2",
          type: "behavioral",
          question:
            "How do you give feedback to a designer when a creative isn't working?",
          tips: [
            "Base feedback on goals and data, not personal taste.",
            "Give a real example if you can.",
          ],
        },
        {
          id: "t4q3",
          type: "experience",
          question:
            "How do you present results to leadership when the news isn't good?",
          tips: [
            "Lead with the facts, then the plan to fix it.",
            "Connect it to your weekly reporting experience.",
          ],
        },
      ],
    },
    {
      id: "t5",
      name: "Content strategy and copywriting",
      priority: "low",
      whyItMatters:
        "A clear strength from your agency years. Prepare one strong example and you'll be in good shape.",
      questions: [
        {
          id: "t5q1",
          type: "experience",
          question:
            "How did you plan content calendars for three different client accounts at the same time?",
          tips: [
            "Explain your process and tools.",
            "Mention how you adapted tone of voice per client.",
          ],
        },
        {
          id: "t5q2",
          type: "technical",
          question:
            "How do you decide whether a piece of content performed well?",
          tips: [
            "Link content metrics to the business goal, such as leads rather than only views.",
          ],
        },
      ],
    },
  ],

  questionsToAsk: [
    {
      id: "qa1",
      question:
        "How does the team measure marketing success, and which metrics matter most to leadership?",
      why: "Shows you think about business impact.",
    },
    {
      id: "qa2",
      question: "How are budget decisions made across channels?",
      why: "Signals you're ready for more strategic responsibility.",
    },
    {
      id: "qa3",
      question: "What would success look like in this role after six months?",
      why: "Helps you understand expectations and shows initiative.",
    },
  ],
};

// Placeholder title until the analysis is loaded with getAnalysis(id)
const analysisTitle = "Marketing resume review";

function HistoryDetails() {
  const { id } = useParams(); // from the route /history/:id
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("analysis");

  // ── Delete flow (same behaviour as "Delete account") ──
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  function openDeleteModal() {
    setDeleteError("");
    setShowDeleteModal(true);
  }

  function closeDeleteModal() {
    if (deleting) return;
    setShowDeleteModal(false);
  }

  async function handleDeleteAnalysis() {
    setDeleting(true);
    setDeleteError("");
    try {
      await deleteAnalysis(id);
      // This page no longer exists → go back to the list
      navigate("/history", { replace: true });
    } catch (err) {
      console.error("Error deleting analysis:", err);
      setDeleteError("Couldn't delete this analysis. Please try again.");
      setDeleting(false);
    }
  }

  return (
    <div className={styles.page}>
      <Link to="/history" className={styles.back}>
        <img src={arrowLeft} alt="" />
        Back to history
      </Link>

      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>{analysisTitle}</h1>
          <p className={styles.meta}>
            <span>Strengths and weaknesses</span>
            <span className={styles.metaDot}>·</span>
            <span>October 21, 2026</span>
          </p>
        </div>

        <button
          type="button"
          className={styles.deleteButton}
          onClick={openDeleteModal}
        >
          <span className={styles.trashIcon} aria-hidden="true" />
          Delete
        </button>
      </header>

      <HistoryDetailsTabs activeTab={activeTab} onTabChange={setActiveTab} />

      {activeTab === "original-resume" ? (
        <HistoryResume
          resume={originalResume}
          submittedAt={formatDate("2026-10-21", "long")}
        />
      ) : (
        <HistoryAnalysis insights={insights} tags={tags} analyses={analyses} topics={AnalysisObject.topics}
          questionsToAsk={AnalysisObject.questionsToAsk}
        />
      )}

      {showDeleteModal && (
        <ConfirmModal
          title="Delete this analysis?"
          error={deleteError}
          pending={deleting}
          confirmLabel="Delete analysis"
          onConfirm={handleDeleteAnalysis}
          onCancel={closeDeleteModal}
        >
          <p className={modalStyles.modalText}>
            &ldquo;{analysisTitle}&rdquo; and its original resume will be
            permanently deleted. This can&apos;t be undone.
          </p>
        </ConfirmModal>
      )}
    </div>
  );
}

export default HistoryDetails;
