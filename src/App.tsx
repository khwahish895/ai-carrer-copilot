/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  LayoutDashboard, 
  Map, 
  Briefcase, 
  ClipboardList, 
  FileEdit, 
  Settings, 
  Layout, 
  GraduationCap,
  Target,
  Trophy,
  AlertCircle,
  ChevronRight,
  TrendingUp,
  BrainCircuit
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FileUpload } from './components/FileUpload';
import { LearningRoadmap } from './components/LearningRoadmap';
import { JobMatcher } from './components/JobMatcher';
import { ApplicationTracker } from './components/ApplicationTracker';
import { ResumeBuilder } from './components/ResumeBuilder';
import { Settings as SettingsPage } from './components/Settings';
import { analyzeResume } from './lib/gemini';
import { UserProfile } from './types';
import { cn } from './lib/utils';

export default function App() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeTab, setActiveTab] = useState('Dashboard');

  const handleFileUpload = async (file: File) => {
    setIsAnalyzing(true);
    try {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = async () => {
        const base64 = (reader.result as string).split(',')[1];
        const result = await analyzeResume(base64);
        setProfile(result);
        setIsAnalyzing(false);
      };
    } catch (error) {
      console.error("Analysis failed:", error);
      setIsAnalyzing(false);
    }
  };

  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard },
    { name: 'Learning Roadmap', icon: Map },
    { name: 'Job Matcher', icon: Briefcase },
    { name: 'Application Tracker', icon: ClipboardList },
    { name: 'Resume Builder', icon: FileEdit },
    { name: 'Settings', icon: Settings },
  ];

  return (
    <div className="flex h-screen w-full bg-bg">
      {/* Sidebar */}
      <aside className="w-[240px] bg-sidebar flex flex-col p-6 overflow-y-auto shrink-0">
        <div className="flex items-center gap-2 mb-10 text-accent font-bold text-xl">
          <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center">
            <Layout className="w-5 h-5" />
          </div>
          CareerPilot AI
        </div>

        <nav className="flex-1 space-y-1">
          {navItems.map((item) => (
            <div
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={cn(
                "sidebar-item",
                activeTab === item.name ? "sidebar-item-active" : "sidebar-item-inactive"
              )}
            >
              <item.icon className="w-4 h-4" />
              {item.name}
            </div>
          ))}
        </nav>

        <div className="mt-auto pt-6 border-t border-white/10 text-slate-500 text-[10px] uppercase tracking-widest font-semibold flex items-center justify-between">
          <span>v1.0.4 Platinum</span>
          <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative">
        <div className="max-w-[1280px] mx-auto p-8">
          <header className="flex justify-between items-start mb-8">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                {profile ? `${profile.name}'s Career Overview` : "Welcome to CareerPilot"}
              </h1>
              <p className="text-sm text-text-sub mt-1">
                {profile ? "Your AI-powered progression analysis is ready." : "Upload your resume to start your personalized career journey."}
              </p>
            </div>
            <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 border border-green-200">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
              AI Engine Active
            </div>
          </header>

<AnimatePresence mode="wait">
            {activeTab === 'Dashboard' && !profile && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-2xl mx-auto mt-20"
              >
                <FileUpload onUpload={handleFileUpload} isLoading={isAnalyzing} />
              </motion.div>
            )}

            {activeTab === 'Dashboard' && profile && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid grid-cols-1 lg:grid-cols-[340px,1fr] gap-6"
              >
                {/* Left Column: Profile & Stats */}
                <div className="space-y-6">
                  {/* Profile Card */}
                  <div className="card">
                    <div className="flex gap-4 items-center">
                      <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center text-accent">
                        <Trophy className="w-7 h-7" />
                      </div>
                      <div>
                        <h2 className="text-lg font-bold">{profile.name}</h2>
                        <p className="text-xs text-text-sub">{profile.experienceLevel} Level</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3 mt-6">
                      <div className="stat-box p-3 bg-slate-50 rounded-lg border border-border">
                        <div className="text-[10px] uppercase font-bold text-text-sub tracking-wider mb-1">Impact Score</div>
                        <div className="text-lg font-bold flex items-center gap-1">
                          84%
                          <TrendingUp className="w-3.5 h-3.5 text-success" />
                        </div>
                      </div>
                      <div className="stat-box p-3 bg-slate-50 rounded-lg border border-border">
                        <div className="text-[10px] uppercase font-bold text-text-sub tracking-wider mb-1">Skill Gaps</div>
                        <div className="text-lg font-bold text-warning">
                          {profile.skillGaps.filter(g => g.priority === 'High').length} High
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Skill Gap Analysis */}
                  <div className="card">
                    <h3 className="text-sm font-bold flex items-center gap-2 mb-4">
                      <Target className="w-4 h-4 text-accent" />
                      Skill Gap Analysis
                    </h3>
                    
                    <div className="space-y-4">
                      <div>
                        <div className="text-[10px] uppercase font-bold text-text-sub mb-2">Current Arsenal</div>
                        <div className="flex flex-wrap">
                          {profile.skills.slice(0, 8).map(skill => (
                            <span key={skill.name} className="skill-tag skill-have">{skill.name}</span>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <div className="text-[10px] uppercase font-bold text-text-sub mb-2">Missing Requirements</div>
                        <div className="flex flex-wrap">
                          {profile.skillGaps.map(gap => (
                            <span key={gap.skill} className="skill-tag skill-miss">{gap.skill}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* AI Suggestion */}
                  <div className="card bg-accent text-white border-none shadow-lg shadow-accent/20">
                    <div className="flex items-center gap-2 mb-2">
                      <BrainCircuit className="w-4 h-4" />
                      <span className="text-[10px] uppercase font-black">AI Insight</span>
                    </div>
                    <p className="text-sm italic leading-relaxed font-medium">
                      "Focusing on {profile.skillGaps[0]?.skill || 'React'} next will increase your job match probability by 42% for Senior roles."
                    </p>
                  </div>
                </div>

                {/* Right Column: Roadmap & Jobs */}
                <div className="space-y-6">
                  {/* Learning Roadmap */}
                  <div className="card">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="font-bold flex items-center gap-2">
                        <Map className="w-4 h-4 text-accent" />
                        Strategic Learning Roadmap
                      </h3>
                    </div>

                    <div className="space-y-0">
                      {profile.roadmap.map((step, idx) => (
                        <div key={step.title} className="relative pl-7 pb-8 last:pb-0 group">
                          {/* Timeline Line */}
                          {idx !== profile.roadmap.length - 1 && (
                            <div className="absolute left-[5px] top-[18px] w-[2px] h-full bg-border group-hover:bg-accent transition-colors" />
                          )}
                          {/* Node */}
                          <div className="absolute left-0 top-1 w-3 h-3 rounded-full bg-accent border-2 border-white ring-4 ring-accent/5" />
                          
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="text-sm font-bold">{step.title}</h4>
                            <span className="text-xs font-semibold text-accent bg-accent/10 px-2 py-0.5 rounded uppercase">
                              {step.duration}
                            </span>
                          </div>
                          
                          <div className="flex flex-wrap gap-2">
                            {step.topics.map(topic => (
                              <span key={topic} className="text-[11px] bg-slate-100 text-slate-600 px-2 py-1 rounded">
                                {topic}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Job Matches */}
                  <div>
                    <div className="flex items-center justify-between mb-4 px-1">
                      <h3 className="font-bold flex items-center gap-2">
                        <Briefcase className="w-4 h-4 text-accent" />
                        Top Career Opportunities
                      </h3>
                      <button className="text-xs font-bold text-accent hover:underline flex items-center gap-1">
                        View All Matches <ChevronRight className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {profile.suggestedPaths.flatMap(path => 
                        path.potentialRoles.map(role => ({
                          title: role,
                          company: "Top-tier Company",
                          match: Math.floor(path.matchScore * 0.9 + Math.random() * 10)
                        }))
                      ).slice(0, 4).map((job, idx) => (
                        <div key={idx} className="card relative hover:border-accent hover:shadow-md transition-all group">
                          <div className="absolute top-4 right-4 text-lg font-black text-success group-hover:scale-110 transition-transform">
                            {job.match}%
                          </div>
                          <div className="mb-4">
                            <h4 className="text-sm font-extrabold">{job.title}</h4>
                            <p className="text-xs text-text-sub font-medium">{job.company}</p>
                          </div>
                          <button className="w-full py-2 bg-slate-50 rounded-lg text-xs font-bold text-text-main border border-border group-hover:bg-accent group-hover:text-white group-hover:border-accent transition-colors">
                            Apply Optimized Resume
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'Learning Roadmap' && (
              <LearningRoadmap profile={profile} />
            )}

            {activeTab === 'Job Matcher' && (
              <JobMatcher profile={profile} />
            )}

            {activeTab === 'Application Tracker' && (
              <ApplicationTracker profile={profile} />
            )}

            {activeTab === 'Resume Builder' && (
              <ResumeBuilder profile={profile} />
            )}

{activeTab === 'Settings' && (
              <SettingsPage profile={profile} />
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Analysis Overlay */}
      {isAnalyzing && (
        <div className="fixed inset-0 bg-white/60 backdrop-blur-sm z-50 flex justify-center items-center">
          <div className="text-center group">
            <div className="relative w-24 h-24 mx-auto mb-6">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-4 border-transparent border-t-accent rounded-full"
              />
              <div className="absolute inset-0 flex items-center justify-center text-accent">
                <BrainCircuit className="w-10 h-10 animate-pulse" />
              </div>
            </div>
            <h2 className="text-xl font-bold tracking-tight">Processing Career Intelligence</h2>
            <p className="text-sm text-text-sub mt-2 animate-pulse">Running advanced matrix-matching algorithms...</p>
          </div>
        </div>
      )}
    </div>
  );
}
