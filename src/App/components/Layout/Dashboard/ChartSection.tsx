import RepartitionClasses from './RepartitionClasses';
import RepartionChart from './RepartitionChart';

function ChartSection() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className='xl:col-span-2'>
<RepartionChart />
        </div>

        <div className='space-y-6'>
            <RepartitionClasses/>
        </div>
        

        </div>
  )
}

export default ChartSection