import { useState } from 'react';
import { ClipboardList, Calendar, Clock, CheckCircle, XCircle, AlertCircle, Building2, ChevronRight, Plus, Mail, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { UserProfile } from '../types';

interface ApplicationTrackerProps {
  profile: UserProfile | null;
}

type Status = 'wishlist' | 'applied' | 'interview' | 'offer' | 'rejected';

interface Application {
  id: number;
  company: string;
  position: string;
  status: Status;
  dateApplied: string;
  lastUpdate: string;
  nextAction?: string;
  notes?: string;
}

const demoApplications: Application[] = [
  {
    id: 1,
    company: "TechCorp Inc.",
    position: "Staff Engineer",
    status: 'interview',
    dateApplied: "2024-01-15",
    lastUpdate: "2024-01-18",
    nextAction: "Technical interview round 2",
    notes: "Great initial call with hiring manager"
  },
  {
    id: 2,
    company: "InnovateLabs",
    position: "Principal Developer",
    status: 'applied',
    dateApplied: "2024-01-20",
    lastUpdate: "2024-01-20",
    nextAction: "Follow up in 3 days"
  },
  {
    id: 3,
    company: "StartupXYZ",
    position: "Tech Lead",
    status: 'wishlist',
    dateApplied: "",
    lastUpdate: "2024-01-10",
    nextAction: "Submit application"
  },
  {
    id: 4,
    company: "Enterprise Solutions",
    position: "Senior Full-Stack Engineer",
    status: 'rejected',
    dateApplied: "2024-01-05",
    lastUpdate: "2024-01-12",
    notes: "Went with another candidate"
  },
  {
    id: 5,
    company: "CloudTech",
    position: "Solutions Architect",
    status: 'offer',
    dateApplied: "2024-01-08",
    lastUpdate: "2024-01-22",
    nextAction: "Respond to offer by Friday"
  },
];

export function ApplicationTracker({ profile }: ApplicationTrackerProps) {
  const [applications, setApplications] = useState<Application[]>(demoApplications);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newApp, setNewApp] = useState({ company: '', position: '' });

  const getStatusColor = (status: Status) => {
    switch (status) {
      case 'wishlist': return 'bg-slate-100 text-slate-600';
      case 'applied': return 'bg-blue-100 text-blue-700';
      case 'interview': return 'bg-warning/20 text-warning';
      case 'offer': return 'bg-success/20 text-success';
      case 'rejected': return 'bg-red-100 text-red-600';
    }
  };

  const getStatusIcon = (status: Status) => {
    switch (status) {
      case 'wishlist': return <Calendar className="w-4 h-4" />;
      case 'applied': return <Mail className="w-4 h-4" />;
      case 'interview': return <Clock className="w-4 h-4" />;
      case 'offer': return <CheckCircle className="w-4 h-4" />;
      case 'rejected': return <XCircle className="w-4 h-4" />;
    }
  };

  const getStatusLabel = (status: Status) => {
    switch (status) {
      case 'wishlist': return 'Wishlist';
      case 'applied': return 'Applied';
      case 'interview': return 'Interview';
      case 'offer': return 'Offer';
      case 'rejected': return 'Rejected';
    }
  };

  const updateStatus = (id: number, newStatus: Status) => {
    setApplications(apps => apps.map(app => 
      app.id === id 
        ? { ...app, status: newStatus, lastUpdate: new Date().toISOString().split('T')[0] }
        : app
    ));
  };

  const addApplication = () => {
    if (newApp.company && newApp.position) {
      const app: Application = {
        id: Date.now(),
        company: newApp.company,
        position: newApp.position,
        status: 'wishlist',
        dateApplied: '',
        lastUpdate: new Date().toISOString().split('T')[0],
        nextAction: 'Submit application'
      };
      setApplications([...applications, app]);
      setNewApp({ company: '', position: '' });
      setShowAddForm(false);
    }
  };

  const getStats = () => {
    return {
      total: applications.length,
      wishlist: applications.filter(a => a.status === 'wishlist').length,
      applied: applications.filter(a => a.status === 'applied').length,
      interview: applications.filter(a => a.status === 'interview').length,
      offer: applications.filter(a => a.status === 'offer').length,
    };
  };

  const stats = getStats();

  const groupedApplications = applications.reduce((acc, app) => {
    const status = app.status;
    if (!acc[status]) acc[status] = [];
    acc[status].push(app);
    return acc;
  }, {} as Record<Status, Application[]>);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">Application Tracker</h2>
          <p className="text-sm text-text-sub mt-1">Track all your job applications in one place</p>
        </div>
        <button 
          onClick={() => setShowAddForm(true)}
          className="flex items-center gap-2 px-4 py-2 bg-accent text-white rounded-lg font-medium text-sm hover:bg-accent/90 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Application
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <div className="card text-center">
          <div className="text-2xl font-black text-accent">{stats.total}</div>
          <div className="text-[10px] uppercase font-semibold text-text-sub tracking-wider">Total</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-black text-slate-600">{stats.wishlist}</div>
          <div className="text-[10px] uppercase font-semibold text-text-sub tracking-wider">Wishlist</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-black text-blue-600">{stats.applied}</div>
          <div className="text-[10px] uppercase font-semibold text-text-sub tracking-wider">Applied</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-black text-warning">{stats.interview}</div>
          <div className="text-[10px] uppercase font-semibold text-text-sub tracking-wider">Interview</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-black text-success">{stats.offer}</div>
          <div className="text-[10px] uppercase font-semibold text-text-sub tracking-wider">Offers</div>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {(Object.keys(groupedApplications) as Status[]).map((status) => (
          <div key={status} className="space-y-3">
            <div className={`flex items-center justify-between px-3 py-2 rounded-lg ${getStatusColor(status)}`}>
              <div className="flex items-center gap-2">
                {getStatusIcon(status)}
                <span className="text-xs font-bold uppercase">{getStatusLabel(status)}</span>
              </div>
              <span className="text-xs font-black">{groupedApplications[status]?.length || 0}</span>
            </div>
            
            <div className="space-y-2">
              {groupedApplications[status]?.map(app => (
                <motion.div
                  key={app.id}
                  layout
                  className="card p-3 cursor-pointer hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Building2 className="w-4 h-4 text-slate-400" />
                    <span className="text-sm font-bold truncate">{app.company}</span>
                  </div>
                  <p className="text-xs text-text-sub mb-2">{app.position}</p>
                  
                  {app.nextAction && (
                    <div className="text-xs bg-accent/10 text-accent px-2 py-1 rounded mb-2">
                      {app.nextAction}
                    </div>
                  )}
                  
                  {app.notes && (
                    <p className="text-xs text-text-sub italic mb-2 line-clamp-2">"{app.notes}"</p>
                  )}
                  
                  <div className="flex items-center justify-between text-[10px] text-text-sub">
                    <span>{app.dateApplied || 'Not applied'}</span>
                    <span>Updated: {app.lastUpdate}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Add Form Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl max-w-md w-full p-6"
          >
            <h3 className="text-lg font-bold mb-4">Add New Application</h3>
            
            <div className="space-y-4 mb-6">
              <div>
                <label className="text-xs font-semibold text-text-sub uppercase tracking-wider">Company</label>
                <input
                  type="text"
                  value={newApp.company}
                  onChange={(e) => setNewApp({ ...newApp, company: e.target.value })}
                  placeholder="Enter company name"
                  className="w-full mt-1 px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-text-sub uppercase tracking-wider">Position</label>
                <input
                  type="text"
                  value={newApp.position}
                  onChange={(e) => setNewApp({ ...newApp, position: e.target.value })}
                  placeholder="Enter position title"
                  className="w-full mt-1 px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowAddForm(false)}
                className="flex-1 py-2 border border-border rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={addApplication}
                className="flex-1 py-2 bg-accent text-white rounded-lg text-sm font-bold hover:bg-accent/90 transition-colors"
              >
                Add to Wishlist
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
