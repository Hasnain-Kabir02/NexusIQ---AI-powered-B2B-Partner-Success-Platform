import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, Target, Briefcase, Users, Calendar, 
  Settings as SettingsIcon, Search, Bell, ChevronLeft, 
  ChevronRight, Menu, Hexagon, Sparkles 
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { motion, AnimatePresence } from 'framer-motion';

import Dashboard from './pages/Dashboard';
import Leads from './pages/Leads';
import Deals from './pages/Deals';
import Partners from './pages/Partners';
import Meetings from './pages/Meetings';
import Settings from './pages/Settings';
import Login from './pages/Login';
import EmptyState from './components/EmptyState';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

function Sidebar({ isOpen, toggleSidebar, isMobile }) {
  const location = useLocation();
  
  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Leads', path: '/leads', icon: Target },
    { name: 'Deals', path: '/deals', icon: Briefcase },
    { name: 'Partners', path: '/partners', icon: Users },
    { name: 'Meetings', path: '/meetings', icon: Calendar },
    { name: 'Settings', path: '/settings', icon: SettingsIcon },
  ];

  return (
    <aside 
      className={cn(
        "fixed inset-y-0 left-0 z-50 flex flex-col bg-background border-r border-border transition-all duration-300",
        isOpen ? "w-64" : "w-20",
        isMobile && !isOpen && "-translate-x-full"
      )}
    >
      <div className="flex items-center justify-between h-16 px-4 border-b border-border">
        <div className="flex items-center overflow-hidden">
          <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-primary/10">
            <Hexagon className="w-5 h-5 text-primary flex-shrink-0" />
          </div>
          {isOpen && (
            <span className="ml-3 font-extrabold text-xl tracking-tight text-text whitespace-nowrap">
              Nexus<span className="text-primary">IQ</span>
            </span>
          )}
        </div>
        {!isMobile && (
          <button 
            onClick={toggleSidebar}
            className="p-1 rounded-md text-textMuted hover:bg-surfaceHover hover:text-text transition-colors"
          >
            {isOpen ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
          </button>
        )}
      </div>

      <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={cn(
                "flex items-center py-2.5 pr-3 rounded-lg transition-colors group",
                isActive 
                  ? "bg-primaryMuted text-primary border-l-2 border-primary pl-[10px]" 
                  : "text-textMuted hover:bg-surfaceHover hover:text-text border-l-2 border-transparent pl-[10px]"
              )}
              title={!isOpen ? item.name : undefined}
            >
              <item.icon className={cn("w-[18px] h-[18px] flex-shrink-0", isActive ? "text-primary" : "text-textMuted group-hover:text-text")} />
              {isOpen && (
                <span className="ml-3 font-medium whitespace-nowrap">
                  {item.name}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border">
        <div className={cn("flex items-center", isOpen ? "bg-surfaceBright rounded-xl p-3" : "justify-center")}>
          <div className="w-8 h-8 rounded-lg bg-primary/15 text-primary text-xs font-bold border border-primary/20 flex items-center justify-center flex-shrink-0">
            JS
          </div>
          {isOpen && (
            <div className="ml-3 overflow-hidden">
              <p className="text-sm font-medium text-text truncate">John Smith</p>
              <p className="text-xs text-textMuted truncate">john@nexusiq.com</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

function Topbar({ toggleSidebar }) {
  return (
    <header className="h-16 bg-background border-b border-border flex items-center justify-between px-4 sticky top-0 z-40">
      <div className="flex items-center flex-1">
        <button 
          onClick={toggleSidebar}
          className="mr-4 p-2 rounded-md text-textMuted hover:bg-surfaceHover hover:text-text lg:hidden"
        >
          <Menu className="w-5 h-5" />
        </button>
        
        <div className="relative w-full max-w-md hidden sm:block">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-textMuted" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-1.5 border border-border rounded-lg bg-surface text-text placeholder-textFaint focus:outline-none focus:ring-1 focus:ring-primary/20 focus:border-primary sm:text-sm transition-colors"
            placeholder="Search anything..."
          />
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <button className="p-2 rounded-lg text-textMuted hover:bg-surfaceHover hover:text-text transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 block h-1.5 w-1.5 rounded-full bg-primary ring-1 ring-background"></span>
        </button>
        
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent border border-border"></div>
        </div>
      </div>
    </header>
  );
}

function BuiltWithAIBadge() {
  return (
    <div className="fixed bottom-4 right-4 z-50 group">
      <div className="absolute bottom-full right-0 mb-3 w-64 p-3 bg-surface border border-border rounded-lg shadow-2xl text-xs text-textMuted opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none transform translate-y-2 group-hover:translate-y-0">
        <strong className="text-white block mb-1">AI Features Integrated</strong>
        This prototype features an AI Meeting Summary generator and an AI Lead Qualification scoring system powered by Anthropic's Claude 3.5 Sonnet.
      </div>
      <div className="bg-surface/80 backdrop-blur-md border border-border hover:border-accent/50 rounded-full px-4 py-2 flex items-center gap-2 shadow-lg transition-colors cursor-help">
        <Sparkles className="w-4 h-4 text-accent" />
        <span className="text-xs font-semibold text-text tracking-wide">Built with AI</span>
      </div>
    </div>
  );
}

function PageWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="h-full"
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setIsMobile(true);
        setSidebarOpen(false);
      } else {
        setIsMobile(false);
        setSidebarOpen(true);
      }
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  if (!isAuthenticated) {
    return <Login onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="min-h-screen bg-background flex text-text">
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} isMobile={isMobile} />
      
      {isMobile && sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div 
        className={cn(
          "flex-1 flex flex-col min-w-0 transition-all duration-300",
          !isMobile && (sidebarOpen ? "ml-64" : "ml-20")
        )}
      >
        <Topbar toggleSidebar={toggleSidebar} />
        
        <main className="flex-1 overflow-auto relative overflow-x-hidden">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<PageWrapper><Dashboard /></PageWrapper>} />
              <Route path="/leads" element={<PageWrapper><Leads /></PageWrapper>} />
              <Route path="/deals" element={<PageWrapper><Deals /></PageWrapper>} />
              <Route path="/partners" element={<PageWrapper><Partners /></PageWrapper>} />
              <Route path="/meetings" element={<PageWrapper><Meetings /></PageWrapper>} />
              <Route path="/settings" element={<PageWrapper><Settings /></PageWrapper>} />
            </Routes>
          </AnimatePresence>
        </main>
      </div>

      <BuiltWithAIBadge />
    </div>
  );
}
