import { useState } from 'react';
import { Map, CheckCircle, Circle, Clock, BookOpen, Video, FileText, ChevronRight, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';
import { LearningPhase } from '../types';
import { UserProfile } from '../types';

interface LearningRoadmapProps {
  profile: UserProfile | null;
}

export function LearningRoadmap({ profile }: LearningRoadmapProps) {
  const [completedTopics, setCompletedTopics] = useState<Set<string>>(new Set());
  const [selectedPhase, setSelectedPhase] = useState<number | null>(null);

  const toggleTopic = (phaseIndex: number, topic: string) => {
    const key = `${phaseIndex}-${topic}`;
    const newSet = new Set(completedTopics);
    if (newSet.has(key)) {
      newSet.delete(key);
    } else {
      newSet.add(key);
    }
    setCompletedTopics(newSet);
  };

  const getPhaseProgress = (phase: LearningPhase, phaseIndex: number) => {
    const topics = phase.topics.map(t => `${phaseIndex}-${t}`);
    const completed = topics.filter(t => completedTopics.has(t)).length;
    return Math.round((completed / topics.length) * 100);
  };

  const getOverallProgress = () => {
    if (!profile) return 0;
    const allTopics = profile.roadmap.flatMap((phase, idx) => 
      phase.topics.map(t => `${idx}-${t}`)
    );
    const completed = allTopics.filter(t => completedTopics.has(t)).length;
    return Math.round((completed / allTopics.length) * 100);
  };

  const resetProgress = () => {
    setCompletedTopics(new Set());
  };

  if (!profile) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center">
        <Map className="w-16 h-16 text-slate-300 mb-4" />
        <h3 className="text-lg font-bold text-slate-600">No Profile Data</h3>
        <p className="text-sm text-slate-400 mt-1">Upload your resume first to see your learning roadmap.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">Learning Roadmap</h2>
          <p className="text-sm text-text-sub mt-1">Track your progress through each phase</p>
        </div>
        <button 
          onClick={resetProgress}
          className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-text-sub hover:text-accent transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          Reset Progress
        </button>
      </div>

      {/* Overall Progress */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-bold">Overall Completion</span>
          <span className="text-lg font-black text-accent">{getOverallProgress()}%</span>
        </div>
        <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-gradient-to-r from-accent to-success"
            initial={{ width: 0 }}
            animate={{ width: `${getOverallProgress()}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      {/* Phase Cards */}
      <div className="space-y-4">
        {profile.roadmap.map((phase, phaseIndex) => (
          <div 
            key={phase.title} 
            className={`card cursor-pointer transition-all ${selectedPhase === phaseIndex ? 'ring-2 ring-accent' : ''}`}
            onClick={() => setSelectedPhase(selectedPhase === phaseIndex ? null : phaseIndex)}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  getPhaseProgress(phase, phaseIndex) === 100 
                    ? 'bg-success text-white' 
                    : 'bg-accent/10 text-accent'
                }`}>
                  {getPhaseProgress(phase, phaseIndex) === 100 ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    <span className="text-sm font-bold">{phaseIndex + 1}</span>
                  )}
                </div>
                <div>
                  <h3 className="text-base font-bold">{phase.title}</h3>
                  <p className="text-xs text-text-sub flex items-center gap-1 mt-0.5">
                    <Clock className="w-3 h-3" />
                    {phase.duration}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-black text-accent">{getPhaseProgress(phase, phaseIndex)}%</div>
                <div className="text-[10px] text-text-sub uppercase font-semibold tracking-wider">Complete</div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden mb-4">
              <div 
                className="h-full bg-accent transition-all duration-300"
                style={{ width: `${getPhaseProgress(phase, phaseIndex)}%` }}
              />
            </div>

            {/* Topics - Expandable */}
            {selectedPhase === phaseIndex && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="space-y-3 pt-4 border-t border-border"
              >
                {phase.topics.map(topic => {
                  const isCompleted = completedTopics.has(`${phaseIndex}-${topic}`);
                  return (
                    <div 
                      key={topic}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleTopic(phaseIndex, topic);
                      }}
                      className={`flex items-center gap-3 p-3 rounded-lg border transition-all cursor-pointer ${
                        isCompleted 
                          ? 'bg-success/5 border-success/30' 
                          : 'bg-slate-50 border-border hover:border-accent'
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle className="w-5 h-5 text-success shrink-0" />
                      ) : (
                        <Circle className="w-5 h-5 text-slate-300 shrink-0" />
                      )}
                      <span className={`text-sm font-medium ${isCompleted ? 'text-success line-through' : ''}`}>
                        {topic}
                      </span>
                    </div>
                  );
                })}
              </motion.div>
            )}

            {/* Quick Topics View */}
            {selectedPhase !== phaseIndex && (
              <div className="flex flex-wrap gap-2">
                {phase.topics.slice(0, 3).map(topic => (
                  <span 
                    key={topic}
                    className={`text-xs px-2 py-1 rounded ${
                      completedTopics.has(`${phaseIndex}-${topic}`)
                        ? 'bg-success/10 text-success'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {topic}
                  </span>
                ))}
                {phase.topics.length > 3 && (
                  <span className="text-xs px-2 py-1 text-text-sub">
                    +{phase.topics.length - 3} more
                  </span>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Learning Resources */}
      <div className="card">
        <h3 className="text-sm font-bold flex items-center gap-2 mb-4">
          <BookOpen className="w-4 h-4 text-accent" />
          Recommended Resources
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="p-4 bg-slate-50 rounded-lg border border-border hover:border-accent transition-colors cursor-pointer group">
            <Video className="w-5 h-5 text-accent mb-2 group-hover:scale-110 transition-transform" />
            <h4 className="text-sm font-bold">Video Courses</h4>
            <p className="text-xs text-text-sub mt-1">Interactive video tutorials</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-lg border border-border hover:border-accent transition-colors cursor-pointer group">
            <FileText className="w-5 h-5 text-accent mb-2 group-hover:scale-110 transition-transform" />
            <h4 className="text-sm font-bold">Documentation</h4>
            <p className="text-xs text-text-sub mt-1">Official guides and docs</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-lg border border-border hover:border-accent transition-colors cursor-pointer group">
            <BookOpen className="w-5 h-5 text-accent mb-2 group-hover:scale-110 transition-transform" />
            <h4 className="text-sm font-bold">Practice Projects</h4>
            <p className="text-xs text-text-sub mt-1">Hands-on exercises</p>
          </div>
        </div>
      </div>
    </div>
  );
}
