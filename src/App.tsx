import { useState } from 'react';
import { HomePage } from './components/pages/HomePage';
import { PlatformPage } from './components/pages/PlatformPage';
import { CommunityPage } from './components/pages/CommunityPage';
import { RewardsPage } from './components/pages/RewardsPage';
import { AccountPage } from './components/pages/AccountPage';
import { CTLCPage } from './components/pages/CTLCPage';
import { ClientTaskSubmission } from './components/pages/ClientTaskSubmission';
import { CreatorInterest } from './components/pages/CreatorInterest';
import { CreatorSelection } from './components/pages/CreatorSelection';
import { MeetingScheduler } from './components/pages/MeetingScheduler';
import { ProjectDashboard } from './components/pages/ProjectDashboard';
import { DMSPage } from './components/pages/DMSPage';
import { SignUpFlow } from './components/pages/SignUpFlow';
import { LoginPage } from './components/pages/LoginPage';
import { SignupPage } from './components/pages/SignupPage';
import { Navigation } from './components/Navigation';
import { FloatingHelp } from './components/FloatingHelp';
import { MobileNav } from './components/MobileNav';
import { MobileHeader } from './components/MobileHeader';
import { NewsTickerBar } from './components/NewsTickerBar';

export type PageType = 
  | 'home'
  | 'platform'
  | 'community'
  | 'rewards'
  | 'account'
  | 'cltc'
  | 'submit-task'
  | 'creator-interest'
  | 'creator-selection'
  | 'meeting-scheduler'
  | 'project-dashboard'
  | 'dms'
  | 'signup'
  | 'login'
  | 'new-signup';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [isVerified, setIsVerified] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const navigate = (page: PageType) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const handleVerificationComplete = () => {
    setIsVerified(true);
    setIsLoggedIn(true);
    navigate('home');
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    // For demo purposes, also set verified. In production, this would be checked.
    setIsVerified(true);
  };

  const handleSignOut = () => {
    setIsLoggedIn(false);
    setIsVerified(false);
    navigate('home');
  };
  
  return (
    <div className="min-h-screen bg-[#0A0A0F] overflow-x-hidden w-full">
      {currentPage !== 'signup' && currentPage !== 'login' && currentPage !== 'new-signup' && (
        <>
          <Navigation currentPage={currentPage} onNavigate={navigate} isVerified={isVerified} isLoggedIn={isLoggedIn} onSignOut={handleSignOut} />
          <MobileHeader onNavigate={navigate} isLoggedIn={isLoggedIn} />
          <NewsTickerBar onNavigate={navigate} />
          <FloatingHelp />
        </>
      )}
      
      <main className="pb-20 md:pb-0 w-full overflow-x-hidden">
        {currentPage === 'home' && <HomePage onNavigate={navigate} isVerified={isVerified} />}
        {currentPage === 'platform' && <PlatformPage onNavigate={navigate} />}
        {currentPage === 'community' && <CommunityPage onNavigate={navigate} isVerified={isVerified} />}
        {currentPage === 'rewards' && <RewardsPage onNavigate={navigate} />}
        {currentPage === 'account' && <AccountPage onNavigate={navigate} isVerified={isVerified} isLoggedIn={isLoggedIn} onSignOut={handleSignOut} />}
        {currentPage === 'cltc' && <CTLCPage onNavigate={navigate} />}
        {currentPage === 'submit-task' && <ClientTaskSubmission onNavigate={navigate} isVerified={isVerified} />}
        {currentPage === 'creator-interest' && <CreatorInterest onNavigate={navigate} isVerified={isVerified} />}
        {currentPage === 'creator-selection' && <CreatorSelection onNavigate={navigate} />}
        {currentPage === 'meeting-scheduler' && <MeetingScheduler onNavigate={navigate} />}
        {currentPage === 'project-dashboard' && <ProjectDashboard onNavigate={navigate} isVerified={isVerified} />}
        {currentPage === 'dms' && <DMSPage onNavigate={navigate} isVerified={isVerified} />}
        {currentPage === 'signup' && <SignUpFlow onComplete={handleVerificationComplete} />}
        {currentPage === 'login' && <LoginPage onNavigate={navigate} onLogin={handleLogin} />}
        {currentPage === 'new-signup' && <SignupPage onNavigate={navigate} onComplete={handleVerificationComplete} />}
      </main>

      {currentPage !== 'signup' && currentPage !== 'login' && currentPage !== 'new-signup' && (
        <MobileNav currentPage={currentPage} onNavigate={navigate} />
      )}
    </div>
  );
}