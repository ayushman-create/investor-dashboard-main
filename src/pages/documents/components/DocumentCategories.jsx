import "./DocumentCategories.css";

export default function DocumentCategories({ categoryCounts, activeCategory, onCategoryClick }) {
  const categories = [
    {
      id: "compliance",
      title: "Compliance Certificates",
      description: "KYC, AML, And Regulatory Compliance Documents",
      icon: "shield",
      color: "green",
      count: categoryCounts.compliance,
    },
    {
      id: "agreements",
      title: "Agreements",
      description: "Investment Agreements And Legal Contracts",
      icon: "document",
      color: "blue",
      count: categoryCounts.agreements,
    },
    {
      id: "tax",
      title: "Tax Reports",
      description: "Tax Statements And Financial Reports",
      icon: "dollar",
      color: "orange",
      count: categoryCounts.tax,
    },
  ];

  const getIcon = (iconName) => {
    switch (iconName) {
      case "shield":
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L4 5V11C4 16.55 7.16 21.74 12 23C16.84 21.74 20 16.55 20 11V5L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M12 12V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        );
      case "document":
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M14 2V8H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M16 13H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M16 17H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M10 9H9H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        );
      case "dollar":
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 1V23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M17 5H9.5C8.57174 5 7.6815 5.36875 7.02513 6.02513C6.36875 6.6815 6 7.57174 6 8.5C6 9.42826 6.36875 10.3185 7.02513 10.9749C7.6815 11.6312 8.57174 12 9.5 12H14.5C15.4283 12 16.3185 12.3687 16.9749 13.0251C17.6312 13.6815 18 14.5717 18 15.5C18 16.4283 17.6312 17.3185 16.9749 17.9749C16.3185 18.6312 15.4283 19 14.5 19H6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="em-document-categories-grid">
      {categories.map((category) => (
        <button
          key={category.id}
          className={`em-document-category-card em-document-category-card--${category.color} ${
            activeCategory === category.id ? "em-document-category-card--active" : ""
          }`}
          onClick={() => onCategoryClick(category.id)}
          aria-label={`Filter by ${category.title}`}
        >
          <div className={`em-document-category-badge em-document-category-badge--${category.color}`}>
            {category.count} Docs
          </div>
          
          <div className={`em-document-category-icon em-document-category-icon--${category.color}`}>
            {getIcon(category.icon)}
          </div>
          
          <div className="em-document-category-content">
            <h3 className="em-document-category-title">{category.title}</h3>
            <p className="em-document-category-description">{category.description}</p>
          </div>
          
          <div className={`em-document-category-bg-shape em-document-category-bg-shape--${category.color}`}></div>
        </button>
      ))}
    </div>
  );
}

