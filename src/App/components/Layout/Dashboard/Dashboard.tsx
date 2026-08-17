import StatsGrid from '../../ui/StatsGrid';
import ChartSection from './ChartSection';
import Bienvenue from './Bienvenue';

function Dashboard() {
  return (
    <div className='space-y-6'>
      {/*section Bienvenue */}
      <Bienvenue />

      {/* Section des statistiques */}
      <StatsGrid />

      {/* Section des graphiques */}
      <ChartSection />
    </div>
  );
}

export default Dashboard;