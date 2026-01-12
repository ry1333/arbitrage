import React from 'react';
import { BarChart, Bar, ResponsiveContainer, Tooltip, XAxis } from 'recharts';
import { Check } from 'lucide-react';

const data = [
  { name: 'Mon', value: 2000 },
  { name: 'Tue', value: 3500 },
  { name: 'Wed', value: 2800 },
  { name: 'Thu', value: 4500 },
  { name: 'Fri', value: 4100 },
  { name: 'Sat', value: 5800 },
  { name: 'Sun', value: 6500 },
  { name: 'Today', value: 7230 },
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-surface-dark border border-border-dark p-2 rounded shadow-lg">
        <p className="text-white font-bold text-xs">+${payload[0].value}</p>
      </div>
    );
  }
  return null;
};

const DashboardPreview: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          <div className="order-2 lg:order-1">
            {/* Dashboard Mockup */}
            <div className="bg-surface-dark border border-border-dark rounded-xl p-6 shadow-2xl relative">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold font-display text-white">Profit Over Time</h3>
                <div className="flex gap-2">
                  <span className="text-xs text-gray-400 px-2 py-1 rounded bg-[#111618] border border-border-dark cursor-pointer hover:border-gray-500 transition-colors">1W</span>
                  <span className="text-xs text-background-dark font-bold px-2 py-1 rounded bg-primary border border-primary cursor-pointer">1M</span>
                  <span className="text-xs text-gray-400 px-2 py-1 rounded bg-[#111618] border border-border-dark cursor-pointer hover:border-gray-500 transition-colors">3M</span>
                </div>
              </div>

              {/* Chart Area */}
              <div className="h-48 w-full relative border-b border-border-dark">
                 <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} barGap={4}>
                      <Tooltip content={<CustomTooltip />} cursor={{fill: 'rgba(255,255,255,0.05)'}} />
                      <Bar 
                        dataKey="value" 
                        fill="#0db9f2" 
                        radius={[2, 2, 0, 0]}
                        opacity={0.8}
                        activeBar={{ opacity: 1, fill: '#0db9f2' }}
                      />
                    </BarChart>
                 </ResponsiveContainer>
              </div>

              {/* Stats */}
              <div className="mt-4 grid grid-cols-3 gap-4">
                <div className="p-3 bg-[#111618] rounded border border-border-dark">
                  <div className="text-xs text-gray-500 mb-1">Total ROI</div>
                  <div className="text-lg font-bold text-green-400">+24.5%</div>
                </div>
                <div className="p-3 bg-[#111618] rounded border border-border-dark">
                  <div className="text-xs text-gray-500 mb-1">Arbs Found</div>
                  <div className="text-lg font-bold text-white">1,204</div>
                </div>
                <div className="p-3 bg-[#111618] rounded border border-border-dark">
                  <div className="text-xs text-gray-500 mb-1">Active</div>
                  <div className="text-lg font-bold text-primary">12</div>
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <h2 className="text-3xl font-bold font-display mb-4">Visualize your edge</h2>
            <p className="text-gray-400 mb-6 text-lg">
              LineLens isn't just a list of numbers. It's a complete dashboard for your prediction portfolio. Track performance, analyze historical trends, and visualize your growing bankroll.
            </p>
            <ul className="space-y-4">
              {[
                "Detailed P&L Reports",
                "Customizable Alert Filters",
                "Export data to CSV/Excel"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="rounded-full bg-primary/10 p-1">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-gray-300">{item}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};

export default DashboardPreview;