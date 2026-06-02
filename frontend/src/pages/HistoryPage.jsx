
import { useState, useEffect } from 'react'
import axios from 'axios'
import HistoryCard from '../components/HistoryCard'

function HistoryPage({ apiUrl }) {
  const [analyses, setAnalyses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchAnalyses()
  }, [])

  const fetchAnalyses = async () => {
    try {
      setLoading(true)
      setError(null)

      const response = await axios.get(`${apiUrl}/api/analyses`)
      setAnalyses(response.data)

      console.log(`✅ Loaded ${response.data.length} analyses from MongoDB`)
    } catch (err) {
      console.error('Error fetching analyses:', err)
      setError('Failed to load history. Make sure backend is running.')
    } finally {
      setLoading(false)
    }
  }


  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this analysis?')) {
      return
    }

    try {
      await axios.delete(`${apiUrl}/api/analyses/${id}`)

      
      setAnalyses(analyses.filter((analysis) => analysis._id !== id))
      console.log('✅ Analysis deleted successfully')
    } catch (err) {
      console.error('Error deleting analysis:', err)
      setError('Failed to delete analysis')
    }
  }

  
  if (loading) {
    return (
      <div className="history-page">
        <div className="loading-spinner">
          <p>Loading your analysis history...</p>
        </div>
      </div>
    )
  }

  
  if (error) {
    return (
      <div className="history-page">
        <div className="error-message">
          <p>❌ {error}</p>
          <button className="retry-btn" onClick={fetchAnalyses}>
            Retry
          </button>
        </div>
      </div>
    )
  }

 
  if (analyses.length === 0) {
    return (
      <div className="history-page">
        <div className="empty-state">
          <p>📭 No analyses yet</p>
          <p>Upload and analyze a resume to see your history here!</p>
        </div>
      </div>
    )
  }

  
  return (
    <div className="history-page">
      <div className="history-header">
        <h2>📋 Your Resume Analysis History</h2>
        <p>{analyses.length} analyses saved</p>
      </div>

      <div className="history-grid">
        {analyses.map((analysis) => (
          <HistoryCard
            key={analysis._id}
            analysis={analysis}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  )
}

export default HistoryPage
