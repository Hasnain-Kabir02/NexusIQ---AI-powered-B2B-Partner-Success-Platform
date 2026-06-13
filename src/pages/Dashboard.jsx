import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Target, 
  DollarSign, 
  Clock, 
  TrendingUp, 
  TrendingDown, 
  Briefcase,
  ArrowRight
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Area,
  AreaChart,
  FunnelChart,
  Funnel,
  LabelList
} from 'recharts';

// Animated Number Hook
const useAnimatedNumber = (end, duration = 2000) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime = null;
    let animationFrame;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      
      const easeOut = percentage === 1 ? 1 : 1 - Math.pow(2, -10 * percentage);
      
      setCount(Math.floor(end * easeOut));

      if (percentage < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return count;
};

const formatCurrency = (val) => {
  if (val >= 1000000) return `$${(val / 1000000).toFixed(1)}M`;
  if (val >= 1000) return `$${(val / 1000).toFixed(1)}K`;
  return `$${val}`;
};

const AnimatedValue = ({ value, type }) => {
  let numVal = 0;
  if (type === 'currency') {
    numVal = parseFloat(value.toString().replace(/[^0-9.]/g, ''));
  } else {
    numVal = parseInt(value, 10);
  }
  
  const animated = useAnimatedNumber(numVal);
  
  if (type === 'currency') return formatCurrency(animated);
  if (type === 'days') return `${animated} days`;
  return animated;
};

// Mock Data
const pipelineData = [
  { name: 'Jan', value: 1200000 },
  { name: 'Feb', value: 1350000 },
  { name: 'Mar', value: 1600000 },
  { name: 'Apr', value: 1450000 },
  { name: 'May', value: 1900000 },
  { name: 'Jun', value: 2400000 },
];

const stageData = [
  { name: 'Prospecting', value: 45 },
  { name: 'Qualified', value: 30 },
  { name: 'Proposal', value: 18 },
  { name: 'Negotiation', value: 12 },
  { name: 'Closed Won', value: 24 },
];

const funnelData = [
  { value: 245, name: 'Prospecting', fill: '#4F8EF7' },
  { value: 118, name: 'Qualified',   fill: '#7C6EF5' },
  { value: 54,  name: 'Proposal Sent', fill: '#6A5CE0' },
];

const topPartners = [
  { id: 1, name: 'Acme Corp', deals: 12, revenue: 450000 },
  { id: 2, name: 'TechVista Solutions', deals: 8, revenue: 320000 },
  { id: 3, name: 'GlobalSys', deals: 6, revenue: 210000 },
  { id: 4, name: 'CloudPeak', deals: 5, revenue: 150000 },
];

const recentActivity = [
  { id: 1, text: 'Acme Corp moved to Negotiation', time: '2h ago', icon: Briefcase, color: 'text-primary', bg: 'bg-primary/10' },
  { id: 2, text: 'New lead: BrightPath Ltd', time: '4h ago', icon: Users, color: 'text-teal', bg: 'bg-teal/10' },
  { id: 3, text: 'TechVista closed a $45k deal', time: '5h ago', icon: DollarSign, color: 'text-emerald', bg: 'bg-emerald/10' },
  { id: 4, text: 'Proposal sent to NexusLink', time: '1d ago', icon: Target, color: 'text-accent', bg: 'bg-accent/10' },
  { id: 5, text: 'GlobalSys requested partner support', time: '1d ago', icon: Clock, color: 'text-amber', bg: 'bg-amber/10' },
];

