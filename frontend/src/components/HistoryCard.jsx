
function HistoryCard({ analysis, onDelete }) {

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

 
  const getScoreColor = (score) => {
    if (score >= 75) return '#10b981' // Green
    if (score >= 50) return '#f59e0b' // Yellow
    return '#ef4444' // Red
  }

  return (
    <div className="history-card">
     
      <div className="history-card-header">
        <div className="history-card-title">
          <h3>📄 {analysis.resumeName}</h3>
          <p className="history-card-date">{formatDate(analysis.createdAt)}</p>
        </div>

        
        <button
          className="delete-btn"
          onClick={() => onDelete(analysis._id)}
          title="Delete this analysis"
        >
          🗑️ Delete
        </button>
      </div>

     
      <div className="history-card-score">
        <div
          className="score-badge"
          style={{ backgroundColor: getScoreColor(analysis.score) }}
        >
          <p className="score-value">{analysis.score}</p>
          <p className="score-label">ATS Score</p>
        </div>
      </div>

     
      <div className="history-card-section">
        <h4>💪 Strengths ({analysis.strengths.length})</h4>
        {analysis.strengths.length > 0 ? (
          <ul className="history-card-list">
            {analysis.strengths.slice(0, 3).map((item, idx) => (
              <li key={idx}>✓ {item}</li>
            ))}
            {analysis.strengths.length > 3 && (
              <li className="more-items">
                +{analysis.strengths.length - 3} more
              </li>
            )}
          </ul>
        ) : (
          <p className="no-items">No strengths recorded</p>
        )}
      </div>

   
      <div className="history-card-section">
        <h4>⚠️ Weaknesses ({analysis.weaknesses.length})</h4>
        {analysis.weaknesses.length > 0 ? (
          <ul className="history-card-list">
            {analysis.weaknesses.slice(0, 3).map((item, idx) => (
              <li key={idx}>✗ {item}</li>
            ))}
            {analysis.weaknesses.length > 3 && (
              <li className="more-items">
                +{analysis.weaknesses.length - 3} more
              </li>
            )}
          </ul>
        ) : (
          <p className="no-items">No weaknesses recorded</p>
        )}
      </div>

   
      <div className="history-card-section">
        <h4>🎯 Missing Skills ({analysis.missingSkills.length})</h4>
        {analysis.missingSkills.length > 0 ? (
          <ul className="history-card-list">
            {analysis.missingSkills.slice(0, 3).map((skill, idx) => (
              <li key={idx}>📌 {skill}</li>
            ))}
            {analysis.missingSkills.length > 3 && (
              <li className="more-items">
                +{analysis.missingSkills.length - 3} more
              </li>
            )}
          </ul>
        ) : (
          <p className="no-items">No missing skills</p>
        )}
      </div>
    </div>
  )
}

export default HistoryCard
