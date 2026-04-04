import { useState } from 'react';
import { BottomNav } from './components/Navigation/BottomNav';
import { HomeScreen } from './pages/HomeScreen';
import { FieldsScreen } from './pages/FieldsScreen';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="app-container" style={{ height: '100dvh', overflow: 'hidden' }}>
      {/* Dynamic Main Content based on active navigation tab */}
      <main style={{ flexGrow: 1, overflowY: 'auto' }}>
        {activeTab === 'home' && <HomeScreen />}
        {activeTab === 'fields' && <FieldsScreen />}
        {activeTab === 'tasks' && <div style={{ padding: '2rem', textAlign: 'center' }}>Tasks Screen (WIP)</div>}
        {activeTab === 'profile' && <div style={{ padding: '2rem', textAlign: 'center' }}>Profile Screen (WIP)</div>}
        {activeTab === 'action' && <div style={{ padding: '2rem', textAlign: 'center' }}>Action Modal (WIP)</div>}
      </main>

      {/* Global Bottom Navigation */}
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}

export default App;
