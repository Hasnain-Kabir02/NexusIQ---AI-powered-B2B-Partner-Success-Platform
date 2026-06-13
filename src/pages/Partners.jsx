import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, ExternalLink, Calendar, Plus, MoreHorizontal,
  Briefcase, Megaphone, Activity, CheckCircle, Clock,
  XCircle, TrendingUp, Users, DollarSign, Target, Loader2, Sparkles, AlertCircle, X
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { callAnthropicApi } from '../utils/anthropic';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// === MOCK DATA ===
const PARTNERS = [
  {
    id: 'p1',
    name: 'BrightPath Solutions',
    tier: 'Gold',
    status: 'Active',
    website: 'brightpath.io',
    partnerSince: '2021-03-15',
    manager: 'Alex Kim',
    healthScore: 92,
    subScores: { engagement: 95, dealVelocity: 88, revenueTrend: 94, communication: 90 },
    stats: { totalDeals: 45, totalRevenue: 1250000, avgDealSize: 27700, winRate: 68 },
    deals: [
      { id: 'd1', name: 'Cloud Migration Phase 1', value: 45000, stage: 'Negotiation', date: '2023-11-20', outcome: 'In Progress' },
      { id: 'd2', name: 'Security Audit', value: 12000, stage: 'Closed Won', date: '2023-10-15', outcome: 'Won' },
      { id: 'd3', name: 'Data Pipeline Setup', value: 85000, stage: 'Closed Lost', date: '2023-09-05', outcome: 'Lost' },
      { id: 'd4', name: 'Annual Retainer', value: 120000, stage: 'Closed Won', date: '2023-08-11', outcome: 'Won' },
      { id: 'd5', name: 'Infrastructure Review', value: 15000, stage: 'Closed Won', date: '2023-07-22', outcome: 'Won' }
    ],
    activities: [
      { id: 'a1', type: 'meeting', text: 'QBR Meeting held — Discussed Q4 targets', date: 'Mar 12, 2024' },
      { id: 'a2', type: 'campaign', text: 'Co-marketing campaign launched', date: 'Feb 28, 2024' },
      { id: 'a3', type: 'deal', text: 'New deal registered (Cloud Migration Phase 1)', date: 'Feb 14, 2024' }
    ]
  },
  {
    id: 'p2',
    name: 'Nexus Ventures',
    tier: 'Silver',
    status: 'Active',
    website: 'nexusventures.net',
    partnerSince: '2022-08-01',
    manager: 'David Lee',
    healthScore: 65,
    subScores: { engagement: 45, dealVelocity: 70, revenueTrend: 60, communication: 85 },
    stats: { totalDeals: 18, totalRevenue: 450000, avgDealSize: 25000, winRate: 45 },
    deals: [
      { id: 'd1', name: 'ERP Implementation', value: 150000, stage: 'Proposal Sent', date: '2023-11-22', outcome: 'In Progress' },
      { id: 'd2', name: 'Analytics Dashboard', value: 25000, stage: 'Closed Won', date: '2023-10-01', outcome: 'Won' },
      { id: 'd3', name: 'Mobile App Beta', value: 55000, stage: 'Closed Lost', date: '2023-08-15', outcome: 'Lost' },
      { id: 'd4', name: 'Staff Training', value: 8000, stage: 'Closed Won', date: '2023-07-10', outcome: 'Won' },
      { id: 'd5', name: 'CRM Integration', value: 35000, stage: 'Closed Won', date: '2023-05-20', outcome: 'Won' }
    ],
    activities: [
      { id: 'a1', type: 'email', text: 'Sent updated pricing sheet', date: 'Mar 10, 2024' },
      { id: 'a2', type: 'meeting', text: 'Monthly check-in (Missed)', date: 'Mar 01, 2024' },
      { id: 'a3', type: 'deal', text: 'New deal registered (ERP Implementation)', date: 'Feb 10, 2024' }
    ]
  },
  {
    id: 'p3', name: 'Orbit Digital', tier: 'Gold', status: 'Active', website: 'orbitdigital.agency', partnerSince: '2020-01-12', manager: 'Maria Garcia', healthScore: 88, subScores: { engagement: 90, dealVelocity: 85, revenueTrend: 92, communication: 85 }, stats: { totalDeals: 62, totalRevenue: 2100000, avgDealSize: 33800, winRate: 72 }, deals: [{ id: 'd1', name: 'SaaS Platform Rebuild', value: 250000, stage: 'Closed Won', date: '2023-11-10', outcome: 'Won' }, { id: 'd2', name: 'SEO Retainer', value: 24000, stage: 'Negotiation', date: '2023-11-15', outcome: 'In Progress' }, { id: 'd3', name: 'Content Strategy', value: 15000, stage: 'Closed Won', date: '2023-10-20', outcome: 'Won' }, { id: 'd4', name: 'Web Analytics', value: 18000, stage: 'Closed Won', date: '2023-09-12', outcome: 'Won' }, { id: 'd5', name: 'E-commerce Migration', value: 85000, stage: 'Closed Lost', date: '2023-08-01', outcome: 'Lost' }], activities: [{ id: 'a1', type: 'meeting', text: 'Strategic Planning Session', date: 'Mar 15, 2024' }, { id: 'a2', type: 'campaign', text: 'Orbit Digital sponsored our webinar', date: 'Feb 20, 2024' }, { id: 'a3', type: 'email', text: 'Sent updated API documentation', date: 'Feb 18, 2024' }]
  },
  {
    id: 'p4', name: 'Quantum Integrations', tier: 'Bronze', status: 'Inactive', website: 'quantum-int.com', partnerSince: '2022-11-05', manager: 'Alex Kim', healthScore: 25, subScores: { engagement: 10, dealVelocity: 30, revenueTrend: 20, communication: 40 }, stats: { totalDeals: 3, totalRevenue: 45000, avgDealSize: 15000, winRate: 20 }, deals: [{ id: 'd1', name: 'Initial Pilot', value: 15000, stage: 'Closed Won', date: '2022-12-01', outcome: 'Won' }, { id: 'd2', name: 'Expansion Pack', value: 25000, stage: 'Closed Lost', date: '2023-02-15', outcome: 'Lost' }, { id: 'd3', name: 'Custom Tooling', value: 5000, stage: 'Closed Won', date: '2023-04-10', outcome: 'Won' }, { id: 'd4', name: 'Support Contract', value: 10000, stage: 'Closed Lost', date: '2023-06-20', outcome: 'Lost' }, { id: 'd5', name: 'API Access', value: 5000, stage: 'Closed Won', date: '2023-08-05', outcome: 'Won' }], activities: [{ id: 'a1', type: 'email', text: 'Follow-up regarding renewal (No response)', date: 'Mar 01, 2024' }, { id: 'a2', type: 'email', text: 'Q4 Check-in email', date: 'Dec 15, 2023' }, { id: 'a3', type: 'meeting', text: 'Account Review (Partner no-show)', date: 'Nov 10, 2023' }]
  },
  {
    id: 'p5', name: 'Synergy Partners', tier: 'Silver', status: 'Active', website: 'synergypartners.io', partnerSince: '2021-06-20', manager: 'David Lee', healthScore: 78, subScores: { engagement: 80, dealVelocity: 75, revenueTrend: 70, communication: 85 }, stats: { totalDeals: 24, totalRevenue: 680000, avgDealSize: 28333, winRate: 55 }, deals: [{ id: 'd1', name: 'Cloud Hosted PBX', value: 45000, stage: 'Closed Won', date: '2023-10-05', outcome: 'Won' }, { id: 'd2', name: 'Security Suite', value: 35000, stage: 'Proposal Sent', date: '2023-11-18', outcome: 'In Progress' }, { id: 'd3', name: 'Managed IT Services', value: 120000, stage: 'Closed Won', date: '2023-09-10', outcome: 'Won' }, { id: 'd4', name: 'Disaster Recovery', value: 25000, stage: 'Closed Lost', date: '2023-08-22', outcome: 'Lost' }, { id: 'd5', name: 'Hardware Refresh', value: 85000, stage: 'Closed Won', date: '2023-06-15', outcome: 'Won' }], activities: [{ id: 'a1', type: 'meeting', text: 'Weekly Sync', date: 'Mar 14, 2024' }, { id: 'a2', type: 'deal', text: 'New opportunity added (Security Suite)', date: 'Mar 05, 2024' }, { id: 'a3', type: 'email', text: 'Shared new product roadmap', date: 'Feb 25, 2024' }]
  },
  { id: 'p6', name: 'TechFlow Solutions', tier: 'Bronze', status: 'Active', website: 'techflow.dev', partnerSince: '2023-02-14', manager: 'Maria Garcia', healthScore: 55, subScores: { engagement: 60, dealVelocity: 50, revenueTrend: 45, communication: 65 }, stats: { totalDeals: 8, totalRevenue: 120000, avgDealSize: 15000, winRate: 40 }, deals: [{ id: 'd1', name: 'API Integration', value: 25000, stage: 'Negotiation', date: '2023-11-25', outcome: 'In Progress' }, { id: 'd2', name: 'Custom Scripting', value: 10000, stage: 'Closed Won', date: '2023-10-12', outcome: 'Won' }, { id: 'd3', name: 'Data Export', value: 5000, stage: 'Closed Won', date: '2023-09-08', outcome: 'Won' }, { id: 'd4', name: 'Workflow Automation', value: 45000, stage: 'Closed Lost', date: '2023-08-14', outcome: 'Lost' }, { id: 'd5', name: 'Initial Setup', value: 15000, stage: 'Closed Won', date: '2023-03-01', outcome: 'Won' }], activities: [{ id: 'a1', type: 'email', text: 'Sent revised proposal for API Integration', date: 'Mar 10, 2024' }, { id: 'a2', type: 'meeting', text: 'Technical deep-dive call', date: 'Mar 02, 2024' }, { id: 'a3', type: 'email', text: 'Responded to support ticket', date: 'Feb 15, 2024' }] },
  { id: 'p7', name: 'Apex Cloud Alliance', tier: 'Gold', status: 'Active', website: 'apexcloud.com', partnerSince: '2019-11-01', manager: 'Alex Kim', healthScore: 96, subScores: { engagement: 98, dealVelocity: 95, revenueTrend: 92, communication: 100 }, stats: { totalDeals: 112, totalRevenue: 4500000, avgDealSize: 40178, winRate: 82 }, deals: [{ id: 'd1', name: 'Enterprise License', value: 550000, stage: 'Closed Won', date: '2023-11-01', outcome: 'Won' }, { id: 'd2', name: 'Global Rollout', value: 1200000, stage: 'Proposal Sent', date: '2023-11-20', outcome: 'In Progress' }, { id: 'd3', name: 'Training Package', value: 45000, stage: 'Closed Won', date: '2023-10-05', outcome: 'Won' }, { id: 'd4', name: 'Dedicated Support', value: 120000, stage: 'Closed Won', date: '2023-09-15', outcome: 'Won' }, { id: 'd5', name: 'Custom Dev', value: 85000, stage: 'Closed Won', date: '2023-08-22', outcome: 'Won' }], activities: [{ id: 'a1', type: 'meeting', text: 'Executive alignment meeting', date: 'Mar 12, 2024' }, { id: 'a2', type: 'campaign', text: 'Joint press release published', date: 'Feb 28, 2024' }, { id: 'a3', type: 'deal', text: 'Global Rollout proposal submitted', date: 'Feb 20, 2024' }] },
  { id: 'p8', name: 'BlueOcean Consulting', tier: 'Silver', status: 'Active', website: 'blueocean.co', partnerSince: '2022-04-10', manager: 'David Lee', healthScore: 72, subScores: { engagement: 75, dealVelocity: 68, revenueTrend: 70, communication: 75 }, stats: { totalDeals: 15, totalRevenue: 320000, avgDealSize: 21333, winRate: 50 }, deals: [{ id: 'd1', name: 'Strategy Workshop', value: 25000, stage: 'Closed Won', date: '2023-10-25', outcome: 'Won' }, { id: 'd2', name: 'Process Mapping', value: 15000, stage: 'Closed Won', date: '2023-09-18', outcome: 'Won' }, { id: 'd3', name: 'Change Management', value: 45000, stage: 'Negotiation', date: '2023-11-15', outcome: 'In Progress' }, { id: 'd4', name: 'Implementation Support', value: 60000, stage: 'Closed Lost', date: '2023-08-05', outcome: 'Lost' }, { id: 'd5', name: 'Audit Services', value: 30000, stage: 'Closed Won', date: '2023-06-12', outcome: 'Won' }], activities: [{ id: 'a1', type: 'meeting', text: 'Monthly pipeline review', date: 'Mar 08, 2024' }, { id: 'a2', type: 'email', text: 'Sent updated marketing collateral', date: 'Feb 22, 2024' }, { id: 'a3', type: 'deal', text: 'New deal (Change Management) added', date: 'Feb 15, 2024' }] },
  { id: 'p9', name: 'Meridian Tech', tier: 'Bronze', status: 'Active', website: 'meridiantech.net', partnerSince: '2023-06-05', manager: 'Maria Garcia', healthScore: 68, subScores: { engagement: 70, dealVelocity: 60, revenueTrend: 75, communication: 65 }, stats: { totalDeals: 6, totalRevenue: 85000, avgDealSize: 14166, winRate: 45 }, deals: [{ id: 'd1', name: 'Software License', value: 12000, stage: 'Closed Won', date: '2023-11-05', outcome: 'Won' }, { id: 'd2', name: 'Onboarding Package', value: 5000, stage: 'Closed Won', date: '2023-10-20', outcome: 'Won' }, { id: 'd3', name: 'Custom Integration', value: 35000, stage: 'Proposal Sent', date: '2023-11-22', outcome: 'In Progress' }, { id: 'd4', name: 'Additional Seats', value: 8000, stage: 'Closed Won', date: '2023-09-10', outcome: 'Won' }, { id: 'd5', name: 'Premium Support', value: 15000, stage: 'Closed Lost', date: '2023-08-15', outcome: 'Lost' }], activities: [{ id: 'a1', type: 'email', text: 'Followed up on Custom Integration proposal', date: 'Mar 14, 2024' }, { id: 'a2', type: 'meeting', text: 'Product training session', date: 'Mar 05, 2024' }, { id: 'a3', type: 'email', text: 'Answered pricing question', date: 'Feb 28, 2024' }] },
  { id: 'p10', name: 'Pinnacle Systems', tier: 'Silver', status: 'Inactive', website: 'pinnaclesys.com', partnerSince: '2020-09-15', manager: 'Alex Kim', healthScore: 35, subScores: { engagement: 20, dealVelocity: 40, revenueTrend: 30, communication: 50 }, stats: { totalDeals: 42, totalRevenue: 950000, avgDealSize: 22619, winRate: 60 }, deals: [{ id: 'd1', name: 'Renewal 2023', value: 120000, stage: 'Closed Lost', date: '2023-10-01', outcome: 'Lost' }, { id: 'd2', name: 'Expansion Phase 3', value: 85000, stage: 'Closed Lost', date: '2023-08-15', outcome: 'Lost' }, { id: 'd3', name: 'Hardware Upgrade', value: 45000, stage: 'Closed Won', date: '2023-05-10', outcome: 'Won' }, { id: 'd4', name: 'Consulting Retainer', value: 60000, stage: 'Closed Won', date: '2023-02-20', fontClass: 'won', outcome: 'Won' }, { id: 'd5', name: 'Renewal 2022', value: 110000, stage: 'Closed Won', date: '2022-10-01', outcome: 'Won' }], activities: [{ id: 'a1', type: 'meeting', text: 'Exit interview / Churn analysis', date: 'Oct 15, 2023' }, { id: 'a2', type: 'email', text: 'Sent win-back offer (No response)', date: 'Nov 01, 2023' }, { id: 'a3', type: 'email', text: 'Notice of non-renewal received', date: 'Sep 25, 2023' }] }
];

