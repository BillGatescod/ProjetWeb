import { BookOpenCheck, Calendar, ChartColumnIncreasing, ChevronDown, FileText, LayoutDashboard, LogOut, Megaphone, MessageSquare, Settings, Users, Zap } from 'lucide-react';
import { useState } from 'react';

type SidebarProps = {
  collapsed: boolean;
  onToggle: () => void;
  currentPage: string;
  onPageChange: (page: string) => void;
};

const menuItems = [
  {
    id: 'dashboard',
    icon: LayoutDashboard,
    label: 'Dashboard',
    active: true,
    badge: 'new',
  },
  { id: 'examens', icon: LayoutDashboard, label: 'Examens' },
  { id: 'eleves', icon: LayoutDashboard, label: 'Élèves' },
  { id: 'enseignants', icon: LayoutDashboard, label: 'Enseignants' },
  {
    id: 'validations',
    icon: BookOpenCheck,
    label: 'Validations',
    submenu: [
      { id: 'administratifs', label: 'Administratifs' },
      { id: 'pedagogiques', label: 'Pédagogiques' },
    ],
  },
  { id: 'calendrier', icon: Calendar, label: 'Calendrier annuel' },
  { id: 'stats', icon: ChartColumnIncreasing, label: 'Statistiques' },
  { id: 'rapports', icon: FileText, label: 'Rapports' },
  { id: 'import-export', icon: LayoutDashboard, label: 'Import/Export' },
  { id: 'messages', icon: MessageSquare, label: 'Messagerie' },
  { id: 'annonces', icon: Megaphone, label: 'Annonces' },
  { id: 'settings', icon: Settings, label: 'Paramètres' },
  { id: 'users', icon: Users, label: 'Utilisateurs' },
  { id: 'deconnection', icon: LogOut, label: 'Se déconnecter' },
];

function Sidebar({ collapsed, onToggle, currentPage, onPageChange }: SidebarProps) {
  // Sous-menu dépliable pour les validations
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set(['validations']));

  const toggleExpanded = (itemId: string) => {
    const newExpanded = new Set(expandedItems);

    if (newExpanded.has(itemId)) {
      newExpanded.delete(itemId);
    } else {
      newExpanded.add(itemId);
    }

    setExpandedItems(newExpanded);
  };

  return (
    <div className={`${collapsed ? 'w-20' : 'w-64'} transition-all duration-300 ease-in-out bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-r border-slate-200/50 dark:border-slate-700/50 flex flex-col relative z-10`}>
      {/* Logo et identifiant de l'établissement */}
      <div className='p-6 border-b border-slate-200/50 dark:border-slate-700/50'>
        <div className='flex items-center justify-between gap-3'>
          <div className='flex items-center space-x-3'>
            <div className='w-10 h-10 bg-linear-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg'>
              <Zap className='w-6 h-6 text-white' />
            </div>

            {!collapsed && (
              <div>
                <h1 className='text-xl font-bold text-slate-800 dark:text-white'>EDUGEST</h1>
                <p className='text-xs text-slate-500 dark:text-slate-400'>Nom établissement</p>
              </div>
            )}
          </div>

          {!collapsed && (
            <button
              type='button'
              onClick={onToggle}
              className='p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors'
              aria-label='Réduire la sidebar'
            >
              <ChevronDown className='w-5 h-5 rotate-90' />
            </button>
          )}
        </div>
      </div>

      {/* Navigation vers les différentes fonctionnalités */}
      <nav className='flex-1 p-4 space-y-2 overflow-auto'>
        {menuItems.map((item) => (
          <div key={item.id}>
            <button
              type='button'
              className={`w-full flex items-center justify-between p-3 rounded-sm transition-all duration-200 ${
                currentPage === item.id || item.active
                  ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50'
              }`}
              onClick={() => {
                if (item.submenu) {
                  toggleExpanded(item.id);
                  return;
                }

                onPageChange(item.id);
              }}
            >
              <div className='flex items-center space-x-3'>
                <item.icon className='w-5 h-5' />

                {!collapsed && <span className='font-medium'>{item.label}</span>}

                {!collapsed && item.badge && (
                  <span className='px-2 py-1 text-xs bg-red-500 text-white rounded-full'>{item.badge}</span>
                )}
              </div>

              {!collapsed && item.submenu && <ChevronDown className='w-4 h-4 transition-transform' />}
            </button>

            {/* Sous-menus */}
            {!collapsed && item.submenu && expandedItems.has(item.id) && (
              <div className='ml-8 mt-2 space-y-1'>
                {item.submenu.map((subitem) => (
                  <button
                    key={subitem.id}
                    type='button'
                    onClick={() => onPageChange(subitem.id)}
                    className='w-full text-left p-2 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded-lg transition-all'
                  >
                    {subitem.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* Déconnexion du compte */}
      {!collapsed && (
        <div className='p-4 border-t border-slate-200/50 dark:border-slate-700/50'>
          <div className='flex items-center space-x-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50'>
            <img src='' alt='user' className='w-10 h-10 rounded-full ring-2 ring-blue-500' />
            <div className='flex-1 min-w-0'>
              <p className='text-sm font-bold text-slate-800 dark:text-white truncate'>Se déconnecter</p>
              <p className='text-xs text-slate-500 dark:text-slate-400 truncate'>Admin</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Sidebar;