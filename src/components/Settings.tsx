import { useState } from 'react';
import { Settings as SettingsIcon, User, Bell, Lock, Palette, Monitor, Moon, Sun, Globe, Key, Save, Trash2, Download, Upload, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';
import { UserProfile } from '../types';

interface SettingsProps {
  profile: UserProfile | null;
}

export function Settings({ profile }: SettingsProps) {
  const [activeSection, setActiveSection] = useState('profile');
  const [settings, setSettings] = useState({
    theme: 'light',
    emailNotifications: true,
    pushNotifications: true,
    weeklyDigest: true,
    aiSuggestions: true,
    autoSave: true,
    darkMode: false,
    language: 'en',
    timezone: 'America/Los_Angeles',
  });
  const [apiKey, setApiKey] = useState('');
  const [showApiKey, setShowApiKey] = useState(false);

  const updateSetting = (key: string, value: any) => {
    setSettings({ ...settings, [key]: value });
  };

  const sections = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'privacy', label: 'Privacy & Security', icon: Lock },
    { id: 'integrations', label: 'API & Integrations', icon: Key },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold">Settings</h2>
        <p className="text-sm text-text-sub mt-1">Manage your account and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Settings Navigation */}
        <div className="space-y-1">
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
              <section.icon className="w-4 h-4" />
              {section.label}
            </button>
          ))}
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-3 card">
          {activeSection === 'profile' && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold">Profile Settings</h3>
              
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center text-accent text-2xl font-bold">
                  {profile?.name?.charAt(0) || 'U'}
                </div>
                <div>
                  <button className="px-4 py-2 bg-accent text-white rounded-lg text-sm font-medium hover:bg-accent/90 transition-colors">
                    Change Photo
                  </button>
                  <p className="text-xs text-text-sub mt-2">JPG, PNG or GIF. Max 2MB.</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-text-sub uppercase">Full Name</label>
                  <input
                    type="text"
                    defaultValue={profile?.name || ''}
                    className="w-full mt-1 px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-text-sub uppercase">Email</label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="w-full mt-1 px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-text-sub uppercase">Current Position</label>
                  <input
                    type="text"
                    defaultValue={profile?.experienceLevel || ''}
                    className="w-full mt-1 px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-text-sub uppercase">Location</label>
                  <input
                    type="text"
                    placeholder="San Francisco, CA"
                    className="w-full mt-1 px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
                  />
                </div>
              </div>

              <button className="flex items-center gap-2 px-4 py-2 bg-success text-white rounded-lg text-sm font-medium hover:bg-success/90 transition-colors">
                <Save className="w-4 h-4" />
                Save Changes
              </button>
            </div>
          )}

          {activeSection === 'appearance' && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold">Appearance</h3>

              <div>
                <label className="text-xs font-semibold text-text-sub uppercase mb-3 block">Theme</label>
                <div className="flex gap-3">
                  <button
                    onClick={() => updateSetting('theme', 'light')}
                    className={`flex-1 p-4 border-2 rounded-lg transition-all ${
                      settings.theme === 'light' 
                        ? 'border-accent bg-accent/5' 
                        : 'border-border hover:border-accent/50'
                    }`}
                  >
                    <Sun className="w-6 h-6 mx-auto mb-2" />
                    <div className="text-sm font-medium">Light</div>
                  </button>
                  <button
                    onClick={() => updateSetting('theme', 'dark')}
                    className={`flex-1 p-4 border-2 rounded-lg transition-all ${
                      settings.theme === 'dark' 
                        ? 'border-accent bg-accent/5' 
                        : 'border-border hover:border-accent/50'
                    }`}
                  >
                    <Moon className="w-6 h-6 mx-auto mb-2" />
                    <div className="text-sm font-medium">Dark</div>
                  </button>
                  <button
                    onClick={() => updateSetting('theme', 'system')}
                    className={`flex-1 p-4 border-2 rounded-lg transition-all ${
                      settings.theme === 'system' 
                        ? 'border-accent bg-accent/5' 
                        : 'border-border hover:border-accent/50'
                    }`}
                  >
                    <Monitor className="w-6 h-6 mx-auto mb-2" />
                    <div className="text-sm font-medium">System</div>
                  </button>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-text-sub uppercase mb-3 block">Language</label>
                <select
                  value={settings.language}
                  onChange={(e) => updateSetting('language', e.target.value)}
                  className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
                >
                  <option value="en">English</option>
                  <option value="es">Spanish</option>
                  <option value="fr">French</option>
                  <option value="de">German</option>
                  <option value="zh">Chinese</option>
                  <option value="ja">Japanese</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-text-sub uppercase mb-3 block">Timezone</label>
                <select
                  value={settings.timezone}
                  onChange={(e) => updateSetting('timezone', e.target.value)}
                  className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
                >
                  <option value="America/Los_Angeles">Pacific Time (PT)</option>
                  <option value="America/Denver">Mountain Time (MT)</option>
                  <option value="America/Chicago">Central Time (CT)</option>
                  <option value="America/New_York">Eastern Time (ET)</option>
                  <option value="Europe/London">GMT</option>
                  <option value="Europe/Paris">Central European Time</option>
                  <option value="Asia/Tokyo">Japan Standard Time</option>
                </select>
              </div>
            </div>
          )}

          {activeSection === 'notifications' && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold">Notification Preferences</h3>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div>
                    <div className="text-sm font-bold">Email Notifications</div>
                    <div className="text-xs text-text-sub">Receive updates via email</div>
                  </div>
                  <button
                    onClick={() => updateSetting('emailNotifications', !settings.emailNotifications)}
                    className={`w-12 h-6 rounded-full transition-colors ${
                      settings.emailNotifications ? 'bg-success' : 'bg-slate-200'
                    }`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                      settings.emailNotifications ? 'translate-x-6' : 'translate-x-0.5'
                    }`} />
                  </button>
                </div>

                <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div>
                    <div className="text-sm font-bold">Push Notifications</div>
                    <div className="text-xs text-text-sub">Receive browser notifications</div>
                  </div>
                  <button
                    onClick={() => updateSetting('pushNotifications', !settings.pushNotifications)}
                    className={`w-12 h-6 rounded-full transition-colors ${
                      settings.pushNotifications ? 'bg-success' : 'bg-slate-200'
                    }`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                      settings.pushNotification ? 'translate-x-6' : 'translate-x-0.5'
                    }`} />
                  </button>
                </div>

                <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div>
                    <div className="text-sm font-bold">Weekly Digest</div>
                    <div className="text-xs text-text-sub">Receive weekly summary emails</div>
                  </div>
                  <button
                    onClick={() => updateSetting('weeklyDigest', !settings.weeklyDigest)}
                    className={`w-12 h-6 rounded-full transition-colors ${
                      settings.weeklyDigest ? 'bg-success' : 'bg-slate-200'
                    }`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                      settings.weeklyDigest ? 'translate-x-6' : 'translate-x-0.5'
                    }`} />
                  </button>
                </div>

                <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div>
                    <div className="text-sm font-bold">AI Suggestions</div>
                    <div className="text-xs text-text-sub">Get personalized AI recommendations</div>
                  </div>
                  <button
                    onClick={() => updateSetting('aiSuggestions', !settings.aiSuggestions)}
                    className={`w-12 h-6 rounded-full transition-colors ${
                      settings.aiSuggestions ? 'bg-success' : 'bg-slate-200'
                    }`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                      settings.aiSuggestions ? 'translate-x-6' : 'translate-x-0.5'
                    }`} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'privacy' && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold">Privacy & Security</h3>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div>
                    <div className="text-sm font-bold">Auto-Save Progress</div>
                    <div className="text-xs text-text-sub">Automatically save your progress</div>
                  </div>
                  <button
                    onClick={() => updateSetting('autoSave', !settings.autoSave)}
                    className={`w-12 h-6 rounded-full transition-colors ${
                      settings.autoSave ? 'bg-success' : 'bg-slate-200'
                    }`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                      settings.autoSave ? 'translate-x-6' : 'translate-x-0.5'
                    }`} />
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t border-border">
                <h4 className="text-sm font-bold mb-4">Data Management</h4>
                <div className="flex gap-3">
                  <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
                    <Download className="w-4 h-4" />
                    Export Data
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
                    <Upload className="w-4 h-4" />
                    Import Data
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 border border-red-200 text-red-600 rounded-lg text-sm font-medium hover:bg-red-50 transition-colors">
                    <Trash2 className="w-4 h-4" />
                    Delete Account
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'integrations' && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold">API & Integrations</h3>

              <div className="p-4 border border-border rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Key className="w-5 h-5 text-accent" />
                    <div>
                      <div className="text-sm font-bold">Gemini API Key</div>
                      <div className="text-xs text-text-sub">For AI-powered features</div>
                    </div>
                  </div>
                  <button 
                    onClick={() => setShowApiKey(!showApiKey)}
                    className="text-xs text-accent hover:underline"
                  >
                    {showApiKey ? 'Hide' : 'Show'}
                  </button>
                </div>
                <div className="relative">
                  <input
                    type={showApiKey ? 'text' : 'password'}
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder="Enter your API key"
                    className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
                  />
                </div>
                <p className="text-xs text-text-sub mt-2">
                  Get your API key from{' '}
                  <a href="https://aistudio.google.com/app/apikey" target="_blank" className="text-accent hover:underline">
                    Google AI Studio
                  </a>
                </p>
              </div>

              <button className="flex items-center gap-2 px-4 py-2 bg-accent text-white rounded-lg text-sm font-medium hover:bg-accent/90 transition-colors">
                <Save className="w-4 h-4" />
                Save API Key
              </button>

              <div className="pt-4 border-t border-border">
                <h4 className="text-sm font-bold mb-4">Connected Services</h4>
                <div className="p-4 border border-border rounded-lg opacity-50">
                  <div className="flex items-center gap-3">
                    <Globe className="w-5 h-5 text-slate-400" />
                    <div>
                      <div className="text-sm font-bold">LinkedIn</div>
                      <div className="text-xs text-text-sub">Not connected</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