const TIER_COLORS = {
  Gold: 'bg-amber/10 text-amber border-amber/20',
  Silver: 'bg-textMuted/10 text-textMuted border-textMuted/20',
  Bronze: 'bg-orange-500/10 text-orange-400 border-orange-500/20'
};

const getHealthColor = (score) => {
  if (score >= 70) return 'text-teal';
  if (score >= 40) return 'text-amber';
  return 'text-rose';
};

const getHealthBg = (score) => {
  if (score >= 70) return 'bg-teal';
  if (score >= 40) return 'bg-amber';
  return 'bg-rose';
};

const formatCurrency = (val) => {
  if (val >= 1000000) return `$${(val / 1000000).toFixed(1)}M`;
  if (val >= 1000) return `$${(val / 1000).toFixed(0)}K`;
  return `$${val}`;
};

const getInitials = (name) => {
  return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
};

const CircularProgress = ({ value, colorClass }) => {
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;
  
  return (
    <div className="relative inline-flex items-center justify-center">
      <svg className="w-24 h-24 transform -rotate-90">
        <circle className="text-surfaceHover stroke-current" strokeWidth="6" cx="48" cy="48" r={radius} fill="transparent" />
        <circle 
          className={cn("stroke-current transition-all duration-1000 ease-out", colorClass)} 
          strokeWidth="6" 
          strokeLinecap="round" 
          cx="48" cy="48" r={radius} fill="transparent" 
          style={{ strokeDasharray: circumference, strokeDashoffset: offset }} 
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center">
        <span className="text-2xl font-bold text-white">{value}</span>
      </div>
    </div>
  );
};

