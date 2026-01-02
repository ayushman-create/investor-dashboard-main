import "./DocumentsHeader.css";

export default function DocumentsHeader({ onExportAll, onUpload }) {
  return (
    <div className="em-documents-header">
      <div className="em-documents-header-left">
        <h1 className="em-documents-title">Document Vault</h1>
        <p className="em-documents-subtitle">
          Manage your investment documents and compliance certificates
        </p>
      </div>
      
      <div className="em-documents-header-actions">
        <button
          className="em-documents-btn em-documents-btn--outline"
          onClick={onExportAll}
          aria-label="Export all documents"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 11.3333V1.33333M8 11.3333L5.33333 8.66667M8 11.3333L10.6667 8.66667M2.66667 14.6667H13.3333" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Export All
        </button>
        
        <button
          className="em-documents-btn em-documents-btn--primary"
          onClick={onUpload}
          aria-label="Upload documents"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 4.66667V11.3333M8 4.66667L5.33333 7.33333M8 4.66667L10.6667 7.33333M2.66667 14.6667H13.3333" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Upload Documents
        </button>
      </div>
    </div>
  );
}

