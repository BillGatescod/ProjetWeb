import { BarChart, Tooltip, XAxis, YAxis, ResponsiveContainer, Bar, CartesianGrid } from 'recharts';

function RepartitionChart() {
  const data = [
    { pourcentage: 85, classe: '6ème' },
    { pourcentage: 19, classe: '5ème' },
    { pourcentage: 70, classe: '4ème' },
    { pourcentage: 48, classe: '3ème' },
    { pourcentage : 35, classe: '2nd' },
    { pourcentage: 75, classe: '1ère' },
    { pourcentage: 45, classe: 'Tle' },
  ];

  return (
    <div className='w-full rounded-2xl border border-slate-200/60 bg-white/80 p-6 shadow-sm backdrop-blur-xl dark:border-slate-700/50 dark:bg-slate-900/80'>
      <div className='mb-6 flex items-center justify-between'>
        <div>
          <h3 className='text-xl font-bold text-slate-800 dark:text-white'>Taux de réussite par classe</h3>
          <p className='text-sm text-slate-500 dark:text-slate-400'>Pourcentage</p>
        </div>

        <div className='flex items-center space-x-2'>
          <div className='h-3 w-3 rounded-full bg-blue-500' />
          <span className='text-sm text-slate-600 dark:text-slate-400'>Pourcentage</span>
        </div>
      </div>

      <div className='h-80 w-full'>
        <ResponsiveContainer width='100%' height='100%'>
          <BarChart
            data={data}
            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray='3 3' stroke='#e2e8f0' opacity={0.3} />
            <XAxis dataKey='classe' stroke='#94a3b8' fontSize={12} tickLine={false} axisLine={false} />
            <YAxis
              stroke='#94a3b8'
              fontSize={12}
              tickLine={false}
              axisLine={false}
              domain={[0, 100]}
              tickFormatter={(value) => `${value}%`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#ffffff',
                borderRadius: '0.5rem',
                border: '1px solid #e2e8f0',
                boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
              }}
              formatter={(value) => [`${value ?? 0}%`, 'Pourcentage']}
            />
            <Bar
              dataKey='pourcentage'
              fill='#2563EB'
              barSize={50}
              radius={[5, 5, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default RepartitionChart