function AIHealthInsight({ partner }) {
  const [insight, setInsight] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Reset insight when partner changes
  useEffect(() => {
    setInsight(null);
    setError('');
  }, [partner.id]);

  const generateInsight = async () => {
    setIsLoading(true);
    setError('');
    
    try {
      const systemPrompt = "You are a B2B partner success strategist. Given a partner's health score data and recent activity, produce: 1) A one-paragraph health assessment, 2) Top 2 risks to this relationship, 3) Top 2 recommended actions for the Partner Manager. Be specific, concise, and commercially focused.";
      const context = `Partner Name: ${partner.name}\nTier: ${partner.tier}\nHealth Score: ${partner.healthScore}\nSub-scores: Engagement=${partner.subScores.engagement}, DealVelocity=${partner.subScores.dealVelocity}, RevenueTrend=${partner.subScores.revenueTrend}, Communication=${partner.subScores.communication}\nRecent Activities:\n${partner.activities.map(a => `- ${a.text} (${a.date})`).join('\n')}`;
      
      const result = await callAnthropicApi(systemPrompt, context);
      setInsight(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-accent/8 to-primary/8 border border-accent/20 rounded-2xl p-6 relative overflow-hidden group hover:border-accent/40 transition-colors col-span-1 lg:col-span-2">
      <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity">
        <Sparkles className="w-48 h-48 text-accent" />
      </div>
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-accent" />
            <h3 className="text-base font-semibold text-white">AI Partner Health Insight</h3>
          </div>
          {!insight && !isLoading && (
            <button 
              onClick={generateInsight}
              className="flex items-center gap-2 px-4 py-2 bg-accent/15 hover:bg-accent/25 text-accent border border-accent/30 rounded-xl text-sm font-medium transition-colors shadow-sm"
            >
              <Sparkles className="w-4 h-4" /> Generate Insight
            </button>
          )}
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-6">
            <Loader2 className="w-8 h-8 text-accent animate-spin mb-3" />
            <p className="text-sm text-accent font-medium animate-pulse">Analyzing relationship signals...</p>
          </div>
        ) : error ? (
          <div className="flex items-start gap-2 text-red-400 text-xs bg-red-500/10 p-3 rounded-lg border border-red-500/20">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <div>
              <p className="font-semibold mb-1">Failed to generate insight</p>
              <p>{error}</p>
              <button onClick={generateInsight} className="mt-2 text-xs underline">Try again</button>
            </div>
          </div>
        ) : insight ? (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="prose prose-sm prose-invert max-w-none text-textMuted bg-background/40 p-5 rounded-lg border border-border/50 whitespace-pre-wrap leading-relaxed">
              {insight}
            </div>
          </div>
        ) : (
          <p className="text-sm text-textMuted mb-2">
            Generate an AI-driven commercial assessment based on recent activities and health metrics.
          </p>
        )}
      </div>
    </div>
  );
}

