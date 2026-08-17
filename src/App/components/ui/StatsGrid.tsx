import {
  AlertTriangle,
  ClipboardCheck,
  DollarSign,
  Layers3,
  Users,
} from 'lucide-react';

// Données des cartes KPI du tableau de bord principal
const stats = [
  {
    id: 'eleves-inscrits',
    title: 'Élèves',
    value: 700,
    description: 'Total élèves inscrits',
    icon: Users,
    bgColor: 'bg-blue-100',
    textColor: 'text-blue-600',
  },
  {
    id: 'enseignants-actifs',
    title: 'Enseignants actifs',
    value: 100,
    description: 'Enseignants en poste',
    icon: Users,
    bgColor: 'bg-violet-100',
    textColor: 'text-violet-600',
  },
  {
    id: 'classes-total',
    title: 'Classes',
    value: 45,
    description: 'Classes disponibles',
    icon: Layers3,
    bgColor: 'bg-emerald-100',
    textColor: 'text-emerald-600',
  },
  {
    id: 'frais-total',
    title: 'Montant total des frais',
    value: '1 500 000 FCFA',
    description: 'Total des frais collectés',
    icon: DollarSign,
    bgColor: 'bg-amber-100',
    textColor: 'text-amber-600',
  },
  {
    id: 'cas-discipline',
    title: 'Cas disciplines',
    value: 8,
    description: 'Ce mois-ci',
    icon: AlertTriangle,
    bgColor: 'bg-rose-100',
    textColor: 'text-rose-600',
  },
  {
    id: 'candidats-examens',
    title: 'Candidats aux examens',
    value: 300,
    description: 'Candidats inscrits aux examens',
    icon: ClipboardCheck,
    bgColor: 'bg-cyan-100',
    textColor: 'text-cyan-600',
  },
  {
    id: 'eleves-etablissement',
    title: 'Total élèves dans l’établissement',
    value: 1500,
    description: 'Total des élèves',
    icon: Users,
    bgColor: 'bg-indigo-100',
    textColor: 'text-indigo-600',
  },
];

function StatsGrid() {
  return (
    <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4'>
      {/* Carte de statistiques KPI */}
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.id}
            className='bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 hover:shadow-xl hover:shadow-slate-200/20 dark:hover:shadow-slate-900/20 transition-all duration-300 group'
          >
            <div className='flex items-start justify-between gap-4'>
              <div className='flex-1'>
                <p className='text-3xl font-bold text-slate-800 dark:text-white mb-4'>
                  {item.value}
                </p>
                <p className='text-xl font-bold text-slate-600 dark:text-slate-300 mb-2'>
                  {item.title}
                </p>
                <span className='text-sm text-slate-500 dark:text-slate-400'>
                  {item.description}
                </span>
              </div>

              <div className={`p-2 rounded-xl ${item.bgColor} group-hover:scale-110 transition-all duration-200`}>
                <Icon className={`w-6 h-6 ${item.textColor}`} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default StatsGrid;