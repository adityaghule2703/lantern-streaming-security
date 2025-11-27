import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Users from './components/Users';
import PropertyTable from './components/PropertyTable';
import NewUserTable from './components/NewUserTable';
import EmailAlert from './components/EmailAlert';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import Reports from './components/Reports';
import Footer from './components/Footer';
import WapiDataTable from './components/WapiDataTable';
import FrequentTenants from './components/FrequentTenants';

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles }) => {
  const role = localStorage.getItem('role');
  
  if (!allowedRoles.includes(role)) {
    // Redirect to dashboard if not authorized
    return <Navigate to="/dashboard" replace />;
  }
  
  return children;
};

const App = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const loginFlag = localStorage.getItem('isLoggedIn') === 'true';
    if (token && loginFlag) {
      setIsLoggedIn(true);
    }
  }, []);

  const toggleSidebar = () => {
    setIsSidebarOpen(prev => !prev);
  };

  const handleLogin = (userData) => {
    localStorage.setItem('isLoggedIn', 'true');
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('isLoggedIn');
    setIsLoggedIn(false);
  };

  return (
    <Router>
      {isLoggedIn ? (
        <div className="h-screen flex flex-col overflow-hidden">
          <Header toggleSidebar={toggleSidebar} isSidebarOpen={isSidebarOpen} onLogout={handleLogout} />

          <div className="flex flex-1 overflow-hidden">
            {isSidebarOpen && <Sidebar />}
            
            {/* Scrollable Main Content */}
            <main
              className={`flex-1 overflow-y-auto pt-4 pb-24 px-4 transition-all duration-300 ${
                isSidebarOpen ? 'ml-72' : 'ml-0'
              }`}
            >
              <Routes>
                <Route path="/" element={<Dashboard isSidebarOpen={isSidebarOpen} />} />
                <Route path="/dashboard" element={<Dashboard isSidebarOpen={isSidebarOpen} />} />
                <Route path="/incidents" element={<Users isSidebarOpen={isSidebarOpen} />} />
                <Route path="/property" element={<PropertyTable isSidebarOpen={isSidebarOpen} />} />
                <Route path="/user" element={<NewUserTable isSidebarOpen={isSidebarOpen} />} />
                <Route path="/emailalert" element={<EmailAlert isSidebarOpen={isSidebarOpen} />} />
                <Route 
                  path="/reports" 
                  element={
                    <ProtectedRoute allowedRoles={['admin','manager']}>
                      <Reports isSidebarOpen={isSidebarOpen} />
                    </ProtectedRoute>
                  } 
                />
                <Route path="/excel" element={<WapiDataTable isSidebarOpen={isSidebarOpen} />} />
                <Route path="/tenants" element={<FrequentTenants isSidebarOpen={isSidebarOpen} />} />
                <Route path="*" element={<Dashboard isSidebarOpen={isSidebarOpen} />} />
              </Routes>
            </main>
          </div>

          <Footer />
        </div>
      ) : (
        <Routes>
          <Route path="/" element={<LoginPage onLogin={handleLogin} />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="*" element={<LoginPage onLogin={handleLogin} />} />
        </Routes>
      )}
    </Router>
  );
};

export default App;