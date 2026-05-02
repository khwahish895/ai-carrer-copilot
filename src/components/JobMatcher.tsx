import { useState } from 'react';
import { Briefcase, Search, MapPin, DollarSign, Clock, Building2, ChevronRight, Filter, Star, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { UserProfile } from '../types';

interface JobMatcherProps {
  profile: UserProfile | null;
}

// Sample job listings for demo
const sampleJobs = [
  {
    id: 1,
    title: "Staff Engineer",
    company: "TechCorp Inc.",
    location: "San Francisco, CA",
    salary: "$180k - $250k",
    type: "Full-time",
    matchScore: 92,
    posted: "2 days ago",
    tags: ["React", "TypeScript", "System Design"],
    description: "Lead technical initiatives and mentor engineering teams"
  },
  {
    id: 2,
    title: "Principal Developer",
    company: "InnovateLabs",
    location: "Remote",
    salary: "$160k - $220k",
    type: "Full-time",
    matchScore: 88,
    posted: "1 day ago",
    tags: ["Node.js", "AWS", "PostgreSQL"],
    description: "Design and implement scalable microservices"
  },
  {
    id: 3,
    title: "Tech Lead",
    company: "StartupXYZ",
    location: "New York, NY",
    salary: "$150k - $200k",
    type: "Full-time",
    matchScore: 85,
    posted: "3 days ago",
    tags: ["React", "Python", "Team Leadership"],
    description: "Lead a team of 5-8 developers"
  },
  {
    id: 4,
    title: "Senior Full-Stack Engineer",
    company: "Enterprise Solutions",
    location: "Austin, TX",
    salary: "$140k - $180k",
    type: "Full-time",
    matchScore: 82,
    posted: "5 days ago",
    tags: ["React", "Node.js", "PostgreSQL"],
    description: "Build customer-facing web applications"
  },
  {
    id: 5,
    title: "Solutions Architect",
    company: "CloudTech",
    location: "Seattle, WA",
    salary: "$170k - $230k",
    type: "Full-time",
    matchScore: 78,
    posted: "1 week ago",
    tags: ["AWS", "System Design", "Kubernetes"],
    description: "Design cloud-native solutions for enterprise clients"
  },
  {
    id: 6,
    title: "Engineering Manager",
    company: "GrowthCo",
    location: "Denver, CO",
    salary: "$160k - $210k",
    type: "Full-time",
    matchScore: 75,
    posted: "4 days ago",
    tags: ["Leadership", "Agile", "Mentoring"],
    description: "Manage engineering department and drive growth"
  },
];

export function JobMatcher({ profile }: JobMatcherProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [locationFilter, setLocationFilter] = useState("all");
  const [selectedJob, setSelectedJob] = useState<typeof sampleJobs[0] | null>(null);

  const filteredJobs = sampleJobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesLocation = locationFilter === "all" || 
      job.location.toLowerCase().includes(locationFilter);
    return matchesSearch && matchesLocation;
  });

  const getMatchColor = (score: number) => {
    if (score >= 90) return "text-success bg-success/10 border-success/30";
    if (score >= 80) return "text-accent bg-accent/10 border-accent/30";
    if (score >= 70) return "text-warning bg-warning/10 border-warning/30";
    return "text-slate-500 bg-slate-100 border-slate/30";
  };

  if (!profile) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center">
        <Briefcase className="w-16 h-16 text-slate-300 mb-4" />
        <h3 className="text-lg font-bold text-slate-600">No Profile Data</h3>
        <p className="text-sm text-slate-400 mt-1">Upload your resume first to get personalized job matches.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">Job Matcher</h2>
          <p className="text-sm text-text-sub mt-1">
            {filteredJobs.length} jobs matching your profile
          </p>
        </div>
        <div className="flex items-center gap-2 text-success text-sm font-medium">
          <Sparkles className="w-4 h-4" />
          AI-Powered Matching
        </div>
      </div>

      {/* Search & Filters */}
      <div className="card">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search jobs, skills, or companies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
            />
          </div>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <select
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              className="pl-10 pr-8 py-2.5 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 appearance-none bg-white"
            >
              <option value="all">All Locations</option>
              <option value="remote">Remote</option>
              <option value="california">California</option>
              <option value="new york">New York</option>
              <option value="texas">Texas</option>
            </select>
          </div>
        </div>
      </div>

      {/* Job Listings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredJobs.map(job => (
          <motion.div
            key={job.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`card cursor-pointer transition-all hover:shadow-md ${
              selectedJob?.id === job.id ? 'ring-2 ring-accent' : ''
            }`}
            onClick={() => setSelectedJob(job)}
          >
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-slate-400" />
                </div>
                <div>
                  <h3 className="text-sm font-bold">{job.title}</h3>
                  <p className="text-xs text-text-sub">{job.company}</p>
                </div>
              </div>
              <div className={`px-2 py-1 rounded-lg text-xs font-bold border ${getMatchColor(job.matchScore)}`}>
                {job.matchScore}% Match
              </div>
            </div>

            <p className="text-xs text-text-sub mb-3 line-clamp-2">{job.description}</p>

            <div className="flex flex-wrap gap-2 mb-3">
              {job.tags.map(tag => (
                <span key={tag} className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded">
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between text-xs text-text-sub pt-3 border-t border-border">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {job.location}
                </span>
                <span className="flex items-center gap-1">
                  <DollarSign className="w-3 h-3" />
                  {job.salary}
                </span>
              </div>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {job.posted}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Job Detail Modal */}
      {selectedJob && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl max-w-lg w-full p-6"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-bold">{selectedJob.title}</h3>
                <p className="text-sm text-text-sub">{selectedJob.company}</p>
              </div>
              <button
                onClick={() => setSelectedJob(null)}
                className="text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            </div>

            <div className="flex items-center gap-4 text-sm text-text-sub mb-4">
              <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                {selectedJob.location}
              </span>
              <span className="flex items-center gap-1">
                <DollarSign className="w-4 h-4" />
                {selectedJob.salary}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {selectedJob.posted}
              </span>
            </div>

            <div className="text-sm text-text-main mb-6">
              <p>{selectedJob.description}</p>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {selectedJob.tags.map(tag => (
                <span key={tag} className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded">
                  {tag}
                </span>
              ))}
            </div>

            <button className="w-full py-3 bg-accent text-white rounded-lg font-bold hover:bg-accent/90 transition-colors flex items-center justify-center gap-2">
              Apply Now
              <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
}
