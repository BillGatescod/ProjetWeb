import React from 'react'
import { PieChart,Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const data=[
{name: '6ème', value:209, color:'#3b82f6'},
{name: '5ème', value:150, color:'8b5cf6'},
{name: '4ème', value:115, color:'#10b981'},
{name: '3ème', value:190, color:'#f59e0b'},
{name: '2nd', value:225, color:'#ef4444'},
{name: '1ère', value:392, color:'#cdcdcd'},
{name: 'Tle', value:219, color:'#f8fcfa'},
  ];
function RepartitionClasses() {
  
  return (
    <div className='bg-white dark:bg-slate-900  backdrop-blur-xl rounded-2xl p-6 border 
    border-slate-200/50 dark:border-slate-700/50'>
        <div className='mb-6'>
            <h3 className='text-lg- font-bold text-slate-800 dark:text-white'>Répartition d'élèves par classes</h3>
            <p className='text-sm text-slate-500 dark:text-slate-400'>
              yg</p>
        </div>
        <div className='h-48'>
        <ResponsiveContainer width='100%' height='100%'>
              <PieChart>
                <Pie
                data={data}
                cx='50%'
                cy='50%'
                innerRadius={40}
                outerRadius={80}
                paddingAngle={5}
                dataKey={'value'}
                >
                {data.map((entry, index) =>( 
                  <Cell key={`Cell-${index}`}fill={entry.color}/>
                ))}
                </Pie>

                <Tooltip
                contentStyle={{
                  background:'rgba(255,255,255,0.95)',
                  border:'none',
                  borderRadius:'12px',
                  boxShadow: '0 10px 40x rgba(0,0,0,0.1)',
                }}
                />
              </PieChart>
        </ResponsiveContainer>

        
        </div>
    </div>
  );
}

export default RepartitionClasses