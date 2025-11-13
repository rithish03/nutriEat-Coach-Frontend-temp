import React, {useEffect, useState} from 'react';
import './App.css';
import ChatComponent from './components/ChatComponent';
import RecipeComponent from './components/RecipeComponent';
import AOS from 'aos';
import 'aos/dist/aos.css';
import AuthPage from './components/AuthPage';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));
  const [activeTab, setActiveTab] = useState('chat');

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: false,
    });
  }, []);

  useEffect(() => {
    AOS.refresh();
  }, [activeTab]);

  if(!isLoggedIn) {
    return <AuthPage onLoginSuccess={() => setIsLoggedIn(true)} />;
  }

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  }

  return (
    <div className="App">
      <div className="tabs">
        <button className={activeTab === 'chat' ? 'active' : ''} onClick={() => handleTabChange('chat')}>💬 Chat with AI</button>
        <button className={activeTab === 'recipe-creator' ? 'active' : ''} onClick={() => handleTabChange('recipe-creator')}>🧑‍🍳 Get My Recipe</button>
      </div>
      <div data-aos="zoom-in" key={activeTab}>
        {activeTab === 'recipe-creator' && <RecipeComponent/>}
        {activeTab === 'chat' && <ChatComponent/>}
      </div>
    </div>
    
  );
}

export default App;
