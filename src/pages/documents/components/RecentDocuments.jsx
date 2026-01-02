import DocumentRow from "./DocumentRow";
import "./RecentDocuments.css";

export default function RecentDocuments({
  documents,
  totalCount,
  searchQuery,
  onSearchChange,
  activeCategory,
  onCategoryChange,
  onPreview,
  onDownload,
}) {
  const categories = ["all", "compliance", "agreements", "tax"];

  const getCategoryLabel = (cat) => {
    const labels = {
      all: "All",
      compliance: "Compliance",
      agreements: "Agreements",
      tax: "Tax",
    };
    return labels[cat] || cat;
  };

  return (
    <div className="em-recent-documents">
      <div className="em-recent-documents-header">
        <div className="em-recent-documents-title-section">
          <h2 className="em-recent-documents-title">Recent Documents</h2>
          <p className="em-recent-documents-subtitle">
            Quickly access your latest uploaded documents and reports.
          </p>
        </div>
        <div className="em-recent-documents-count-badge">
          {totalCount} documents
        </div>
      </div>

      <div className="em-recent-documents-filters">
        <div className="em-recent-documents-filter-pills">
          {categories.map((category) => (
            <button
              key={category}
              className={`em-recent-documents-filter-pill ${
                activeCategory === category
                  ? "em-recent-documents-filter-pill--active"
                  : ""
              }`}
              onClick={() => onCategoryChange(category)}
              aria-label={`Filter by ${getCategoryLabel(category)}`}
            >
              {getCategoryLabel(category)}
            </button>
          ))}
        </div>

        <div className="em-recent-documents-search">
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="em-recent-documents-search-icon"
          >
            <path
              d="M7.33333 12.6667C10.2789 12.6667 12.6667 10.2789 12.6667 7.33333C12.6667 4.38781 10.2789 2 7.33333 2C4.38781 2 2 4.38781 2 7.33333C2 10.2789 4.38781 12.6667 7.33333 12.6667Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M13.9996 13.9996L11.0996 11.0996"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <input
            type="text"
            placeholder="Search documents..."
            className="em-recent-documents-search-input"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search documents"
          />
        </div>
      </div>

      <div className="em-recent-documents-list">
        {documents.length > 0 ? (
          documents.map((document) => (
            <DocumentRow
              key={document.id}
              document={document}
              onPreview={onPreview}
              onDownload={() => onDownload(document)}
            />
          ))
        ) : (
          <div className="em-recent-documents-empty">
            <p>No documents found matching your filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}

