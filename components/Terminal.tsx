import React, { useState, useEffect } from 'react';
import { RefreshCw, Zap } from 'lucide-react';

interface Matchup {
  id: string;
  teams: string;
  details: string;
  kalshi: string;
  book: string;
  bookName: string;
  edge: number;
  confLevel: 'high' | 'medium' | 'low';
}

const initialData: Matchup[] = [
  { id: '1', teams: 'Chiefs vs Bills', details: 'NFL • Today 8:20PM', kalshi: '-110', book: '+105', bookName: 'DraftKings', edge: 4.2, confLevel: 'high' },
  { id: '2', teams: 'Eagles vs Cowboys', details: 'NFL • Sun 4:25PM', kalshi: '-120', book: '+115', bookName: 'FanDuel', edge: 2.1, confLevel: 'medium' },
  { id: '3', teams: 'Giants vs Commanders', details: 'NFL • Sun 1:00PM', kalshi: '-105', book: '+100', bookName: 'MGM', edge: 1.5, confLevel: 'low' },
  { id: '4', teams: 'Trump vs Harris', details: 'POL • Election', kalshi: '52¢', book: '-110', bookName: 'Polymarket', edge: 3.8, confLevel: 'high' },
];

const Terminal: React.FC = () => {
  const [data, setData] = useState<Matchup[]>(initialData);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setUpdating(true);
      
      // Simulate data update after a brief "loading" flash
      setTimeout(() => {
        setData(prev => prev.map(item => {
          if (Math.random() > 0.7) {
            const fluctuation = (Math.random() - 0.5) * 0.4;
            return {
              ...item,
              edge: parseFloat((item.edge + fluctuation).toFixed(1))
            };
          }
          return item;
        }));
        setUpdating(false);
      }, 600);

    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getConfColor = (level: string) => {
    switch(level) {
      case 'high': return 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="relative rounded-xl border border-border-dark bg-[#151b1e] shadow-2xl overflow-hidden group w-full">
      {/* Terminal Header */}
      <div className="px-4 py-3 border-b border-border-dark bg-surface-dark flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="ml-3 text-xs font-mono text-gray-400">live_feed.json</span>
        </div>
        <div className={`flex items-center gap-2 text-xs font-mono text-primary transition-opacity duration-300 ${updating ? 'opacity-100' : 'opacity-70'}`}>
          <RefreshCw className={`w-3 h-3 ${updating ? 'animate-spin' : ''}`} />
          {updating ? 'Updating...' : 'Live'}
        </div>
      </div>

      {/* Data Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-xs text-gray-500 border-b border-border-dark bg-[#111618]/50">
              <th className="px-4 py-3 font-medium">Matchup</th>
              <th className="px-4 py-3 font-medium">Kalshi</th>
              <th className="px-4 py-3 font-medium">Book</th>
              <th className="px-4 py-3 font-medium text-right">Edge %</th>
              <th className="px-4 py-3 font-medium text-center">Conf</th>
            </tr>
          </thead>
          <tbody className="text-sm font-mono">
            {data.map((row) => (
              <tr key={row.id} className="border-b border-border-dark hover:bg-surface-dark/50 transition-colors group/row">
                <td className="px-4 py-3">
                  <div className="text-white font-medium">{row.teams}</div>
                  <div className="text-xs text-gray-500">{row.details}</div>
                </td>
                <td className="px-4 py-3 text-gray-300">{row.kalshi}</td>
                <td className="px-4 py-3 text-gray-300">
                  {row.book} <span className="text-[10px] text-gray-500 block">{row.bookName}</span>
                </td>
                <td className="px-4 py-3 text-right">
                  <span className={`font-bold px-2 py-1 rounded transition-colors duration-500 ${row.edge > 4 ? 'text-primary bg-primary/10' : row.edge > 2 ? 'text-primary/80 bg-primary/5' : 'text-gray-400 bg-gray-800'}`}>
                    +{row.edge.toFixed(1)}%
                  </span>
                </td>
                <td className="px-4 py-3 text-center">
                  <div className={`inline-flex h-2 w-2 rounded-full ${getConfColor(row.confLevel)}`}></div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer Pulse */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-50"></div>
    </div>
  );
};

export default Terminal;