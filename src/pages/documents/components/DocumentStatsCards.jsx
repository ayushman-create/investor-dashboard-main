import "./DocumentStatsCards.css";

export default function DocumentStatsCards({ stats }) {
  return (
    <div className="em-document-stats-grid">
      <div className="em-document-stat-card em-document-stat-card--blue">
        <div className="em-document-stat-badge em-document-stat-badge--blue">
          All Documents
        </div>
        <div className="em-document-stat-icon em-document-stat-icon--blue">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M14 2V8H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M16 13H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M16 17H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M10 9H9H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <div className="em-document-stat-content">
          <p className="em-document-stat-label">Total Documents</p>
          <p className="em-document-stat-value">{stats.total}</p>
        </div>
        <div className="em-document-stat-bg-shape em-document-stat-bg-shape--blue"></div>
      </div>

      <div className="em-document-stat-card em-document-stat-card--green">
        <div className="em-document-stat-badge em-document-stat-badge--green">
          Active
        </div>
        <div className="em-document-stat-icon em-document-stat-icon--green">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M9 12L11 14L15 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <div className="em-document-stat-content">
          <p className="em-document-stat-label">Verified</p>
          <p className="em-document-stat-value">{stats.verified}</p>
        </div>
        <div className="em-document-stat-bg-shape em-document-stat-bg-shape--green"></div>
      </div>

      <div className="em-document-stat-card em-document-stat-card--orange">
        <div className="em-document-stat-badge em-document-stat-badge--orange">
          Review
        </div>
        <div className="em-document-stat-icon em-document-stat-icon--orange">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <div className="em-document-stat-content">
          <p className="em-document-stat-label">Pending</p>
          <p className="em-document-stat-value">{stats.pending}</p>
        </div>
        <div className="em-document-stat-bg-shape em-document-stat-bg-shape--orange"></div>
      </div>

      <div className="em-document-stat-card em-document-stat-card--purple">
        <div className="em-document-stat-badge em-document-stat-badge--purple">
          Storage
        </div>
        <div className="em-document-stat-icon em-document-stat-icon--purple">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M21 16V8C20.9996 7.64928 20.9071 7.30481 20.7315 7.00116C20.556 6.69751 20.3037 6.44536 20 6.27L13 2.27C12.696 2.09446 12.3511 2.00205 12 2.00205C11.6489 2.00205 11.304 2.09446 11 2.27L4 6.27C3.69626 6.44536 3.44398 6.69751 3.26846 7.00116C3.09294 7.30481 3.00036 7.64928 3 8V16C3.00036 16.3507 3.09294 16.6952 3.26846 16.9988C3.44398 17.3025 3.69626 17.5546 4 17.73L11 21.73C11.304 21.9055 11.6489 21.9979 12 21.9979C12.3511 21.9979 12.696 21.9055 13 21.73L20 17.73C20.3037 17.5546 20.556 17.3025 20.7315 16.9988C20.9071 16.6952 20.9996 16.3507 21 16Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M3.27002 6.96L12 12.01L20.73 6.96" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M12 22.08V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <div className="em-document-stat-content">
          <p className="em-document-stat-label">Total Size</p>
          <p className="em-document-stat-value">{stats.totalSize.toFixed(1)} MB</p>
        </div>
        <div className="em-document-stat-bg-shape em-document-stat-bg-shape--purple"></div>
      </div>
    </div>
  );
}

