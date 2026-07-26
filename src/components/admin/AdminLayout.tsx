import { ReactNode } from 'react';
import { LogOut } from 'lucide-react';
import { Logo } from '../ui/Logo';

export function AdminLayout({ children }: { children: ReactNode }) {
  const handleLogout = () => {
    sessionStorage.removeItem('admin_auth');
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-[#f2f4f7] font-sans">
      <header className="bg-white border-b border-neutral-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="scale-75 origin-left">
            <Logo />
          </div>
          <h1 className="text-xl font-semibold text-neutral-900 border-l border-neutral-200 pl-4 py-1">TenanTowner Admin</h1>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-neutral-500 hover:text-neutral-900 transition-colors"
        >
          <LogOut size={18} />
          <span className="text-sm font-medium">Logout</span>
        </button>
      </header>
      <main className="p-6 max-w-7xl mx-auto">
        {children}
      </main>
    </div>
  );
}
