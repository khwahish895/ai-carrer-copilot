import { useState } from 'react';
import { FileEdit, Download, Eye, Wand2, Plus, Minus, GripVertical, Trash2, Copy, Sparkles, Briefcase, User, Mail, Phone, MapPin, Globe, Linkedin, Github } from 'lucide-react';
import { motion } from 'framer-motion';
import { UserProfile } from '../types';

interface ResumeBuilderProps {
  profile: UserProfile | null;
}

interface ResumeSection {
  id: string;
  title: string;
  content: string;
}

export function ResumeBuilder({ profile }: ResumeBuilderProps) {
  const [activeSection, setActiveSection] = useState('header');
  const [showPreview, setShowPreview] = useState(false);
  const [sections, setSections] = useState<ResumeSection[]>([
    { id: 'header', title: 'Header', content: '' },
    { id: 'summary', title: 'Professional Summary', content: profile?.summary || '' },
    { id: 'experience', title: 'Experience', content: '' },
    { id: 'skills', title: 'Skills', content: profile?.skills.map(s => s.name).join(', ') || '' },
    { id: 'education', title: 'Education', content: '' },
  ]);

  const updateSection = (id: string, content: string) => {
    setSections(sections.map(s => s.id === id ? { ...s, content } : s));
  };

  const generateWithAI = () => {
    // Demo: Replace content with AI-optimized version
    if (profile) {
      updateSection('summary', `Results-driven ${profile.experienceLevel} Developer with a proven track record of delivering high-impact projects. Expertise in ${profile.skills.slice(0, 3).map(s => s.name).join(', ')} and more.`);
      updateSection('skills', profile.skills.map(s => `${s.name} (${s.level})`).join(', '));
    }
  };

  const generateDownloadLink = () => {
    const content = sections.map(s => `${s.title}\n${s.content}`).join('\n\n');
    const blob = new Blob([content], { type: 'text/plain' });
    return URL.createObjectURL(blob);
  };

  const getSectionIcon = (id: string) => {
    switch (id) {
      case 'header': return <User className="w-4 h-4" />;
      case 'summary': return <FileEdit className="w-4 h-4" />;
      case 'experience': return <Briefcase className="w-4 h-4" />;
      case 'skills': return <Wand2 className="w-4 h-4" />;
      case 'education': return <User className="w-4 h-4" />;
      default: return <FileEdit className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">Resume Builder</h2>
          <p className="text-sm text-text-sub mt-1">Create and optimize your resume</p>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setShowPreview(!showPreview)}
            className="flex items-center gap-2 px-3 py-2 border border-border rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors"
          >
            <Eye className="w-4 h-4" />
            {showPreview ? 'Edit' : 'Preview'}
          </button>
          <button 
            onClick={generateWithAI}
            className="flex items-center gap-2 px-3 py-2 bg-accent text-white rounded-lg text-sm font-medium hover:bg-accent/90 transition-colors"
          >
            <Sparkles className="w-4 h-4" />
            AI Optimize
          </button>
          <a
            href={generateDownloadLink()}
            download="resume.txt"
            className="flex items-center gap-2 px-3 py-2 bg-success text-white rounded-lg text-sm font-medium hover:bg-success/90 transition-colors"
          >
            <Download className="w-4 h-4" />
            Download
          </a>
        </div>
      </div>

      {/* Preview Mode */}
      {showPreview ? (
        <div className="card bg-white">
          <div className="max-w-2xl mx-auto space-y-6">
            {sections.map(section => (
              <div key={section.id}>
                <h3 className="text-sm font-bold text-accent uppercase tracking-wider mb-2">{section.title}</h3>
                <p className="text-sm text-text-main whitespace-pre-wrap">{section.content || '(Empty)'}</p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Section Navigation */}
          <div className="space-y-2">
            {sections.map(section => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                  activeSection === section.id 
                    ? 'bg-accent text-white' 
                    : 'bg-slate-50 text-text-sub hover:bg-slate-100'
                }`}
              >
                {getSectionIcon(section.id)}
                {section.title}
              </button>
            ))}
          </div>

          {/* Section Editor */}
          <div className="lg:col-span-2 card">
            {sections.map(section => (
              activeSection === section.id && (
                <div key={section.id} className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold">{section.title}</h3>
                    <button 
                      onClick={generateWithAI}
                      className="flex items-center gap-1 px-2 py-1 text-xs bg-accent/10 text-accent rounded hover:bg-accent/20 transition-colors"
                    >
                      <Sparkles className="w-3 h-3" />
                      AI Fill
                    </button>
                  </div>
                  
                  {section.id === 'header' ? (
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs font-semibold text-text-sub uppercase">Full Name</label>
                          <input
                            type="text"
                            defaultValue={profile?.name || ''}
                            placeholder="John Doe"
                            className="w-full mt-1 px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-text-sub uppercase">Job Title</label>
                          <input
                            type="text"
                            defaultValue={profile?.experienceLevel + ' Developer' || ''}
                            placeholder="Senior Developer"
                            className="w-full mt-1 px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs font-semibold text-text-sub uppercase">Email</label>
                          <input
                            type="email"
                            placeholder="john@example.com"
                            className="w-full mt-1 px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-text-sub uppercase">Phone</label>
                          <input
                            type="tel"
                            placeholder="+1 (555) 123-4567"
                            className="w-full mt-1 px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-text-sub uppercase">Location</label>
                        <input
                          type="text"
                          placeholder="San Francisco, CA"
                          className="w-full mt-1 px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs font-semibold text-text-sub uppercase">LinkedIn</label>
                          <input
                            type="url"
                            placeholder="linkedin.com/in/johndoe"
                            className="w-full mt-1 px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-text-sub uppercase">Portfolio/GitHub</label>
                          <input
                            type="url"
                            placeholder="github.com/johndoe"
                            className="w-full mt-1 px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <textarea
                      value={section.content}
                      onChange={(e) => updateSection(section.id, e.target.value)}
                      placeholder={`Enter your ${section.title.toLowerCase()}...`}
                      className="w-full h-64 px-4 py-3 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 resize-none"
                    />
                  )}

                  <div className="flex justify-end gap-2 pt-4 border-t border-border">
                    <button className="flex items-center gap-1 px-3 py-2 text-xs text-text-sub hover:text-accent transition-colors">
                      <Copy className="w-3 h-3" />
                      Copy
                    </button>
                  </div>
                </div>
              )
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
