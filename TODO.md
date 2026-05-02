# TODO - Build Additional Features

## Plan Summary
Add 5 new feature pages to the app:
1. Learning Roadmap - Detailed learning phases with progress tracking
2. Job Matcher - Match resume to job listings
3. Application Tracker - Track job applications
4. Resume Builder - Generate optimized resumes
5. Settings - User preferences

## Information Gathered
- App.tsx: Contains main layout with sidebar navigation and Dashboard view
- Current tabs: Dashboard only implemented (Learning Roadmap, Job Matcher, Application Tracker, Resume Builder, Settings are referenced but not implemented)
- types.ts: Contains all TypeScript interfaces (LearningPhase, CareerPath, JobMatch, UserProfile)
- index.css: Contains styling with Tailwind CSS v4
- mockProfile in gemini.ts: Has sample roadmap, job paths, skill gaps data

## Files to Edit
1. src/App.tsx - Add all 5 new page components
2. src/components/LearningRoadmap.tsx - New component
3. src/components/JobMatcher.tsx - New component
4. src/components/ApplicationTracker.tsx - New component
5. src/components/ResumeBuilder.tsx - New component
6. src/components/Settings.tsx - New component

## Steps
1. Create LearningRoadmap.tsx component
2. Create JobMatcher.tsx component
3. Create ApplicationTracker.tsx component
4. Create ResumeBuilder.tsx component
5. Create Settings.tsx component
6. Update App.tsx to import and render new components based on activeTab
