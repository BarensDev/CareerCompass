import { useState, useEffect } from 'react'
import { getAnalyses } from '../../services/historyService'

import sunOrbit from '../../assets/svg/05-history/history-progress-orbit.svg'
import strengthsIcon from '../../assets/svg/05-history/strengths-weaknesses-badge.svg'
import resumeReviewIcon from '../../assets/svg/05-history/resume-review-badge.svg'
import interviewIcon from '../../assets/svg/05-history/interview-preparation-badge.svg'

import styles from './History.module.css'

import HistoryList from '../../components/HistoryList.jsx'

const tabs = [
  { id: 'all', label: 'All analyses'},
  { id: 'resume-review', label: 'Resume review' },
  { id: 'strengths-weaknesses', label: 'Strengths & weaknesses'},
  { id: 'interview-preparation', label: 'Interview preparation' },
]

const analysesTest = [
  {
    id: '1',
    icon: strengthsIcon,
    title: 'Marketing resume review',
    description: 'Review of current resume for marketing roles',
    idType: 'strengths-weaknesses',
    type: 'Strengths and weaknesses',
    tags: [
      { label: 'Marketing', color: 'blue' },
      { label: 'Resume', color: 'gray' },
    ],
    date: '2026-10-21',
  },
  {
    id: '2',
    icon: interviewIcon,
    title: 'Career development plan',
    description: 'Guidance for next career steps',
    idType: 'interview-preparation',
    type: 'Interview preparation',
    tags: [
      { label: 'Growth', color: 'red' },
      { label: 'Career plan', color: 'gray' },
    ],
    date: '2026-10-14',
  },
  {
    id: '3',
    icon: resumeReviewIcon,
    title: 'Product manager analysis',
    description: 'Analysis for product management roles',
    idType: 'resume-review',
    type: 'Resume review',
    tags: [
      { label: 'Product', color: 'green' },
      { label: 'Interview', color: 'gray' },
    ],
    date: '2026-10-03',
  },
  {
    id: '4',
    icon: resumeReviewIcon,
    title: 'Updated resume analysis',
    description: 'Revised resume with new experience',
    idType: 'resume-review',
    type: 'Resume review',
    tags: [
      { label: 'Resume', color: 'green' },
      { label: 'Skills', color: 'gray' },
      { label: 'Test', color: 'gray' },
    ],
    date: '2026-09-18',
  },
]

function History() {
  const [activeTab, setActiveTab] = useState(tabs[0].id)
  const [analyses, setAnalyses] = useState([...analysesTest]) // Initialize with the static analyses array

  useEffect(() => {
    // Fetch analyses from the database and update the state
    // For now, we are using the static analyses array defined above
    async function fetchAnalyses() {

      try {
        const analysesData = await getAnalyses();
        console.log('Fetched analyses:', analysesData);
        setAnalyses(analysesData);
      } catch (error) {
        console.error('Error fetching analyses:', error);
      }
    }
    fetchAnalyses();
    
  }, [])

  function handleCount(tabId) {
    if (tabId === 'all') {
      return analyses.length
    }
    return analyses.reduce((count, analysis) => (analysis.type === tabId ? count + 1 : count), 0)
  }

  return (
    <div className={styles.page}>
      <img src={sunOrbit} alt="" className={styles.decoration} />

      <header className={styles.header}>
        <p className={styles.eyebrow}>History</p>
        <h1 className={styles.title}>
          Your work,
          <br />
          seen <em>more clearly</em>.
        </h1>
        <p className={styles.description}>
          Return to your saved career analyses whenever you need them. Review, edit or delete
          previous results to keep your career insights organized.
        </p>
      </header>

      <nav className={styles.tabs}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={activeTab === tab.id ? `${styles.tab} ${styles.tabActive}` : styles.tab}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label} ({handleCount(tab.id)})
          </button>
        ))}
      </nav>
      <HistoryList analyses={analyses} activeTab={activeTab} />
    </div>

  )
}

export default History
