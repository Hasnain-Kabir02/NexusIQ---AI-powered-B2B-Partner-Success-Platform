import React, { useState, useMemo } from 'react';
import { 
  Search, Filter, Plus, X, ChevronDown, ChevronUp, 
  MoreVertical, Mail, Phone, Building, Calendar, 
  Clock, CheckCircle, XCircle, ArrowRight, Users
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import AIQualificationScore from '../components/AIQualificationScore';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Mock Data
const INITIAL_LEADS = [
  { id: 1, company: 'Acme Corp', contact: 'John Smith', email: 'john@acme.com', phone: '555-0101', source: 'Website', status: 'New', assignedTo: 'Alex Kim', dateAdded: '2023-10-20T10:00:00Z', notes: '' },
  { id: 2, company: 'TechVista Solutions', contact: 'Sarah Jenkins', email: 'sarah@techvista.io', phone: '555-0102', source: 'Referral', status: 'Qualified', assignedTo: 'Maria Garcia', dateAdded: '2023-10-18T14:30:00Z', notes: 'Very interested in enterprise plan.' },
  { id: 3, company: 'GlobalSys', contact: 'Michael Chen', email: 'm.chen@globalsys.net', phone: '555-0103', source: 'Outbound', status: 'Contacted', assignedTo: 'Alex Kim', dateAdded: '2023-10-21T09:15:00Z', notes: 'Left voicemail.' },
  { id: 4, company: 'CloudPeak', contact: 'Emma Watson', email: 'emma@cloudpeak.com', phone: '555-0104', source: 'Event', status: 'New', assignedTo: 'David Lee', dateAdded: '2023-10-22T11:45:00Z', notes: '' },
  { id: 5, company: 'NexusLink', contact: 'James Wilson', email: 'jwilson@nexuslink.co', phone: '555-0105', source: 'Website', status: 'Disqualified', assignedTo: 'Maria Garcia', dateAdded: '2023-10-15T16:20:00Z', notes: 'Too small budget right now.' },
  { id: 6, company: 'BrightPath Ltd', contact: 'Olivia Taylor', email: 'olivia.t@brightpath.co.uk', phone: '555-0106', source: 'LinkedIn', status: 'New', assignedTo: 'Alex Kim', dateAdded: '2023-10-23T08:30:00Z', notes: '' },
  { id: 7, company: 'Starlight Tech', contact: 'William Brown', email: 'will@starlight.tech', phone: '555-0107', source: 'Referral', status: 'Contacted', assignedTo: 'David Lee', dateAdded: '2023-10-19T13:10:00Z', notes: 'Scheduled demo for next week.' },
  { id: 8, company: 'DataStream', contact: 'Sophia Martinez', email: 'smartinez@datastream.io', phone: '555-0108', source: 'Website', status: 'Qualified', assignedTo: 'Maria Garcia', dateAdded: '2023-10-17T10:45:00Z', notes: 'Budget approved.' },
  { id: 9, company: 'Innovate AI', contact: 'Liam Johnson', email: 'liam@innovate.ai', phone: '555-0109', source: 'Outbound', status: 'Contacted', assignedTo: 'Alex Kim', dateAdded: '2023-10-20T15:00:00Z', notes: 'Needs technical review.' },
  { id: 10, company: 'BlueOcean', contact: 'Isabella Davis', email: 'idavis@blueocean.com', phone: '555-0110', source: 'Event', status: 'Disqualified', assignedTo: 'David Lee', dateAdded: '2023-10-14T09:20:00Z', notes: 'Competitor employee.' },
  { id: 11, company: 'Quantum Computing', contact: 'Noah Miller', email: 'noah@quantum.comp', phone: '555-0111', source: 'Website', status: 'New', assignedTo: 'Maria Garcia', dateAdded: '2023-10-24T11:00:00Z', notes: '' },
  { id: 12, company: 'Vertex Dynamics', contact: 'Mia Wilson', email: 'mwilson@vertex.co', phone: '555-0112', source: 'LinkedIn', status: 'Qualified', assignedTo: 'Alex Kim', dateAdded: '2023-10-16T14:15:00Z', notes: 'Sending MSA.' },
  { id: 13, company: 'Zenith Corp', contact: 'Lucas Moore', email: 'lucas@zenithcorp.net', phone: '555-0113', source: 'Referral', status: 'Contacted', assignedTo: 'David Lee', dateAdded: '2023-10-21T10:30:00Z', notes: 'Waiting for their IT lead.' },
  { id: 14, company: 'Pinnacle Systems', contact: 'Charlotte Taylor', email: 'charlotte@pinnacle.sys', phone: '555-0114', source: 'Website', status: 'New', assignedTo: 'Maria Garcia', dateAdded: '2023-10-23T16:45:00Z', notes: '' },
  { id: 15, company: 'Apex Innovations', contact: 'Ethan Anderson', email: 'eanderson@apex.io', phone: '555-0115', source: 'Outbound', status: 'Disqualified', assignedTo: 'Alex Kim', dateAdded: '2023-10-12T08:50:00Z', notes: 'Not a good fit.' },
  { id: 16, company: 'Summit Partners', contact: 'Amelia Thomas', email: 'athomas@summit.co', phone: '555-0116', source: 'Event', status: 'Qualified', assignedTo: 'David Lee', dateAdded: '2023-10-18T11:20:00Z', notes: 'Ready to sign.' },
  { id: 17, company: 'Crest Solutions', contact: 'Alexander Jackson', email: 'ajackson@crest.com', phone: '555-0117', source: 'Website', status: 'Contacted', assignedTo: 'Maria Garcia', dateAdded: '2023-10-22T09:40:00Z', notes: 'Follow up on Monday.' },
  { id: 18, company: 'Elevate Tech', contact: 'Harper White', email: 'harper@elevate.tech', phone: '555-0118', source: 'LinkedIn', status: 'New', assignedTo: 'Alex Kim', dateAdded: '2023-10-24T14:10:00Z', notes: '' },
  { id: 19, company: 'Nova Industries', contact: 'Benjamin Harris', email: 'bharris@nova.ind', phone: '555-0119', source: 'Referral', status: 'Qualified', assignedTo: 'David Lee', dateAdded: '2023-10-17T15:30:00Z', notes: 'Negotiating discount.' },
  { id: 20, company: 'Horizon Apps', contact: 'Evelyn Martin', email: 'evelyn@horizon.app', phone: '555-0120', source: 'Website', status: 'Contacted', assignedTo: 'Maria Garcia', dateAdded: '2023-10-19T10:05:00Z', notes: 'Demo went well.' },
];

const STATUS_COLORS = {
  'New': 'bg-primary/10 text-primary border-primary/20 rounded-lg',
  'Contacted': 'bg-amber/10 text-amber border-amber/20 rounded-lg',
  'Qualified': 'bg-teal/10 text-teal border-teal/20 rounded-lg',
  'Disqualified': 'bg-rose/10 text-rose border-rose/20 rounded-lg',
};

const MOCK_ACTIVITIES = [
  { id: 1, type: 'email', title: 'Email Sent: Welcome to NexusIQ', date: '2 hours ago', icon: Mail, color: 'text-primary', bg: 'bg-primary/10' },
  { id: 2, type: 'call', title: 'Discovery Call Booked', date: 'Yesterday', icon: Phone, color: 'text-teal', bg: 'bg-teal/10' },
  { id: 3, type: 'system', title: 'Lead Created via Website', date: '3 days ago', icon: Clock, color: 'text-textMuted', bg: 'bg-surfaceHover' },
];

export default function Leads() {
  const [leads, setLeads] = useState(INITIAL_LEADS);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [repFilter, setRepFilter] = useState('All');
  const [sortConfig, setSortConfig] = useState({ key: 'dateAdded', direction: 'desc' });
  
  const [selectedLead, setSelectedLead] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newLeadForm, setNewLeadForm] = useState({ company: '', contact: '', email: '', phone: '', source: 'Website', notes: '' });

  // Filtering & Sorting
  const filteredAndSortedLeads = useMemo(() => {
    let result = leads.filter(lead => {
      const matchesSearch = lead.company.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            lead.contact.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'All' || lead.status === statusFilter;
      const matchesRep = repFilter === 'All' || lead.assignedTo === repFilter;
      return matchesSearch && matchesStatus && matchesRep;
    });

    result.sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1;
      if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [leads, searchQuery, statusFilter, repFilter, sortConfig]);

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleAddLead = (e) => {
    e.preventDefault();
    const newLead = {
      ...newLeadForm,
      id: leads.length + 1,
      status: 'New',
      assignedTo: 'Alex Kim', // Default assigned
      dateAdded: new Date().toISOString(),
    };
    setLeads([newLead, ...leads]);
    setIsAddModalOpen(false);
    setNewLeadForm({ company: '', contact: '', email: '', phone: '', source: 'Website', notes: '' });
  };

  const handleUpdateStatus = (id, newStatus) => {
    setLeads(leads.map(l => l.id === id ? { ...l, status: newStatus } : l));
    if (selectedLead && selectedLead.id === id) {
      setSelectedLead({ ...selectedLead, status: newStatus });
    }
  };

  return (
    <div className="p-6 h-full flex flex-col relative overflow-hidden">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text tracking-tight mb-1">Leads</h1>
          <p className="text-sm text-textMuted">Manage and track your inbound and outbound prospects.</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="px-4 py-2 bg-primary hover:bg-primaryHover text-white text-sm font-semibold rounded-xl transition-all duration-200 shadow-glow hover:shadow-none flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Add Lead
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-4 mb-6 bg-surface border border-border rounded-2xl p-4">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-textMuted absolute left-3 top-1/2 -translate-y-1/2" />
          <input 
            type="text" 
            placeholder="Search company or contact..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-surfaceBright border border-border rounded-xl pl-9 pr-3 py-2 text-sm text-text focus:outline-none focus:border-primary transition-colors"
          />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-textMuted" />
            <select 
              value={statusFilter} 
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-surfaceBright border border-border rounded-xl px-3 py-2 text-sm text-text focus:outline-none focus:border-primary cursor-pointer"
            >
              <option value="All">All Statuses</option>
              <option value="New">New</option>
              <option value="Contacted">Contacted</option>
              <option value="Qualified">Qualified</option>
              <option value="Disqualified">Disqualified</option>
            </select>
          </div>
          <select 
            value={repFilter} 
            onChange={(e) => setRepFilter(e.target.value)}
            className="bg-surfaceBright border border-border rounded-xl px-3 py-2 text-sm text-text focus:outline-none focus:border-primary cursor-pointer"
          >
            <option value="All">All Reps</option>
            <option value="Alex Kim">Alex Kim</option>
            <option value="Maria Garcia">Maria Garcia</option>
            <option value="David Lee">David Lee</option>
          </select>
          <select className="bg-surfaceBright border border-border rounded-xl px-3 py-2 text-sm text-text focus:outline-none focus:border-primary cursor-pointer">
            <option>All Time</option>
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
            <option>This Quarter</option>
          </select>
        </div>
      </div>

      {/* Data Table */}
      <div className="flex-1 overflow-auto bg-surface border border-border rounded-2xl shadow-card relative">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="sticky top-0 bg-background text-[10px] uppercase tracking-widest text-textFaint font-semibold z-10 border-b border-border">
            <tr>
              {['Company', 'Contact Name', 'Source', 'Status', 'Assigned To', 'Date Added'].map((col) => {
                const key = col === 'Contact Name' ? 'contact' : col.replace(' ', '').replace('Added', 'Added').toLowerCase();
                const actualKey = col === 'Date Added' ? 'dateAdded' : col === 'Assigned To' ? 'assignedTo' : key;
                return (
                  <th key={col} className="px-4 py-3 cursor-pointer hover:text-text transition-colors" onClick={() => handleSort(actualKey)}>
                    <div className="flex items-center gap-1">
                      {col}
                      {sortConfig.key === actualKey && (
                        sortConfig.direction === 'asc' ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />
                      )}
                    </div>
                  </th>
                );
              })}
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filteredAndSortedLeads.length > 0 ? filteredAndSortedLeads.map((lead) => (
              <tr 
                key={lead.id} 
                className="hover:bg-surfaceHover transition-colors cursor-pointer"
                onClick={() => setSelectedLead(lead)}
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-surfaceBright border border-border flex items-center justify-center text-textMuted flex-shrink-0">
                      <Building className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-medium text-text">{lead.company}</div>
                      <div className="text-xs text-textMuted">{lead.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-text">{lead.contact}</td>
                <td className="px-4 py-3 text-textMuted">{lead.source}</td>
                <td className="px-4 py-3">
                  <span className={cn("px-2.5 py-1 text-xs font-medium border", STATUS_COLORS[lead.status])}>
                    {lead.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-textMuted">{lead.assignedTo}</td>
                <td className="px-4 py-3 text-textMuted">
                  {new Date(lead.dateAdded).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </td>
                <td className="px-4 py-3 text-right">
                  <button className="p-1 rounded-md text-textMuted hover:bg-surfaceHover hover:text-text transition-colors" onClick={(e) => { e.stopPropagation(); }}>
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan="7" className="px-4 py-12 text-center text-textMuted">
                  No leads found matching your criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Slide-over Drawer */}
      {selectedLead && (
        <>
          <div className="absolute inset-0 bg-black/40 z-30" onClick={() => setSelectedLead(null)} />
          <div className="absolute top-0 right-0 bottom-0 w-full max-w-md bg-background border-l border-border z-40 flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">
            <div className="p-5 border-b border-border flex items-center justify-between sticky top-0 bg-background z-10">
              <h2 className="text-lg font-bold text-text">Lead Details</h2>
              <button onClick={() => setSelectedLead(null)} className="p-1 rounded-md text-textMuted hover:bg-surfaceHover hover:text-text transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              {/* Lead Header */}
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-bold text-text">{selectedLead.company}</h3>
                  <div className="flex items-center gap-2 mt-2">
                    <span className={cn("px-2.5 py-1 text-xs font-medium border", STATUS_COLORS[selectedLead.status])}>
                      {selectedLead.status}
                    </span>
                    <span className="text-sm text-textMuted">Added {new Date(selectedLead.dateAdded).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              <AIQualificationScore lead={selectedLead} />

              {/* Contact Info */}
              <div className="bg-surface rounded-2xl p-4 border border-border space-y-3">
                <h4 className="text-xs font-semibold text-textMuted uppercase tracking-wider mb-2">Contact Info</h4>
                <div className="flex items-center gap-3 text-sm">
                  <Users className="w-4 h-4 text-textMuted" />
                  <span className="text-text">{selectedLead.contact}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="w-4 h-4 text-textMuted" />
                  <a href={`mailto:${selectedLead.email}`} className="text-primary hover:underline">{selectedLead.email}</a>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Phone className="w-4 h-4 text-textMuted" />
                  <span className="text-text">{selectedLead.phone}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={() => handleUpdateStatus(selectedLead.id, 'Qualified')}
                  className="flex items-center justify-center gap-2 bg-tealMuted hover:bg-teal/15 text-teal border border-teal/20 rounded-xl py-2 text-sm font-medium transition-colors"
                >
                  <CheckCircle className="w-4 h-4" /> Qualify
                </button>
                <button 
                  onClick={() => handleUpdateStatus(selectedLead.id, 'Disqualified')}
                  className="flex items-center justify-center gap-2 bg-roseMuted hover:bg-rose/15 text-rose border border-rose/20 rounded-xl py-2 text-sm font-medium transition-colors"
                >
                  <XCircle className="w-4 h-4" /> Disqualify
                </button>
                <button className="col-span-2 flex items-center justify-center gap-2 bg-primary hover:bg-primaryHover text-white rounded-xl py-2.5 text-sm font-semibold transition-colors shadow-glow hover:shadow-none">
                  <ArrowRight className="w-4 h-4" /> Convert to Deal
                </button>
              </div>

              {/* Notes */}
              <div>
                <h4 className="text-xs font-semibold text-textMuted uppercase tracking-wider mb-3">Notes</h4>
                <textarea 
                  className="w-full bg-surfaceBright border border-border rounded-xl p-3 text-sm text-text focus:outline-none min-h-[100px] resize-none"
                  placeholder="Add notes about this lead..."
                  defaultValue={selectedLead.notes}
                ></textarea>
                <div className="flex justify-end mt-2">
                  <button className="text-sm text-primary hover:text-primaryHover font-medium">Save Notes</button>
                </div>
              </div>

              {/* Activity Timeline */}
              <div>
                <h4 className="text-xs font-semibold text-textMuted uppercase tracking-wider mb-4">Activity Timeline</h4>
                <div className="relative pl-3 space-y-6">
                  <div className="absolute left-[21px] top-2 bottom-0 w-px bg-border"></div>
                  {MOCK_ACTIVITIES.map((activity) => (
                    <div key={activity.id} className="relative flex items-start group">
                      <div className={`w-9 h-9 rounded-full flex items-center justify-center z-10 flex-shrink-0 border-2 border-background ${activity.bg} ${activity.color}`}>
                        <activity.icon className="w-4 h-4" />
                      </div>
                      <div className="ml-4 pt-0.5 flex-1">
                        <p className="text-sm font-medium text-text transition-colors">
                          {activity.title}
                        </p>
                        <p className="text-xs text-textMuted mt-1">{activity.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Add Lead Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsAddModalOpen(false)}></div>
          <div className="bg-surface border border-border rounded-2xl shadow-2xl w-full max-w-lg z-10 flex flex-col max-h-[90vh]">
            <div className="flex items-center justify-between p-5 border-b border-border sticky top-0 bg-surface rounded-t-2xl">
              <h2 className="text-lg font-bold text-text">Add New Lead</h2>
              <button onClick={() => setIsAddModalOpen(false)} className="p-1 rounded-md text-textMuted hover:bg-surfaceHover hover:text-text transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleAddLead} className="p-5 space-y-4 overflow-y-auto">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-textMuted mb-1">Company Name</label>
                  <input required type="text" value={newLeadForm.company} onChange={e => setNewLeadForm({...newLeadForm, company: e.target.value})} className="w-full bg-surfaceBright border border-border rounded-xl px-3 py-2 text-sm text-text focus:outline-none" placeholder="e.g. Acme Corp" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-textMuted mb-1">Contact Name</label>
                  <input required type="text" value={newLeadForm.contact} onChange={e => setNewLeadForm({...newLeadForm, contact: e.target.value})} className="w-full bg-surfaceBright border border-border rounded-xl px-3 py-2 text-sm text-text focus:outline-none" placeholder="e.g. John Doe" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-textMuted mb-1">Email</label>
                    <input required type="email" value={newLeadForm.email} onChange={e => setNewLeadForm({...newLeadForm, email: e.target.value})} className="w-full bg-surfaceBright border border-border rounded-xl px-3 py-2 text-sm text-text focus:outline-none" placeholder="john@example.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-textMuted mb-1">Phone</label>
                    <input type="tel" value={newLeadForm.phone} onChange={e => setNewLeadForm({...newLeadForm, phone: e.target.value})} className="w-full bg-surfaceBright border border-border rounded-xl px-3 py-2 text-sm text-text focus:outline-none" placeholder="555-0123" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-textMuted mb-1">Lead Source</label>
                  <select value={newLeadForm.source} onChange={e => setNewLeadForm({...newLeadForm, source: e.target.value})} className="w-full bg-surfaceBright border border-border rounded-xl px-3 py-2 text-sm text-text focus:outline-none cursor-pointer">
                    <option>Website</option>
                    <option>Referral</option>
                    <option>Outbound</option>
                    <option>LinkedIn</option>
                    <option>Event</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-textMuted mb-1">Notes</label>
                  <textarea value={newLeadForm.notes} onChange={e => setNewLeadForm({...newLeadForm, notes: e.target.value})} className="w-full bg-surfaceBright border border-border rounded-xl px-3 py-2 text-sm text-text focus:outline-none resize-none h-24" placeholder="Any initial notes..."></textarea>
                </div>
              </div>
              <div className="pt-4 flex justify-end gap-3 mt-4">
                <button type="button" onClick={() => setIsAddModalOpen(false)} className="px-4 py-2 text-sm font-medium text-textMuted hover:text-text transition-colors">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-primary hover:bg-primaryHover text-white text-sm font-semibold rounded-xl transition-all duration-200 shadow-glow hover:shadow-none">Save Lead</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
