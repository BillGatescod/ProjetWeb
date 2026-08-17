import { Bell, ChevronDown, Filter, Menu, Plus, Search, Settings, Sun } from 'lucide-react';

type HeaderProps = {
  sidebarCollapsed: boolean;
  onToggleSidebar: () => void;
};

function Header({ sidebarCollapsed, onToggleSidebar }: HeaderProps) {
  return (
    <div className='bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-700/50 px-6 py-4'>
      <div className='flex items-center justify-between'>
        {/* section de gauche */}
        <div className='flex items-center space-x-4'>
          <button
            type='button'
            className='p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors'
            onClick={onToggleSidebar}
            aria-label={sidebarCollapsed ? 'Ouvrir la sidebar' : 'Fermer la sidebar'}
          >
            <Menu className='w-5 h-5' />
          </button>

          <div className='flex-1 max-w-md mx-8'>
            <div className='relative'>
              <Search className='w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400' />
              <input
                type='text'
                placeholder='Rechercher un élève, enseignant...'
                className='w-full pl-10 pr-25 py-2.5 bg-slate-100 dark:bg-slate-800 border border-slate-200
                 dark:border-slate-700 rounded-sm text-slate-800 dark:text-white placeholder-slate-500 
                 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all'
              />

              <button
                type='button'
                className='absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
                aria-label='Filtrer la recherche'
              >
                <Filter className='w-5 h-5' />
              </button>
            </div>
          </div>
        </div>

        {/* section du centre */}

        {/* section de droite */}
        <div className='flex items-center space-x-3'>
          {/* action rapide */}
          <button
            type='button'
            className='hidden lg:flex items-center space-x-2 py-2 px-4 bg-blue-500 text-white rounded-xl hover:shadow-lg transition-all'
          >
            <Plus className='w-4 h-4' />
            <span className='text-sm font-bold'>Nouveau</span>
          </button>

          {/* toggle */}
          <button
            type='button'
            className='p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors'
            aria-label='Changer le thème'
          >
            <Sun className='w-5 h-5' />
          </button>

          {/* notifications */}
          <button
            type='button'
            className='relative p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors'
            aria-label='Notifications'
          >
            <Bell className='w-5 h-5' />
            <span className='absolute -top-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center'>
              6
            </span>
          </button>

          {/* paramètres */}
          <button
            type='button'
            className='p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors'
            aria-label='Paramètres'
          >
            <Settings className='w-5 h-5' />
          </button>

          {/* profil utilisateur */}
          <div className='flex items-center space-x-3 pl-3 border-l border-slate-200 dark:border-slate-700'>
            <img src='' alt='user' className='w-8 h-8 rounded-full ring-2 ring-blue-500' />
            <div className='hidden md:block'>
              <p className='text-sm font-bold text-slate-700 dark:text-slate-300'>Nobou Wuilliam</p>
              <p className='text-xs text-slate-500 dark:text-slate-400'>Administrateur</p>
            </div>
            <ChevronDown className='w-4 h-4 text-slate-400' />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;