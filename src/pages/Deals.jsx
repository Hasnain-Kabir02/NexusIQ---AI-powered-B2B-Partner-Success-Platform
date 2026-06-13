import React, { useState, useMemo } from 'react';
import { 
  DndContext, DragOverlay, closestCorners, KeyboardSensor, 
  PointerSensor, useSensor, useSensors, defaultDropAnimationSideEffects,
  useDroppable
} from '@dnd-kit/core';
import { 
  SortableContext, sortableKeyboardCoordinates, 
  verticalListSortingStrategy, useSortable 
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { 
  Plus, MoreHorizontal, Clock, DollarSign, X, Building,
  Calendar, CheckCircle, ArrowRight, Sparkles
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import AIMeetingSummary from '../components/AIMeetingSummary';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Data
const STAGES = [
  { id: 'prospecting', title: 'Prospecting' },
  { id: 'qualified', title: 'Qualified' },
  { id: 'proposal', title: 'Proposal Sent' },
  { id: 'negotiation', title: 'Negotiation' },
  { id: 'won', title: 'Closed Won' },
  { id: 'hold', title: 'On Hold' },
  { id: 'lost',  title: 'Closed Lost' }
];

const INITIAL_DEALS = [
  { id: 'd1', title: 'Acme Corp Enterprise License', company: 'Acme Corp', value: 125000, stage: 'prospecting', priority: 'High', rep: 'AK', daysInStage: 4, date: '2023-11-15' },
  { id: 'd2', title: 'TechVista Q1 Expansion', company: 'TechVista', value: 45000, stage: 'prospecting', priority: 'Medium', rep: 'MG', daysInStage: 12, date: '2023-11-20' },
  { id: 'd3', title: 'GlobalSys Platform Upgrade', company: 'GlobalSys', value: 85000, stage: 'qualified', priority: 'High', rep: 'DL', daysInStage: 2, date: '2023-11-10' },
  { id: 'd4', title: 'CloudPeak Pilot Program', company: 'CloudPeak', value: 25000, stage: 'qualified', priority: 'Low', rep: 'AK', daysInStage: 8, date: '2023-11-25' },
  { id: 'd5', title: 'NexusLink Standard Tier', company: 'NexusLink', value: 15000, stage: 'qualified', priority: 'Medium', rep: 'MG', daysInStage: 5, date: '2023-11-18' },
  { id: 'd6', title: 'Starlight Tech Custom Integ', company: 'Starlight Tech', value: 110000, stage: 'proposal', priority: 'High', rep: 'DL', daysInStage: 1, date: '2023-11-05' },
  { id: 'd7', title: 'DataStream Annual Renewal', company: 'DataStream', value: 65000, stage: 'proposal', priority: 'Medium', rep: 'AK', daysInStage: 6, date: '2023-11-12' },
  { id: 'd8', title: 'Innovate AI Data Pipeline', company: 'Innovate AI', value: 140000, stage: 'negotiation', priority: 'High', rep: 'MG', daysInStage: 14, date: '2023-11-01' },
  { id: 'd9', title: 'Vertex Dynamics SaaS', company: 'Vertex Dynamics', value: 35000, stage: 'negotiation', priority: 'Medium', rep: 'DL', daysInStage: 3, date: '2023-11-22' },
  { id: 'd10', title: 'Zenith Corp Rollout', company: 'Zenith Corp', value: 250000, stage: 'won', priority: 'High', rep: 'AK', daysInStage: 0, date: '2023-10-15' },
  { id: 'd11', title: 'Summit Partners License', company: 'Summit Partners', value: 42000, stage: 'won', priority: 'Low', rep: 'MG', daysInStage: 0, date: '2023-10-28' },
  { id: 'd12', title: 'Nova Industries Implementation', company: 'Nova Industries', value: 75000, stage: 'won', priority: 'Medium', rep: 'DL', daysInStage: 0, date: '2023-10-30' },
  { id: 'd13', title: 'Meridian SaaS Renewal', company: 'Meridian Tech', value: 28000, stage: 'hold', priority: 'Medium', rep: 'DL', daysInStage: 21, date: '2023-10-05' },
  { id: 'd14', title: 'Pinnacle Upgrade Package', company: 'Pinnacle Systems', value: 55000, stage: 'hold', priority: 'High', rep: 'AK', daysInStage: 34, date: '2023-09-18' },
  { id: 'd15', title: 'BlueOcean Starter Tier', company: 'BlueOcean', value: 12000, stage: 'lost', priority: 'Low', rep: 'MG', daysInStage: 0, date: '2023-09-01' },
  { id: 'd16', title: 'Quantum Initial Proposal', company: 'Quantum Integrations', value: 45000, stage: 'lost', priority: 'High', rep: 'DL', daysInStage: 0, date: '2023-08-22' }
];

const PRIORITY_COLORS = {
  High: 'bg-red-500',
  Medium: 'bg-yellow-500',
  Low: 'bg-emerald-500'
};

const formatCurrency = (val) => {
  if (val >= 1000) return `$${(val / 1000).toFixed(val % 1000 !== 0 ? 1 : 0)}K`;
  return `$${val}`;
};

function SortableItem({ id, deal, onClick, stage }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  };

  return (
    <div 
      ref={setNodeRef} 
      style={style} 
      {...attributes} 
      {...listeners}
      onClick={() => onClick(deal)}
      className={cn(
        "bg-surface border border-border rounded-xl p-4 cursor-grab active:cursor-grabbing hover:border-borderBright hover:shadow-cardHover transition-all duration-200 group shadow-card",
        stage === 'hold' && "border-amber/25 bg-amber/5",
        stage === 'lost' && "border-rose/20 bg-rose/5 opacity-70"
      )}
    >
      <div className="flex justify-between items-start mb-2">
        <div className="flex items-center gap-2">
          <div className={cn("w-2 h-2 rounded-full", PRIORITY_COLORS[deal.priority])} />
          <span className="text-xs font-medium text-textMuted">{deal.company}</span>
        </div>
        <button className="text-textMuted opacity-0 group-hover:opacity-100 hover:text-text transition-all">
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>
      <h4 className="text-sm font-semibold text-text mb-3 line-clamp-2">{deal.title}</h4>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-teal font-semibold text-sm">
          <DollarSign className="w-3.5 h-3.5" />
          {formatCurrency(deal.value)}
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 text-[10px] text-textMuted bg-surfaceBright px-1.5 py-0.5 rounded-lg border border-border">
            <Clock className="w-3 h-3" />
            {deal.daysInStage}d
          </div>
          <div className="w-6 h-6 rounded-lg bg-primary/15 text-primary border border-primary/20 flex items-center justify-center text-[10px] font-bold">
            {deal.rep}
          </div>
        </div>
      </div>
    </div>
  );
}

function Column({ stage, deals, onDealClick }) {
  const { setNodeRef } = useDroppable({
    id: stage.id,
  });
  
  const totalValue = deals.reduce((sum, d) => sum + d.value, 0);
  
  return (
    <div className="flex flex-col w-72 flex-shrink-0">
      <div className="flex items-center justify-between mb-3 px-1">
        <h3 className="font-semibold text-text text-sm flex items-center gap-2">
          {stage.title}
          {stage.id === 'hold' && <span className="w-1.5 h-1.5 rounded-full bg-current text-amber" />}
          {stage.id === 'lost' && <span className="w-1.5 h-1.5 rounded-full bg-current text-rose" />}
        </h3>
        <span className="text-[10px] font-semibold bg-surfaceBright text-textMuted px-2 py-0.5 rounded-lg border border-border">
          {deals.length}
        </span>
      </div>
      <div className="text-xs text-textMuted mb-4 px-1">
        {deals.length} deals · {formatCurrency(totalValue)}
      </div>
      
      <div 
        ref={setNodeRef}
        className={cn(
          "flex-1 min-h-[500px]",
          stage.id === 'hold' ? "bg-amber/5 border border-amber/15 rounded-2xl p-2.5" :
          stage.id === 'lost' ? "bg-rose/5 border border-rose/15 rounded-2xl p-2.5" :
          "bg-surface/20 border border-border/60 rounded-2xl p-2.5"
        )}
      >
        <SortableContext items={deals.map(d => d.id)} strategy={verticalListSortingStrategy}>
          <div className="space-y-3 h-full min-h-[100px]">
            {deals.map(deal => (
              <SortableItem key={deal.id} id={deal.id} deal={deal} onClick={onDealClick} stage={stage.id} />
            ))}
          </div>
        </SortableContext>
      </div>
    </div>
  );
}

export default function Deals() {
  const [deals, setDeals] = useState(INITIAL_DEALS);
  const [activeId, setActiveId] = useState(null);
  
  const [selectedDeal, setSelectedDeal] = useState(null);
  const [isNewDealOpen, setIsNewDealOpen] = useState(false);
  const [newDealForm, setNewDealForm] = useState({ title: '', company: '', value: '', stage: 'prospecting', priority: 'Medium' });

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const columns = useMemo(() => {
    const cols = {};
    STAGES.forEach(s => cols[s.id] = []);
    deals.forEach(d => {
      if (cols[d.stage]) cols[d.stage].push(d);
    });
    return cols;
  }, [deals]);

  const handleDragStart = (event) => {
    setActiveId(event.active.id);
  };

  const handleDragOver = (event) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;

    const activeDeal = deals.find(d => d.id === activeId);
    const overDeal = deals.find(d => d.id === overId);
    
    let overStageId = overDeal ? overDeal.stage : over.id;
    if (!STAGES.find(s => s.id === overStageId)) return;

    if (activeDeal && activeDeal.stage !== overStageId) {
      setDeals(prev => {
        const newDeals = [...prev];
        const activeIndex = newDeals.findIndex(d => d.id === activeId);
        newDeals[activeIndex] = { ...newDeals[activeIndex], stage: overStageId };
        return newDeals;
      });
    }
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    setActiveId(null);
    
    if (!over) return;
    
    const activeId = active.id;
    const overId = over.id;

    if (activeId !== overId) {
      const activeDeal = deals.find(d => d.id === activeId);
      const overDeal = deals.find(d => d.id === overId);
      
      const overStageId = overDeal ? overDeal.stage : over.id;

      setDeals(prev => {
        const oldIndex = prev.findIndex(d => d.id === activeId);
        const activeItem = prev[oldIndex];
        
        const newDeals = [...prev];
        newDeals.splice(oldIndex, 1);
        
        let newIndex;
        if (overDeal) {
          newIndex = newDeals.findIndex(d => d.id === overId);
          newDeals.splice(newIndex, 0, { ...activeItem, stage: overStageId });
        } else {
          newDeals.push({ ...activeItem, stage: overStageId });
        }
        
        return newDeals;
      });
    }
  };

  const handleCreateDeal = (e) => {
    e.preventDefault();
    if (!newDealForm.title || !newDealForm.company || !newDealForm.value) return;
    
    const newDeal = {
      id: `d${deals.length + 1}_${Date.now()}`,
      title: newDealForm.title,
      company: newDealForm.company,
      value: parseFloat(newDealForm.value),
      stage: newDealForm.stage,
      priority: newDealForm.priority,
      rep: 'AK', // default rep
      daysInStage: 0,
      date: new Date().toISOString().split('T')[0]
    };
    
    setDeals([...deals, newDeal]);
    setIsNewDealOpen(false);
    setNewDealForm({ title: '', company: '', value: '', stage: 'prospecting', priority: 'Medium' });
  };

  const activeDeal = activeId ? deals.find(d => d.id === activeId) : null;

  return (
    <div className="p-6 h-full flex flex-col relative overflow-hidden">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-text tracking-tight">Deal Pipeline</h1>
          <p className="text-sm text-textMuted mt-1">Manage deals across all stages of your pipeline.</p>
        </div>
        <button 
          onClick={() => {
            setNewDealForm({ title: '', company: '', value: '', stage: 'prospecting', priority: 'Medium' });
            setIsNewDealOpen(true);
          }}
          className="px-4 py-2 bg-primary hover:bg-primaryHover text-white text-sm font-semibold rounded-xl transition-all duration-200 shadow-glow hover:shadow-none flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> New Deal
        </button>
      </div>

      <div className="flex-1 overflow-x-auto overflow-y-hidden pb-4">
        <DndContext 
          sensors={sensors} 
          collisionDetection={closestCorners} 
          onDragStart={handleDragStart} 
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
        >
          <div className="flex gap-6 h-full items-start">
            {STAGES.map(stage => (
              <SortableContext key={stage.id} id={stage.id} items={columns[stage.id].map(d=>d.id)} strategy={verticalListSortingStrategy}>
                <div id={stage.id} className="h-full">
                  <Column stage={stage} deals={columns[stage.id]} onDealClick={setSelectedDeal} />
                </div>
              </SortableContext>
            ))}
          </div>

          <DragOverlay dropAnimation={{ sideEffects: defaultDropAnimationSideEffects({ styles: { active: { opacity: '0.4' } } }) }}>
            {activeDeal ? (
              <div className={cn(
                "bg-surface border rounded-xl p-4 shadow-2xl rotate-2 opacity-90 w-72",
                activeDeal.stage === 'hold' ? "border-amber/25 bg-amber/5" :
                activeDeal.stage === 'lost' ? "border-rose/20 bg-rose/5 opacity-70" :
                "border-primary"
              )}>
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <div className={cn("w-2 h-2 rounded-full", PRIORITY_COLORS[activeDeal.priority])} />
                    <span className="text-xs font-medium text-textMuted">{activeDeal.company}</span>
                  </div>
                </div>
                <h4 className="text-sm font-semibold text-text mb-3">{activeDeal.title}</h4>
                <div className="flex items-center justify-between">
                  <div className="text-teal font-semibold text-sm">{formatCurrency(activeDeal.value)}</div>
                  <div className="w-6 h-6 rounded-lg bg-primary/15 text-primary border border-primary/20 flex items-center justify-center text-[10px] font-bold">
                    {activeDeal.rep}
                  </div>
                </div>
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      </div>

      {/* Detail Drawer */}
      {selectedDeal && (
        <>
          <div className="absolute inset-0 bg-black/40 z-30" onClick={() => setSelectedDeal(null)} />
          <div className="absolute top-0 right-0 bottom-0 w-full max-w-lg bg-background border-l border-border z-40 flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">
            <div className="p-5 border-b border-border flex items-center justify-between sticky top-0 bg-background z-10">
              <h2 className="text-lg font-bold text-text">Deal Details</h2>
              <button onClick={() => setSelectedDeal(null)} className="p-1 rounded-md text-textMuted hover:bg-surfaceHover hover:text-text transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              <div>
                <h3 className="text-xl font-bold text-text">{selectedDeal.title}</h3>
                <div className="flex items-center gap-3 mt-3">
                  <span className="bg-surfaceBright border border-borderBright text-text rounded-lg px-2.5 py-1 text-xs font-medium">
                    {STAGES.find(s => s.id === selectedDeal.stage)?.title}
                  </span>
                  <span className="text-lg text-teal font-semibold">{formatCurrency(selectedDeal.value)}</span>
                </div>
              </div>

              <div className="bg-surface rounded-2xl p-4 border border-border grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-textMuted block mb-1">Company</label>
                  <div className="flex items-center gap-2 text-sm text-text font-medium">
                    <Building className="w-4 h-4 text-textMuted" /> {selectedDeal.company}
                  </div>
                </div>
                <div>
                  <label className="text-xs text-textMuted block mb-1">Priority</label>
                  <div className="flex items-center gap-2 text-sm text-text font-medium">
                    <div className={cn("w-2 h-2 rounded-full", PRIORITY_COLORS[selectedDeal.priority])} /> {selectedDeal.priority}
                  </div>
                </div>
                <div>
                  <label className="text-xs text-textMuted block mb-1">Close Date</label>
                  <div className="flex items-center gap-2 text-sm text-text font-medium">
                    <Calendar className="w-4 h-4 text-textMuted" /> {selectedDeal.date}
                  </div>
                </div>
                <div>
                  <label className="text-xs text-textMuted block mb-1">Assigned Rep</label>
                  <div className="flex items-center gap-2 text-sm text-text font-medium">
                    <div className="w-5 h-5 rounded-lg bg-primary/15 text-primary border border-primary/20 flex items-center justify-center text-[10px] font-bold">
                      {selectedDeal.rep}
                    </div>
                    {selectedDeal.rep === 'AK' ? 'Alex Kim' : selectedDeal.rep === 'MG' ? 'Maria Garcia' : 'David Lee'}
                  </div>
                </div>
              </div>

              {/* AI Meeting Summary Placeholder */}
              <AIMeetingSummary />

              {/* Stage History */}
              <div>
                <h4 className="text-xs font-semibold text-textMuted uppercase tracking-wider mb-4">Stage History</h4>
                <div className="relative pl-3 space-y-4">
                  <div className="absolute left-[11px] top-2 bottom-2 w-px bg-border"></div>
                  <div className="relative flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-emerald/20 flex items-center justify-center z-10 border-4 border-background">
                      <CheckCircle className="w-3 h-3 text-emerald" />
                    </div>
                    <div>
                      <p className="text-sm text-text font-medium">Moved to {STAGES.find(s => s.id === selectedDeal.stage)?.title}</p>
                      <p className="text-xs text-textMuted">{selectedDeal.daysInStage} days ago</p>
                    </div>
                  </div>
                  <div className="relative flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-surfaceHover flex items-center justify-center z-10 border-4 border-background">
                      <div className="w-2 h-2 rounded-full bg-textMuted" />
                    </div>
                    <div>
                      <p className="text-sm text-textMuted font-medium">Deal Created</p>
                      <p className="text-xs text-textMuted">Nov 1, 2023</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Notes */}
              <div>
                <h4 className="text-xs font-semibold text-textMuted uppercase tracking-wider mb-3">Next Action / Notes</h4>
                <textarea 
                  className="w-full bg-surfaceBright border border-border rounded-xl p-3 text-sm text-text focus:outline-none min-h-[100px] resize-none"
                  placeholder="E.g. Follow up with VP of Engineering next Tuesday..."
                ></textarea>
                <div className="flex justify-end mt-2">
                  <button className="text-sm text-primary hover:text-primaryHover font-medium">Save Note</button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* New Deal Modal */}
      {isNewDealOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsNewDealOpen(false)}></div>
          <div className="bg-surface border border-border rounded-2xl shadow-2xl w-full max-w-lg z-10 flex flex-col">
            <div className="flex items-center justify-between p-5 border-b border-border">
              <h2 className="text-lg font-bold text-text">Create New Deal</h2>
              <button onClick={() => setIsNewDealOpen(false)} className="p-1 rounded-md text-textMuted hover:bg-surfaceHover hover:text-text transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleCreateDeal} className="p-5 space-y-4">
              <div>
                <label className="block text-sm font-medium text-textMuted mb-1">Deal Name</label>
                <input required type="text" value={newDealForm.title} onChange={e => setNewDealForm({...newDealForm, title: e.target.value})} className="w-full bg-surfaceBright border border-border rounded-xl px-3 py-2 text-sm text-text focus:outline-none" placeholder="e.g. Acme Corp Enterprise License" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-textMuted mb-1">Company</label>
                  <input required type="text" value={newDealForm.company} onChange={e => setNewDealForm({...newDealForm, company: e.target.value})} className="w-full bg-surfaceBright border border-border rounded-xl px-3 py-2 text-sm text-text focus:outline-none" placeholder="Acme Corp" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-textMuted mb-1">Amount ($)</label>
                  <input required type="number" value={newDealForm.value} onChange={e => setNewDealForm({...newDealForm, value: e.target.value})} className="w-full bg-surfaceBright border border-border rounded-xl px-3 py-2 text-sm text-text focus:outline-none" placeholder="50000" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-textMuted mb-1">Stage</label>
                  <select value={newDealForm.stage} onChange={e => setNewDealForm({...newDealForm, stage: e.target.value})} className="w-full bg-surfaceBright border border-border rounded-xl px-3 py-2 text-sm text-text focus:outline-none cursor-pointer">
                    <option value="prospecting">Prospecting</option>
                    <option value="qualified">Qualified</option>
                    <option value="proposal">Proposal Sent</option>
                    <option value="negotiation">Negotiation</option>
                    <option value="won">Closed Won</option>
                    <option value="hold">On Hold</option>
                    <option value="lost">Closed Lost</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-textMuted mb-1">Priority</label>
                  <select value={newDealForm.priority} onChange={e => setNewDealForm({...newDealForm, priority: e.target.value})} className="w-full bg-surfaceBright border border-border rounded-xl px-3 py-2 text-sm text-text focus:outline-none cursor-pointer">
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
              </div>
              <div className="pt-4 flex justify-end gap-3 mt-4 border-t border-border pt-5">
                <button type="button" onClick={() => setIsNewDealOpen(false)} className="px-4 py-2 text-sm font-medium text-textMuted hover:text-text transition-colors">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-primary hover:bg-primaryHover text-white text-sm font-semibold rounded-xl transition-all duration-200 shadow-glow hover:shadow-none">Create Deal</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
