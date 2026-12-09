import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";

import Dashboard from "./components/pages/Dashboard";
import Login from "./components/pages/Login";
import Mentorship from "./components/pages/Mentorship";
import Resource from "./components/pages/Resource";
import User from "./components/pages/User";
import Upload from "./components/pages/upload";
import Events from "./components/pages/Events";
import Feedback from "./components/pages/Feedback";
import Analytics from "./components/pages/Analytics";
import AuditLogs from "./components/pages/AuditLogs";
import Forums from "./components/pages/Forums";

const ProtectedRoute = ({ children }) => {
  const { token } = useAuth();
  if (!token) return <Navigate to="/" replace />;
  return children;
};

// Already signed in? Skip the login form.
const LoginRoute = () => {
  const { token } = useAuth();
  if (token) return <Navigate to="/admin" replace />;
  return <Login />;
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LoginRoute />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          >
            <Route path="user" element={<User />} />
            <Route path="mentorship" element={<Mentorship />} />
            <Route path="resources" element={<Resource />} />
            <Route path="resources/upload" element={<Upload />} />
            <Route path="events" element={<Events />} />
            <Route path="feedback" element={<Feedback />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="audit-logs" element={<AuditLogs />} />
            <Route path="forums" element={<Forums />} />
            {/* Unknown admin page: back to the overview */}
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Route>
          {/* Unknown path: login (which forwards to /admin when signed in) */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
