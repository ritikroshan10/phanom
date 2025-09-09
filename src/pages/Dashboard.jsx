import DashboardMain from '../components/DashboardMain';
import RecentApplicants from '../components/RecentApplicants';
import RecentProposals from '../components/RecentProposals';

function Dashboard() {
  return (
    <div className="dashboard">
      <DashboardMain />
      <RecentApplicants />
      <RecentProposals />
    </div>
  );
}

export default Dashboard;
