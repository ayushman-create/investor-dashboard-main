import { useState, useEffect, useRef } from "react";
import { BrowserRouter, Routes, Route, useNavigate, useSearchParams, useLocation } from "react-router-dom";
import Sidebar from "./components/sidebar/Sidebar";
import LogoutConfirmModal from "./components/logout-modal/LogoutConfirmModal";
import Dashboard from "./pages/Dashboard";
import ProfilePage from "./pages/profile/ProfilePage";
import Portfolio from "./pages/Portfolio";
import TokenPage from "./pages/token/TokenPage";
import AnalyticsPage from "./pages/analytics/AnalyticsPage";
import LoginPage from "./pages/auth/LoginPage";
import DocumentsPage from "./pages/documents/DocumentsPage";
import "./App.css";

function AppContent() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const logoutButtonRef = useRef(null);
  const isInitialMount = useRef(true);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  // Sync logout modal with URL query param
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      // Check if URL has confirmLogout param on mount
      const hasConfirmLogout = searchParams.get("confirmLogout") === "true";
      if (hasConfirmLogout) {
        setShowLogoutModal(true);
      }
      return;
    }

    const hasConfirmLogout = searchParams.get("confirmLogout") === "true";
    if (hasConfirmLogout && !showLogoutModal) {
      setShowLogoutModal(true);
    } else if (!hasConfirmLogout && showLogoutModal) {
      setShowLogoutModal(false);
    }
  }, [searchParams]);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const handleLogoutClick = (e) => {
    // Store ref to logout button for focus return
    if (e && e.currentTarget) {
      logoutButtonRef.current = e.currentTarget;
    } else {
      logoutButtonRef.current = document.activeElement;
    }
    
    setShowLogoutModal(true);
    // Update URL with query param
    const params = new URLSearchParams(searchParams);
    params.set("confirmLogout", "true");
    setSearchParams(params, { replace: false });
  };

  const handleCloseLogoutModal = () => {
    setShowLogoutModal(false);
    // Remove query param from URL
    const params = new URLSearchParams(searchParams);
    params.delete("confirmLogout");
    setSearchParams(params, { replace: false });
    
    // Return focus to logout button
    if (logoutButtonRef.current) {
      setTimeout(() => {
        logoutButtonRef.current?.focus();
        logoutButtonRef.current = null;
      }, 100);
    }
  };

  const handleConfirmLogout = () => {
    // Clear auth state (mock logout)
    localStorage.removeItem("authToken");
    sessionStorage.clear();
    
    // Close modal
    setShowLogoutModal(false);
    
    // Remove query param
    const params = new URLSearchParams(searchParams);
    params.delete("confirmLogout");
    setSearchParams(params, { replace: true });
    
    // Navigate to login page
    navigate("/auth/login");
  };

  // Don't show sidebar on auth pages
  const isAuthPage = location.pathname.startsWith("/auth");

  return (
    <div className={`em-app ${isDarkMode ? 'em-app--dark' : ''}`}>
      {!isAuthPage && (
        <Sidebar 
          collapsed={sidebarCollapsed} 
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
          onLogoutClick={handleLogoutClick}
        />
      )}

      <main className={`em-main ${sidebarCollapsed ? 'em-main--expanded' : ''} ${isAuthPage ? 'em-main--auth' : ''}`}>
        <Routes>
          <Route path="/" element={<Dashboard isDarkMode={isDarkMode} toggleTheme={toggleTheme} sidebarCollapsed={sidebarCollapsed} />} />
          <Route path="/profile" element={<ProfilePage toggleTheme={toggleTheme} />} />
          <Route path="/portfolio" element={<Portfolio toggleTheme={toggleTheme} />} />
          <Route path="/dashboard/token" element={<TokenPage isDarkMode={isDarkMode} toggleTheme={toggleTheme} sidebarCollapsed={sidebarCollapsed} />} />
          <Route path="/dashboard/analytics" element={<AnalyticsPage isDarkMode={isDarkMode} toggleTheme={toggleTheme} sidebarCollapsed={sidebarCollapsed} />} />
          <Route path="/dashboard/documents" element={<DocumentsPage isDarkMode={isDarkMode} toggleTheme={toggleTheme} sidebarCollapsed={sidebarCollapsed} />} />
          <Route path="/auth/login" element={<LoginPage />} />
        </Routes>
      </main>

      {showLogoutModal && (
        <LogoutConfirmModal
          onClose={handleCloseLogoutModal}
          onConfirm={handleConfirmLogout}
        />
      )}
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
