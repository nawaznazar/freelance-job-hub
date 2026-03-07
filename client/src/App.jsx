import { Routes, Route, Navigate } from "react-router-dom";

import Landing from "./pages/public/Landing";
import Login from "./pages/public/Login";
import Register from "./pages/public/Register";
import ResetPassword from "./pages/public/ResetPassword";

import SharedMessages from "./shared/Messages";
import Notifications from "./shared/Notifications";
import NotFound from "./shared/NotFound";

import ClientDashboard from "./pages/client/Dashboard";
import ClientJobs from "./pages/client/Jobs";
import ClientPostJob from "./pages/client/PostJob";
import ClientJobDetail from "./pages/client/JobDetail";
import ClientHireEscrow from "./pages/client/HireEscrow";
import ClientMilestones from "./pages/client/Milestones";
import ClientPayments from "./pages/client/Payments";
import ClientReviews from "./pages/client/Reviews";
import ClientSettings from "./pages/client/Settings";

import FreelancerDashboard from "./pages/freelancer/Dashboard";
import BrowseJobs from "./pages/freelancer/BrowseJobs";
import FreelancerJobDetail from "./pages/freelancer/JobDetail";
import FreelancerProposalTerms from "./pages/freelancer/ProposalTerms";
import FreelancerContracts from "./pages/freelancer/Contracts";
import FreelancerMilestones from "./pages/freelancer/Milestones";
import FreelancerPayouts from "./pages/freelancer/Payouts";
import FreelancerProfile from "./pages/freelancer/Profile";
import FreelancerReviews from "./pages/freelancer/Reviews";
import FreelancerSettings from "./pages/freelancer/Settings";

import AdminDashboard from "./pages/admin/Dashboard";
import AdminVerify from "./pages/admin/VerifyUsers";
import AdminDisputes from "./pages/admin/Disputes";
import AdminDisputeDetail from "./pages/admin/DisputeDetail";
import AdminReports from "./pages/admin/Reports";
import AdminJobs from "./pages/admin/Jobs";
import AdminJobDetail from "./pages/admin/JobDetail";
import AdminSettings from "./pages/admin/Settings";

import RequireRole from "./shared/RequireRole";
import AppShell from "./components/AppShell";
import { useAuth } from "./shared/auth";

function HomeRedirect() {
  const { user } = useAuth();

  if (!user) return <Landing />;
  if (user.role === "client") return <Navigate to="/client/dashboard" replace />;
  if (user.role === "freelancer") return <Navigate to="/freelancer/dashboard" replace />;
  if (user.role === "admin") return <Navigate to="/admin/dashboard" replace />;

  return <Landing />;
}

export default function App() {
  const { user } = useAuth();

  if (user) {
    return (
      <AppShell>
        <Routes>
          <Route path="/" element={<HomeRedirect />} />
          <Route path="/shared/messages" element={<SharedMessages />} />
          <Route path="/shared/notifications" element={<Notifications />} />

          <Route path="/client/dashboard" element={<RequireRole role="client"><ClientDashboard /></RequireRole>} />
          <Route path="/client/jobs" element={<RequireRole role="client"><ClientJobs /></RequireRole>} />
          <Route path="/client/post-job" element={<RequireRole role="client"><ClientPostJob /></RequireRole>} />
          <Route path="/client/jobs/:id" element={<RequireRole role="client"><ClientJobDetail /></RequireRole>} />
          <Route path="/client/hire-escrow" element={<RequireRole role="client"><ClientHireEscrow /></RequireRole>} />
          <Route path="/client/milestones" element={<RequireRole role="client"><ClientMilestones /></RequireRole>} />
          <Route path="/client/payments" element={<RequireRole role="client"><ClientPayments /></RequireRole>} />
          <Route path="/client/reviews" element={<RequireRole role="client"><ClientReviews /></RequireRole>} />
          <Route path="/client/settings" element={<RequireRole role="client"><ClientSettings /></RequireRole>} />

          <Route path="/freelancer/dashboard" element={<RequireRole role="freelancer"><FreelancerDashboard /></RequireRole>} />
          <Route path="/freelancer/browse" element={<RequireRole role="freelancer"><BrowseJobs /></RequireRole>} />
          <Route path="/freelancer/jobs/:id" element={<RequireRole role="freelancer"><FreelancerJobDetail /></RequireRole>} />
          <Route path="/freelancer/proposals" element={<RequireRole role="freelancer"><FreelancerProposalTerms /></RequireRole>} />
          <Route path="/freelancer/contracts" element={<RequireRole role="freelancer"><FreelancerContracts /></RequireRole>} />
          <Route path="/freelancer/milestones" element={<RequireRole role="freelancer"><FreelancerMilestones /></RequireRole>} />
          <Route path="/freelancer/payouts" element={<RequireRole role="freelancer"><FreelancerPayouts /></RequireRole>} />
          <Route path="/freelancer/profile" element={<RequireRole role="freelancer"><FreelancerProfile /></RequireRole>} />
          <Route path="/freelancer/reviews" element={<RequireRole role="freelancer"><FreelancerReviews /></RequireRole>} />
          <Route path="/freelancer/settings" element={<RequireRole role="freelancer"><FreelancerSettings /></RequireRole>} />

          <Route path="/admin/dashboard" element={<RequireRole role="admin"><AdminDashboard /></RequireRole>} />
          <Route path="/admin/verify-users" element={<RequireRole role="admin"><AdminVerify /></RequireRole>} />
          <Route path="/admin/disputes" element={<RequireRole role="admin"><AdminDisputes /></RequireRole>} />
          <Route path="/admin/disputes/:id" element={<RequireRole role="admin"><AdminDisputeDetail /></RequireRole>} />
          <Route path="/admin/reports" element={<RequireRole role="admin"><AdminReports /></RequireRole>} />
          <Route path="/admin/jobs" element={<RequireRole role="admin"><AdminJobs /></RequireRole>} />
          <Route path="/admin/jobs/:id" element={<RequireRole role="admin"><AdminJobDetail /></RequireRole>} />
          <Route path="/admin/settings" element={<RequireRole role="admin"><AdminSettings /></RequireRole>} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </AppShell>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
