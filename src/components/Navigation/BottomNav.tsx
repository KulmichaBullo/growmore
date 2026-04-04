import { Home, ClipboardList, Map, User, Sparkles } from 'lucide-react';
import './BottomNav.css';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <div className="bottom-nav-container">
      <div className="bottom-nav">
        <button 
          className={`nav-item ${activeTab === 'home' ? 'active' : ''}`}
          onClick={() => onTabChange('home')}
        >
          <Home size={24} />
          <span>Home</span>
        </button>
        
        <button 
          className={`nav-item ${activeTab === 'tasks' ? 'active' : ''}`}
          onClick={() => onTabChange('tasks')}
        >
          <ClipboardList size={24} />
          <span>Tasks</span>
        </button>

        <div className="nav-fab-container">
          <button 
            className="nav-fab"
            onClick={() => onTabChange('action')}
          >
            <Sparkles size={28} />
          </button>
        </div>

        <button 
          className={`nav-item ${activeTab === 'fields' ? 'active' : ''}`}
          onClick={() => onTabChange('fields')}
        >
          <Map size={24} />
          <span>Fields</span>
        </button>

        <button 
          className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
          onClick={() => onTabChange('profile')}
        >
          <User size={24} />
          <span>Profile</span>
        </button>
      </div>
    </div>
  );
}