export default function Partners() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedPartnerId, setSelectedPartnerId] = useState(PARTNERS[0].id);
  const [isActivityModalOpen, setIsActivityModalOpen] = useState(false);

  const filteredPartners = useMemo(() => {
    return PARTNERS.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = 
        activeFilter === 'All' ? true : 
        activeFilter === 'Inactive' ? p.status === 'Inactive' : 
        p.tier === activeFilter && p.status === 'Active';
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, activeFilter]);

  const selectedPartner = useMemo(() => PARTNERS.find(p => p.id === selectedPartnerId), [selectedPartnerId]);

  return (
    <div className="flex h-full overflow-hidden">
      {/* LEFT - PARTNER DIRECTORY (30%) */}
      <div className="w-[350px] flex-shrink-0 border-r border-border bg-background flex flex-col relative z-10">
        <div className="p-4 border-b border-border space-y-4 bg-background">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-textMuted" />
            <input 
              type="text" 
              placeholder="Search partners..." 
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-surface border border-border rounded-xl text-sm text-text focus:outline-none focus:border-primary transition-colors"
            />
          </div>
          
          <div className="flex flex-wrap gap-2">
            {['All', 'Gold', 'Silver', 'Bronze', 'Inactive'].map(filter => (
              <button 
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={cn(
                  "px-3 py-1 rounded-lg text-xs font-medium border transition-colors",
                  activeFilter === filter 
                    ? "bg-primary/15 border-primary/40 text-primary" 
                    : "bg-surface border-border text-textMuted hover:text-text"
                )}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {filteredPartners.length === 0 ? (
            <div className="p-8 text-center text-textMuted text-sm">No partners found.</div>
          ) : (
            <div className="divide-y divide-border">
              {filteredPartners.map(partner => (
                <div 
                  key={partner.id}
                  onClick={() => setSelectedPartnerId(partner.id)}
                  className={cn(
                    "p-4 cursor-pointer hover:bg-surfaceHover transition-colors relative",
                    selectedPartnerId === partner.id ? "bg-surfaceHover" : ""
                  )}
                >
                  {selectedPartnerId === partner.id && (
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r-full" />
                  )}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-surfaceBright border border-border flex items-center justify-center font-bold text-sm text-text shadow-sm flex-shrink-0">
                      {getInitials(partner.name)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-medium text-sm text-white truncate pr-2">{partner.name}</h4>
                        <span className={cn("px-2 py-0.5 rounded-md text-[10px] font-bold border whitespace-nowrap", TIER_COLORS[partner.tier])}>
                          {partner.tier}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-textMuted truncate">
                        <div className={cn("w-2 h-2 rounded-full flex-shrink-0", getHealthBg(partner.healthScore))} />
                        <span className="truncate">{partner.stats.totalDeals} deals · {formatCurrency(partner.stats.totalRevenue)} rev</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* RIGHT - PARTNER PROFILE PANEL (70%) */}
      <div className="flex-1 bg-background overflow-y-auto relative bg-[#080C14]">
        <AnimatePresence mode="wait">
          {selectedPartner ? (
            <motion.div 
              key={selectedPartner.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="p-8 max-w-5xl mx-auto space-y-6"
            >
              {/* 1. HEADER */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-border">
                <div className="flex items-center gap-5">
                  <div className="w-20 h-20 rounded-2xl bg-surfaceBright border border-borderBright flex items-center justify-center font-bold text-3xl text-text shadow-card">
                    {getInitials(selectedPartner.name)}
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h1 className="text-2xl font-bold text-text tracking-tight">{selectedPartner.name}</h1>
                      <span className={cn("px-2.5 py-1 rounded-md text-xs font-bold border", TIER_COLORS[selectedPartner.tier])}>
                        {selectedPartner.tier} Partner
                      </span>
                      {selectedPartner.status === 'Inactive' && (
                        <span className="px-2.5 py-1 rounded-md text-xs font-bold border bg-roseMuted text-rose border-rose/20">Inactive</span>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-textMuted font-medium">
                      <a href={`https://${selectedPartner.website}`} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-white transition-colors">
                        <ExternalLink className="w-4 h-4" /> {selectedPartner.website}
                      </a>
                      <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> Since {new Date(selectedPartner.partnerSince).getFullYear()}</span>
                      <span className="flex items-center gap-1.5"><Users className="w-4 h-4" /> Managed by {selectedPartner.manager}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={() => setIsActivityModalOpen(true)} className="px-4 py-2 bg-primary hover:bg-primaryHover text-white text-sm font-semibold rounded-xl transition-all duration-200 shadow-glow hover:shadow-none flex items-center gap-2">
                    <Plus className="w-4 h-4" /> Log Activity
                  </button>
                  <button className="px-4 py-2 bg-surfaceBright hover:bg-surfaceHover text-text text-sm font-semibold rounded-xl border border-border transition-colors">
                    Schedule Meeting
                  </button>
                  <button className="px-4 py-2 bg-surfaceBright hover:bg-surfaceHover text-text text-sm font-semibold rounded-xl border border-border transition-colors">
                    Edit Partner
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* 2. HEALTH SCORE CARD */}
                <div className="bg-surface border border-border rounded-2xl p-6 shadow-card col-span-1 flex flex-col">
                  <h3 className="text-base font-semibold text-white mb-6">Partner Health</h3>
                  <div className="flex justify-center mb-6">
                    <CircularProgress value={selectedPartner.healthScore} colorClass={getHealthColor(selectedPartner.healthScore)} />
                  </div>
                  
                  <div className="space-y-4 mt-auto">
                    {[
                      { label: 'Engagement', val: selectedPartner.subScores.engagement },
                      { label: 'Deal Velocity', val: selectedPartner.subScores.dealVelocity },
                      { label: 'Revenue Trend', val: selectedPartner.subScores.revenueTrend },
                      { label: 'Communication', val: selectedPartner.subScores.communication }
                    ].map(sub => (
                      <div key={sub.label}>
                        <div className="flex justify-between text-xs font-medium mb-1.5">
                          <span className="text-textMuted">{sub.label}</span>
                          <span className="text-white">{sub.val}/100</span>
                        </div>
                        <div className="h-1.5 bg-surfaceBright rounded-full overflow-hidden">
                          <div 
                            className={cn("h-full rounded-full", getHealthBg(sub.val))}
                            style={{ width: `${sub.val}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* RIGHT COLUMN (Stats + AI) */}
                <div className="col-span-1 lg:col-span-2 space-y-6 flex flex-col">
                  
                  {/* 3. PERFORMANCE STATS */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-surface border border-border rounded-2xl p-5 shadow-card">
                      <div className="flex items-center gap-2 text-textMuted mb-2">
                        <Target className="w-4 h-4" /> <h4 className="text-[10px] uppercase tracking-widest text-textFaint font-semibold">Total Deals Closed</h4>
                      </div>
                      <p className="text-2xl font-extrabold text-text">{selectedPartner.stats.totalDeals}</p>
                    </div>
                    <div className="bg-surface border border-border rounded-2xl p-5 shadow-card">
                      <div className="flex items-center gap-2 text-textMuted mb-2">
                        <DollarSign className="w-4 h-4" /> <h4 className="text-[10px] uppercase tracking-widest text-textFaint font-semibold">Total Revenue</h4>
                      </div>
                      <p className="text-2xl font-extrabold text-teal">{formatCurrency(selectedPartner.stats.totalRevenue)}</p>
                    </div>
                    <div className="bg-surface border border-border rounded-2xl p-5 shadow-card">
                      <div className="flex items-center gap-2 text-textMuted mb-2">
                        <TrendingUp className="w-4 h-4" /> <h4 className="text-[10px] uppercase tracking-widest text-textFaint font-semibold">Avg Deal Size</h4>
                      </div>
                      <p className="text-2xl font-extrabold text-text">{formatCurrency(selectedPartner.stats.avgDealSize)}</p>
                    </div>
                    <div className="bg-surface border border-border rounded-2xl p-5 shadow-card">
                      <div className="flex items-center gap-2 text-textMuted mb-2">
                        <Activity className="w-4 h-4" /> <h4 className="text-[10px] uppercase tracking-widest text-textFaint font-semibold">Win Rate</h4>
                      </div>
                      <p className="text-2xl font-extrabold text-text">{selectedPartner.stats.winRate}%</p>
                    </div>
                  </div>

                  {/* 6. AI PARTNER HEALTH INSIGHT */}
                  <AIHealthInsight partner={selectedPartner} />

                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-2">
                
                {/* 4. DEAL HISTORY TABLE */}
                <div className="bg-surface border border-border rounded-2xl p-6 shadow-card col-span-1 lg:col-span-2 overflow-x-auto">
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="text-base font-semibold text-white">Recent Deals</h3>
                    <button className="text-xs font-medium text-primary hover:text-primaryHover">View All</button>
                  </div>
                  <table className="w-full text-sm text-left">
                    <thead className="text-[10px] uppercase tracking-widest text-textFaint font-semibold bg-background/50">
                      <tr>
                        <th className="px-4 py-3 rounded-l-lg">Deal Name</th>
                        <th className="px-4 py-3">Value</th>
                        <th className="px-4 py-3">Stage</th>
                        <th className="px-4 py-3">Date</th>
                        <th className="px-4 py-3 rounded-r-lg">Outcome</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedPartner.deals.map((deal, idx) => (
                        <tr key={deal.id} className="border-b border-border/50 last:border-0 hover:bg-background/30 transition-colors">
                          <td className="px-4 py-3.5 font-medium text-white">{deal.name}</td>
                          <td className="px-4 py-3.5 text-textMuted">{formatCurrency(deal.value)}</td>
                          <td className="px-4 py-3.5 text-textMuted">{deal.stage}</td>
                          <td className="px-4 py-3.5 text-textMuted">{deal.date}</td>
                          <td className="px-4 py-3.5">
                            <span className={cn(
                              "px-2.5 py-1 rounded-lg text-[10px] font-bold tracking-wider",
                              deal.outcome === 'Won' ? "bg-tealMuted text-teal" :
                              deal.outcome === 'Lost' ? "bg-roseMuted text-rose" :
                              "bg-primaryMuted text-primary"
                            )}>
                              {deal.outcome}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* 5. ACTIVITY TIMELINE */}
                <div className="bg-surface border border-border rounded-2xl p-6 shadow-card col-span-1">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-base font-semibold text-white">Activity Timeline</h3>
                  </div>
                  <div className="relative pl-3 space-y-6">
                    <div className="absolute left-[11px] top-2 bottom-2 w-px bg-border"></div>
                    {selectedPartner.activities.map((activity, idx) => {
                      const Icon = activity.type === 'meeting' ? Calendar : activity.type === 'campaign' ? Megaphone : activity.type === 'deal' ? Briefcase : CheckCircle;
                      return (
                        <div key={activity.id} className="relative flex items-start gap-4">
                          <div className="w-6 h-6 rounded-full bg-surfaceHover flex items-center justify-center z-10 border-4 border-surface shadow-sm">
                            <Icon className="w-3 h-3 text-textMuted" />
                          </div>
                          <div>
                            <p className="text-sm text-white font-medium leading-snug">{activity.text}</p>
                            <p className="text-xs text-textMuted mt-1">{activity.date}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>
            </motion.div>
          ) : (
            <div className="h-full flex items-center justify-center text-textMuted">
              Select a partner to view details
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Log Activity Modal */}
      {isActivityModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsActivityModalOpen(false)}></div>
          <div className="bg-surface border border-border rounded-2xl shadow-2xl w-full max-w-lg z-10 flex flex-col">
            <div className="flex items-center justify-between p-5 border-b border-border">
              <h2 className="text-lg font-bold text-text">Log Activity</h2>
              <button onClick={() => setIsActivityModalOpen(false)} className="p-1 rounded-md text-textMuted hover:bg-surfaceHover hover:text-text transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-5 space-y-4">
              <div>
                <label className="block text-sm font-medium text-textMuted mb-1.5">Activity Type</label>
                <select className="w-full bg-surfaceBright border border-border rounded-xl px-3 py-2.5 text-sm text-text focus:outline-none cursor-pointer">
                  <option>Call</option>
                  <option>Email</option>
                  <option>Meeting</option>
                  <option>Event</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-textMuted mb-1.5">Date</label>
                <input type="date" defaultValue={new Date().toISOString().split('T')[0]} className="w-full bg-surfaceBright border border-border rounded-xl px-3 py-2.5 text-sm text-text focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-textMuted mb-1.5">Notes</label>
                <textarea 
                  className="w-full bg-surfaceBright border border-border rounded-xl p-3 text-sm text-text focus:outline-none min-h-[100px] resize-none"
                  placeholder="Describe the activity..."
                ></textarea>
              </div>
              
              <div className="pt-4 flex justify-end gap-3 mt-4 border-t border-border pt-5">
                <button onClick={() => setIsActivityModalOpen(false)} className="px-4 py-2 text-sm font-medium text-textMuted hover:text-text transition-colors">Cancel</button>
                <button onClick={() => setIsActivityModalOpen(false)} className="px-4 py-2 bg-primary hover:bg-primaryHover text-white text-sm font-semibold rounded-xl transition-all duration-200 shadow-glow hover:shadow-none">Save Activity</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
