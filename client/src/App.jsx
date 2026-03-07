import React, { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { ToastProvider } from "./components/ui/Toast.jsx";
import { getUser } from "./lib/api.js";
import { roleHome } from "./lib/roles.js";
import { RequireAuth, RequireRole } from "./components/auth/Guards.jsx";

// public
import Landing from "./pages/public/Landing.jsx";
import Login from "./pages/public/Login.jsx";
import Register from "./pages/public/Register.jsx";
import NotFound from "./pages/public/NotFound.jsx";

// shared
import SharedMessages from "./shared/Messages.jsx";
import SharedNotifications from "./shared/Notifications.jsx";
import SharedSettings from "./shared/Settings.jsx";

// client
import ClientDashboard from "./pages/client/Dashboard.jsx";
import ClientJobs from "./pages/client/Jobs.jsx";
import ClientPostJob from "./pages/client/PostJob.jsx";
import ClientJobDetail from "./pages/client/JobDetail.jsx";
import ClientProposals from "./pages/client/Proposals.jsx";
import ClientMilestones from "./pages/client/Milestones.jsx";
import ClientPayments from "./pages/client/Payments.jsx";
import ClientReviews from "./pages/client/Reviews.jsx";
import ClientSettings from "./pages/client/Settings.jsx";
import ClientMessages from "./pages/client/Messages.jsx";

// freelancer
import FreelancerDashboard from "./pages/freelancer/Dashboard.jsx";
import FreelancerBrowse from "./pages/freelancer/Browse.jsx";
import FreelancerJobDetailApply from "./pages/freelancer/JobDetailApply.jsx";
import FreelancerProposals from "./pages/freelancer/Proposals.jsx";
import FreelancerContracts from "./pages/freelancer/Contracts.jsx";
import FreelancerMilestones from "./pages/freelancer/Milestones.jsx";
import FreelancerPayouts from "./pages/freelancer/Payouts.jsx";
import FreelancerProfile from "./pages/freelancer/Profile.jsx";
import FreelancerSettings from "./pages/freelancer/Settings.jsx";
import FreelancerMessages from "./pages/freelancer/Messages.jsx";

// admin
import AdminDashboard from "./pages/admin/Dashboard.jsx";
import AdminVerify from "./pages/admin/Verify.jsx";
import AdminJobs from "./pages/admin/Jobs.jsx";
import AdminJobDetail from "./pages/admin/JobDetail.jsx";
import AdminDisputes from "./pages/admin/Disputes.jsx";
import AdminDisputeDetail from "./pages/admin/DisputeDetail.jsx";
import AdminReports from "./pages/admin/Reports.jsx";
import AdminSettings from "./pages/admin/Settings.jsx";

function RootRedirect() {
  const user = getUser();
  if (!user) return <Landing />;
  return <Navigate to={roleHome(user.role)} replace />;
}

export default function App() {
  useEffect(() => {
    const theme = localStorage.getItem("theme") || "light";
    if (theme === "dark") document.documentElement.classList.add("dark");
  }, []);

  return (
    <ToastProvider>
      <Routes>
        <Route path="/" element={<RootRedirect />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* shared */}
        <Route
          path="/shared/messages"
          element={
            <RequireAuth>
              <SharedMessages />
            </RequireAuth>
          }
        />
        <Route
          path="/shared/notifications"
          element={
            <RequireAuth>
              <SharedNotifications />
            </RequireAuth>
          }
        />
        <Route
          path="/shared/settings"
          element={
            <RequireAuth>
              <SharedSettings />
            </RequireAuth>
          }
        />

        {/* client */}
        <Route
          path="/client/dashboard"
          element={
            <RequireRole role="client">
              <ClientDashboard />
            </RequireRole>
          }
        />
        <Route
          path="/client/jobs"
          element={
            <RequireRole role="client">
              <ClientJobs />
            </RequireRole>
          }
        />
        <Route
          path="/client/jobs/:id"
          element={
            <RequireRole role="client">
              <ClientJobDetail />
            </RequireRole>
          }
        />
        <Route
          path="/client/post-job"
          element={
            <RequireRole role="client">
              <ClientPostJob />
            </RequireRole>
          }
        />
        <Route
          path="/client/proposals"
          element={
            <RequireRole role="client">
              <ClientProposals />
            </RequireRole>
          }
        />
        <Route
          path="/client/milestones"
          element={
            <RequireRole role="client">
              <ClientMilestones />
            </RequireRole>
          }
        />
        <Route
          path="/client/payments"
          element={
            <RequireRole role="client">
              <ClientPayments />
            </RequireRole>
          }
        />
        <Route
          path="/client/reviews"
          element={
            <RequireRole role="client">
              <ClientReviews />
            </RequireRole>
          }
        />
        <Route
          path="/client/settings"
          element={
            <RequireRole role="client">
              <ClientSettings />
            </RequireRole>
          }
        />
        <Route
          path="/client/messages"
          element={
            <RequireRole role="client">
              <ClientMessages />
            </RequireRole>
          }
        />

        {/* freelancer */}
        <Route
          path="/freelancer/dashboard"
          element={
            <RequireRole role="freelancer">
              <FreelancerDashboard />
            </RequireRole>
          }
        />
        <Route
          path="/freelancer/browse"
          element={
            <RequireRole role="freelancer">
              <FreelancerBrowse />
            </RequireRole>
          }
        />
        <Route
          path="/freelancer/browse/:id"
          element={
            <RequireRole role="freelancer">
              <FreelancerJobDetailApply />
            </RequireRole>
          }
        />
        <Route
          path="/freelancer/proposals"
          element={
            <RequireRole role="freelancer">
              <FreelancerProposals />
            </RequireRole>
          }
        />
        <Route
          path="/freelancer/contracts"
          element={
            <RequireRole role="freelancer">
              <FreelancerContracts />
            </RequireRole>
          }
        />
        <Route
          path="/freelancer/milestones"
          element={
            <RequireRole role="freelancer">
              <FreelancerMilestones />
            </RequireRole>
          }
        />
        <Route
          path="/freelancer/payouts"
          element={
            <RequireRole role="freelancer">
              <FreelancerPayouts />
            </RequireRole>
          }
        />
        <Route
          path="/freelancer/profile"
          element={
            <RequireRole role="freelancer">
              <FreelancerProfile />
            </RequireRole>
          }
        />
        <Route
          path="/freelancer/settings"
          element={
            <RequireRole role="freelancer">
              <FreelancerSettings />
            </RequireRole>
          }
        />
        <Route
          path="/freelancer/messages"
          element={
            <RequireRole role="freelancer">
              <FreelancerMessages />
            </RequireRole>
          }
        />

        {/* admin */}
        <Route
          path="/admin/dashboard"
          element={
            <RequireRole role="admin">
              <AdminDashboard />
            </RequireRole>
          }
        />
        <Route
          path="/admin/verify"
          element={
            <RequireRole role="admin">
              <AdminVerify />
            </RequireRole>
          }
        />
        <Route
          path="/admin/jobs"
          element={
            <RequireRole role="admin">
              <AdminJobs />
            </RequireRole>
          }
        />
        <Route
          path="/admin/jobs/:id"
          element={
            <RequireRole role="admin">
              <AdminJobDetail />
            </RequireRole>
          }
        />
        <Route
          path="/admin/disputes"
          element={
            <RequireRole role="admin">
              <AdminDisputes />
            </RequireRole>
          }
        />
        <Route
          path="/admin/disputes/:id"
          element={
            <RequireRole role="admin">
              <AdminDisputeDetail />
            </RequireRole>
          }
        />
        <Route
          path="/admin/reports"
          element={
            <RequireRole role="admin">
              <AdminReports />
            </RequireRole>
          }
        />
        <Route
          path="/admin/settings"
          element={
            <RequireRole role="admin">
              <AdminSettings />
            </RequireRole>
          }
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </ToastProvider>
  );
}