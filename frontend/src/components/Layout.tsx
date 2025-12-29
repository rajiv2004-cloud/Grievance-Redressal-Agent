import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Ticket, Upload, Settings, Bell, Search, User } from 'lucide-react';
import clsx from 'clsx';

const SidebarItem = ({ icon: Icon, label, to, active }: any) => (
  <Link
    to={to}
    className={clsx(
      "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
      active 
        ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25" 
        : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
    )}
  >
    <Icon size={20} className={clsx(active ? "text-primary-foreground" : "text-muted-foreground group-hover:text-foreground")} />
    <span className="font-medium">{label}</span>
  </Link>
);

const Layout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-background text-foreground bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-100/20 via-background to-background dark:from-indigo-900/20">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-screen w-64 border-r border-border/50 bg-background/60 backdrop-blur-xl p-6 flex flex-col z-50">
        <div className="flex items-center gap-3 px-2 mb-10">
          <div className="h-10 w-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
            <span className="text-primary-foreground font-bold text-xl">G</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight">Grievance AI</h1>
        </div>

        <nav className="space-y-2 flex-1">
          <SidebarItem icon={LayoutDashboard} label="Dashboard" to="/" active={location.pathname === '/'} />
          <SidebarItem icon={Ticket} label="Tickets" to="/tickets" active={location.pathname.startsWith('/tickets')} />
          <SidebarItem icon={Upload} label="Ingestion" to="/ingestion" active={location.pathname === '/ingestion'} />
        </nav>

        <div className="mt-auto space-y-2">
           <SidebarItem icon={Settings} label="Settings" to="/settings" active={location.pathname === '/settings'} />
        </div>
      </aside>

      {/* Main Content */}
      <main className="pl-64 min-h-screen flex flex-col">
        {/* Header */}
        <header className="h-16 px-8 flex items-center justify-between border-b border-border/50 bg-background/40 backdrop-blur-sm sticky top-0 z-40">
          <div className="flex items-center gap-4 bg-secondary/50 px-4 py-2 rounded-full w-96 border border-border/50 focus-within:ring-2 ring-primary/20 transition-all">
            <Search size={18} className="text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search tickets, citizens..." 
              className="bg-transparent border-none outline-none text-sm w-full placeholder:text-muted-foreground" 
            />
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 rounded-full hover:bg-secondary/80 transition-colors relative">
              <Bell size={20} className="text-muted-foreground" />
              <span className="absolute top-2 right-2 h-2 w-2 bg-red-500 rounded-full animate-pulse" />
            </button>
            <div className="h-9 w-9 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-medium shadow-md">
              <User size={18} />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
