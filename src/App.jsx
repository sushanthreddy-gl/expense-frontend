import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import Dashboard from "./pages/Dashboard/Dashboard";
import Groups from "./pages/Groups/Groups";
import GroupDetails from "./pages/Groups/GroupDetails";
import PersonalExpenses from "./pages/PersonalExpenses/PersonalExpenses";
import ProtectedRoute from "./components/ProtectedRoute";
import AuthRedirect from "./components/AuthReDirect";
import MainLayout from "./layouts/MainLayout";

import AnalyticsDashboard from "./pages/Analytics/AnalyticsDashboard";
import PersonalAnalytics from "./pages/Analytics/PersonalAnalytics";
import GroupAnalytics from "./pages/Analytics/GroupAnalytics";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Redirect root "/" to dashboard */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        {/* Public routes */}
        <Route path="/login" element={ <AuthRedirect> <Login /> </AuthRedirect> } />
        <Route path="/register" element={ <AuthRedirect> <Register /> </AuthRedirect> } />

        {/* Protected routes wrapped in MainLayout */}
        <Route path="/dashboard"  element={ <ProtectedRoute> <MainLayout> <Dashboard /> </MainLayout> </ProtectedRoute> } />
        <Route path="/groups"     element={ <ProtectedRoute> <MainLayout> <Groups /> </MainLayout> </ProtectedRoute> } />
        <Route path="/groups/:id" element={ <ProtectedRoute> <MainLayout> <GroupDetails /> </MainLayout> </ProtectedRoute> } />

        <Route path="/personal-expenses" element={ <ProtectedRoute> <MainLayout> <PersonalExpenses /> </MainLayout> </ProtectedRoute> } />

        {/* Analytics */}
        <Route path="/analytics"                element={ <ProtectedRoute> <MainLayout> <AnalyticsDashboard /> </MainLayout> </ProtectedRoute> } />
        <Route path="/analytics/group/:groupId" element={ <ProtectedRoute> <MainLayout> <GroupAnalytics /> </MainLayout> </ProtectedRoute> } />
        <Route path="/analytics/personal"       element={ <ProtectedRoute> <MainLayout> <PersonalAnalytics /> </MainLayout> </ProtectedRoute> } />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
