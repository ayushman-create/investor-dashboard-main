import { useState, useRef, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Header from "../../components/header/Header";
import DocumentsHeader from "./components/DocumentsHeader";
import DocumentStatsCards from "./components/DocumentStatsCards";
import DocumentCategories from "./components/DocumentCategories";
import RecentDocuments from "./components/RecentDocuments";
import DocumentPreviewModal from "./components/DocumentPreviewModal";
import Toast from "./components/Toast";
import { mockDocuments } from "./data/mockDocuments";
import "./DocumentsPage.css";

export default function DocumentsPage({ isDarkMode, toggleTheme, sidebarCollapsed }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [documents] = useState(mockDocuments);

  const [filteredCategory, setFilteredCategory] = useState(
    () => searchParams.get("category") || "all"
  );
  const [searchQuery, setSearchQuery] = useState(
    () => searchParams.get("search") || ""
  );
  const [toast, setToast] = useState(null);

  // 🔹 ref to restore focus to preview button
  const previewButtonRef = useRef(null);

  // 🔥 URL = SINGLE SOURCE OF TRUTH
  const previewId = searchParams.get("preview");
  const previewDocument = previewId
    ? documents.find(d => String(d.id) === String(previewId))
    : null;

  // 🔹 update page title
  useEffect(() => {
    const categoryTitle =
      filteredCategory !== "all"
        ? `${filteredCategory[0].toUpperCase()}${filteredCategory.slice(1)} | Document Vault`
        : "Document Vault";

    document.title = previewDocument
      ? `${previewDocument.name} | ${categoryTitle} | Emireq`
      : `${categoryTitle} | Emireq`;

    return () => {
      document.title = "Emireq";
    };
  }, [filteredCategory, previewDocument]);

  // 🔹 sync filters with URL (preserve preview)
  useEffect(() => {
    const params = new URLSearchParams();

    if (filteredCategory !== "all") params.set("category", filteredCategory);
    if (searchQuery) params.set("search", searchQuery);
    if (previewId) params.set("preview", previewId);

    setSearchParams(params, { replace: true });
  }, [filteredCategory, searchQuery, previewId, setSearchParams]);

  // 🔹 filter documents
  const filteredDocuments = documents.filter(doc => {
    const matchesCategory =
      filteredCategory === "all" ||
      doc.category.toLowerCase() === filteredCategory.toLowerCase();

    const matchesSearch =
      !searchQuery ||
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.category.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  // 🔹 stats
  const stats = {
    total: documents.length,
    verified: documents.filter(d => d.status === "verified").length,
    pending: documents.filter(d => d.status === "pending").length,
    totalSize: documents.reduce((sum, d) => sum + d.sizeMB, 0),
  };

  const categoryCounts = {
    compliance: documents.filter(d => d.category === "Compliance").length,
    agreements: documents.filter(d => d.category === "Agreements").length,
    tax: documents.filter(d => d.category === "Tax").length,
  };

  // 🔹 preview click (URL only)
  const handlePreview = (document, buttonRef) => {
    if (buttonRef) {
      previewButtonRef.current = buttonRef.current;
    }

    const params = new URLSearchParams(searchParams);
    params.set("preview", document.id);
    setSearchParams(params, { replace: false });
  };

  // 🔹 close modal
  const handleCloseModal = () => {
    const params = new URLSearchParams(searchParams);
    params.delete("preview");
    setSearchParams(params, { replace: false });

    if (previewButtonRef.current) {
      setTimeout(() => {
        previewButtonRef.current.focus();
        previewButtonRef.current = null;
      }, 100);
    }
  };

  // 🔹 download
  const handleDownload = (document) => {
    setToast({
      message: "Download started!",
      subtitle: `${document.name} is being downloaded`,
      type: "success",
    });
    setTimeout(() => setToast(null), 3000);
  };

  // 🔹 REQUIRED by DocumentsHeader (THIS WAS THE CRASH)
  const handleExportAll = async () => {
    setToast({
      message: "Export started!",
      subtitle: "All documents are being exported",
      type: "success",
    });
    await new Promise(resolve => setTimeout(resolve, 1000));
    setTimeout(() => setToast(null), 3000);
  };

  const handleUpload = async () => {
    setToast({
      message: "Upload started!",
      subtitle: "Your documents are being uploaded",
      type: "success",
    });
    await new Promise(resolve => setTimeout(resolve, 1000));
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className={`em-documents-page ${sidebarCollapsed ? "em-documents-page--sidebar-collapsed" : ""}`}>
      <Header isDarkMode={isDarkMode} toggleTheme={toggleTheme} />

      <div className="em-documents-page-content">
        <DocumentsHeader
          onExportAll={handleExportAll}
          onUpload={handleUpload}
        />

        <DocumentStatsCards stats={stats} />

        <DocumentCategories
          categoryCounts={categoryCounts}
          activeCategory={filteredCategory}
          onCategoryClick={setFilteredCategory}
        />

        <RecentDocuments
          documents={filteredDocuments}
          totalCount={documents.length}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          activeCategory={filteredCategory}
          onCategoryChange={setFilteredCategory}
          onPreview={handlePreview}
          onDownload={handleDownload}
        />
      </div>

      {/* ✅ URL-DRIVEN MODAL */}
      {previewDocument && (
        <DocumentPreviewModal
          document={previewDocument}
          onClose={handleCloseModal}
          onDownload={() => handleDownload(previewDocument)}
          previewButtonRef={previewButtonRef}
        />
      )}

      {toast && (
        <Toast {...toast} onClose={() => setToast(null)} />
      )}
    </div>
  );
}
