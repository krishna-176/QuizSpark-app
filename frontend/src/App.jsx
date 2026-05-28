import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { RoleProvider, useRole } from './context/RoleContext';
import Navbar from './components/Navbar/Navbar';
import HomePage from './pages/HomePage/HomePage';
import PlayQuiz from './pages/PlayQuiz/PlayQuiz';
import CreateQuiz from './pages/CreateQuiz/CreateQuiz';
import AdminPage from './pages/AdminPage/AdminPage';
import RoleSelect from './pages/RoleSelect/RoleSelect';
import StudentDashboard from './pages/StudentDashboard/StudentDashboard';
import './App.css';

/* Route guard: requires a role to be selected */
function RequireRole({ children }) {
  const { role } = useRole();
  if (!role) return <Navigate to="/select-role" replace />;
  return children;
}

/* Route guard: admin-only pages */
function AdminOnly({ children }) {
  const { role } = useRole();
  if (!role) return <Navigate to="/select-role" replace />;
  if (role !== 'admin') return <Navigate to="/student" replace />;
  return children;
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public: role selection */}
      <Route path="/select-role" element={<RoleSelect />} />

      {/* Shared: both roles can access */}
      <Route path="/" element={<RequireRole><HomePage /></RequireRole>} />
      <Route path="/play" element={<RequireRole><PlayQuiz /></RequireRole>} />

      {/* Student-only */}
      <Route path="/student" element={<RequireRole><StudentDashboard /></RequireRole>} />

      {/* Admin-only */}
      <Route path="/create" element={<AdminOnly><CreateQuiz /></AdminOnly>} />
      <Route path="/admin" element={<AdminOnly><AdminPage /></AdminOnly>} />

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/select-role" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <RoleProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#1e293b',
              color: '#f1f5f9',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '12px',
              fontSize: '0.9rem',
            },
            success: {
              iconTheme: { primary: '#22c55e', secondary: '#f1f5f9' },
            },
            error: {
              iconTheme: { primary: '#ef4444', secondary: '#f1f5f9' },
            },
          }}
        />
        <Navbar />
        <main className="app-main">
          <AppRoutes />
        </main>
      </RoleProvider>
    </BrowserRouter>
  );
}
