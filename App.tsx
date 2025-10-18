import React, { useState } from 'react';
import { LandingPage } from './pages/LandingPage';
import { ChatbotPage } from './pages/ChatbotPage';

type Page = 'landing' | 'chatbot';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('landing');

  const navigateToChat = () => setCurrentPage('chatbot');
  const navigateToHome = () => setCurrentPage('landing');

  return (
    <div>
      {currentPage === 'landing' && <LandingPage onNavigateToChat={navigateToChat} />}
      {currentPage === 'chatbot' && <ChatbotPage onNavigateToHome={navigateToHome} />}
    </div>
  );
};

export default App;