export default function Dashboard() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-text tracking-tight">Dashboard</h1>
        <button className="px-4 py-2 bg-primary hover:bg-primaryHover text-white text-sm font-semibold rounded-lg transition-all duration-200 shadow-glow hover:shadow-none">
          Download Report
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1 */}
        <div className="bg-surface border border-border rounded-2xl p-5 shadow-card hover:shadow-cardHover hover:border-borderBright transition-all duration-200">
          <div className="flex items-center justify-between mb-4 group relative">
            <div className="flex items-center gap-1.5 cursor-help">
              <h3 className="text-sm font-medium text-textMuted border-b border-dashed border-textMuted/50 pb-0.5">Total Leads</h3>
              <div className="absolute bottom-full left-0 mb-2 w-48 p-2 bg-surfaceHover border border-border rounded shadow-xl text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                The total number of prospective partners generated across all sources.
              </div>
            </div>
            <div className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <h2 className="text-3xl font-extrabold text-text">
              <AnimatedValue value={348} type="number" />
            </h2>
          </div>
          <div className="mt-2 flex items-center text-sm">
            <TrendingUp className="w-4 h-4 text-teal mr-1" />
            <span className="text-teal font-medium">+12%</span>
            <span className="text-textMuted ml-2">vs last month</span>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-surface border border-border rounded-2xl p-5 shadow-card hover:shadow-cardHover hover:border-borderBright transition-all duration-200">
          <div className="flex items-center justify-between mb-4 group relative">
            <div className="flex items-center gap-1.5 cursor-help">
              <h3 className="text-sm font-medium text-textMuted border-b border-dashed border-textMuted/50 pb-0.5">Active Deals</h3>
              <div className="absolute bottom-full left-0 mb-2 w-48 p-2 bg-surfaceHover border border-border rounded shadow-xl text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                Opportunities currently in the pipeline stages (Qualified to Negotiation).
              </div>
            </div>
            <div className="w-8 h-8 rounded-xl bg-teal/10 text-teal flex items-center justify-center">
              <Target className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <h2 className="text-3xl font-extrabold text-text">
              <AnimatedValue value={57} type="number" />
            </h2>
          </div>
          <div className="mt-2 flex items-center text-sm">
            <TrendingUp className="w-4 h-4 text-teal mr-1" />
            <span className="text-teal font-medium">+4%</span>
            <span className="text-textMuted ml-2">vs last month</span>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-surface border border-border rounded-2xl p-5 shadow-card hover:shadow-cardHover hover:border-borderBright transition-all duration-200">
          <div className="flex items-center justify-between mb-4 group relative">
            <div className="flex items-center gap-1.5 cursor-help">
              <h3 className="text-sm font-medium text-textMuted border-b border-dashed border-textMuted/50 pb-0.5">Pipeline Value</h3>
              <div className="absolute bottom-full left-0 mb-2 w-48 p-2 bg-surfaceHover border border-border rounded shadow-xl text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                Sum of the expected revenue from all active deals in the pipeline.
              </div>
            </div>
            <div className="w-8 h-8 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <h2 className="text-3xl font-extrabold text-text">
              <AnimatedValue value={2400000} type="currency" />
            </h2>
          </div>
          <div className="mt-2 flex items-center text-sm">
            <TrendingUp className="w-4 h-4 text-teal mr-1" />
            <span className="text-teal font-medium">+8.2%</span>
            <span className="text-textMuted ml-2">vs last month</span>
          </div>
        </div>

        {/* Card 4 */}
        <div className="bg-surface border border-border rounded-2xl p-5 shadow-card hover:shadow-cardHover hover:border-borderBright transition-all duration-200">
          <div className="flex items-center justify-between mb-4 group relative">
            <div className="flex items-center gap-1.5 cursor-help">
              <h3 className="text-sm font-medium text-textMuted border-b border-dashed border-textMuted/50 pb-0.5">Avg. Deal Velocity</h3>
              <div className="absolute bottom-full left-0 mb-2 w-48 p-2 bg-surfaceHover border border-border rounded shadow-xl text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                The average number of days it takes for a lead to move from Prospecting to Closed Won.
              </div>
            </div>
            <div className="w-8 h-8 rounded-xl bg-amber/10 text-amber flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <h2 className="text-3xl font-extrabold text-text">
              <AnimatedValue value={18} type="days" />
            </h2>
          </div>
          <div className="mt-2 flex items-center text-sm">
            <TrendingDown className="w-4 h-4 text-teal mr-1" />
            <span className="text-teal font-medium">-2 days</span>
            <span className="text-textMuted ml-2">vs last month</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-surface border border-border rounded-2xl p-5 shadow-card">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-base font-semibold text-text">Pipeline Value Over Time</h3>
              <select className="bg-surfaceBright border-border text-text text-xs rounded-lg px-2.5 py-1.5 focus:outline-none">
                <option>Last 6 months</option>
                <option>This Year</option>
              </select>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={pipelineData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4F8EF7" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#4F8EF7" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E2640" vertical={false} />
                  <XAxis dataKey="name" stroke="#8892A4" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis 
                    stroke="#8892A4" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false}
                    tickFormatter={(value) => `$${value / 1000000}M`}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0F1420', borderColor: '#1E2640', borderRadius: '10px', color: '#EDF2F7', fontSize: '12px' }}
                    itemStyle={{ color: '#EDF2F7' }}
                    formatter={(value) => [`$${(value / 1000).toLocaleString()}K`, 'Value']}
                  />
                  <Area type="monotone" dataKey="value" stroke="#4F8EF7" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-surface border border-border rounded-2xl p-5 shadow-card">
              <h3 className="text-base font-semibold text-text mb-6">Deals by Stage</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={stageData} layout="vertical" margin={{ top: 0, right: 20, left: 20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1E2640" horizontal={true} vertical={false} />
                    <XAxis type="number" stroke="#8892A4" fontSize={12} tickLine={false} axisLine={false} hide />
                    <YAxis dataKey="name" type="category" stroke="#EDF2F7" fontSize={12} tickLine={false} axisLine={false} width={80} />
                    <Tooltip 
                      cursor={{fill: '#161C2C'}}
                      contentStyle={{ backgroundColor: '#0F1420', borderColor: '#1E2640', borderRadius: '10px', color: '#EDF2F7', fontSize: '12px' }}
                    />
                    <Bar dataKey="value" fill="#4F8EF7" radius={[0, 4, 4, 0]} barSize={20} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-surface border border-border rounded-2xl p-5 shadow-card overflow-hidden flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-semibold text-text">Top Partners</h3>
                <button className="text-sm text-primary hover:text-primaryHover font-medium">View All</button>
              </div>
              <div className="flex-1 overflow-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="text-textFaint uppercase text-[10px] font-semibold tracking-widest border-b border-border">
                    <tr>
                      <th className="px-3 py-3">Rank</th>
                      <th className="px-3 py-3">Partner</th>
                      <th className="px-3 py-3 text-right">Deals</th>
                      <th className="px-3 py-3 text-right">Revenue</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {topPartners.map((partner, idx) => (
                      <tr key={partner.id} className="hover:bg-surfaceHover transition-colors">
                        <td className="px-3 py-3">
                          <span className={`inline-flex items-center justify-center w-6 h-6 rounded-lg text-xs font-bold ${
                            idx === 0 ? 'bg-amber/20 text-amber' :
                            idx === 1 ? 'bg-slate-300/20 text-slate-300' :
                            idx === 2 ? 'bg-orange-500/20 text-orange-400' :
                            'bg-border text-textMuted'
                          }`}>
                            {partner.id}
                          </span>
                        </td>
                        <td className="px-3 py-3 font-medium text-text">{partner.name}</td>
                        <td className="px-3 py-3 text-right text-textMuted">{partner.deals}</td>
                        <td className="px-3 py-3 text-right font-semibold text-teal">
                          ${(partner.revenue / 1000).toFixed(0)}k
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Funnel Chart Card */}
            <div className="bg-surface border border-border rounded-2xl p-5 shadow-card md:col-span-2">
              <h3 className="text-base font-semibold text-text mb-6">Lead Funnel</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <FunnelChart>
                    <Funnel
                      dataKey="value"
                      data={funnelData}
                      isAnimationActive={true}
                    >
                      <LabelList 
                        position="right" 
                        dataKey="name" 
                        fill="#8892A4" 
                        fontSize={12} 
                        formatter={(name) => {
                          const item = funnelData.find(d => d.name === name);
                          return item ? `${item.name}: ${item.value}` : name;
                        }} 
                      />
                    </Funnel>
                  </FunnelChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-surface border border-border rounded-2xl p-5 shadow-card h-full">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-base font-semibold text-text">Recent Activity</h3>
            </div>
            
            <div className="relative pl-3 space-y-6">
              <div className="absolute left-[21px] top-2 bottom-0 w-px bg-border"></div>
              
              {recentActivity.map((activity, idx) => (
                <div key={activity.id} className="relative flex items-start group">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center z-10 flex-shrink-0 border-2 border-background ${activity.bg} ${activity.color}`}>
                    <activity.icon className="w-4 h-4" />
                  </div>
                  <div className="ml-4 pt-0.5 flex-1">
                    <p className="text-sm font-medium text-text transition-colors">
                      {activity.text}
                    </p>
                    <p className="text-xs text-textMuted mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
              
              <button className="w-full mt-4 py-2 border border-border hover:border-borderBright rounded-xl text-xs text-textMuted hover:text-text transition-colors flex items-center justify-center gap-2">
                View All Activity <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
