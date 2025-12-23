
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import ProjectForm from './components/ProjectForm';
import PresentationMode from './components/PresentationMode';
import { ProjectDetails, DemoScript, ViewState } from './types';
import { generateDemoContent } from './geminiService';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('setup');
  const [project, setProject] = useState<ProjectDetails | null>(null);
  const [script, setScript] = useState<DemoScript | null>(null);
  const [loading, setLoading] = useState(false);

  const handleProjectSubmit = async (details: ProjectDetails) => {
    setLoading(true);
    setProject(details);
    try {
      const generatedScript = await generateDemoContent(details);
      setScript(generatedScript);
      setView('dashboard');
    } catch (error) {
      console.error("Failed to generate demo script", error);
      alert("AI Generation failed. Using a fallback template.");
      // Fallback
      setScript({
        intro: "Welcome to our demo of " + details.name + ". This platform was built to solve specific user needs through high-performance tech.",
        frontendSection: "The frontend utilizes " + details.frontendTech.join(', ') + " for a seamless experience.",
        backendSection: "Our server-side architecture is powered by " + details.backendTech.join(', ') + ".",
        dbSection: "Data integrity is handled via " + details.databaseTech.join(', ') + ".",
        challengesSection: "We faced several hurdles including " + (details.challenges[0]?.challenge || "architectural scaling") + ".",
        conclusion: "Thank you for joining the session.",
        qaPrep: [{ question: "Why this stack?", answer: "Selected for its developer efficiency and scalability." }]
      });
      setView('dashboard');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setProject(null);
    setScript(null);
    setView('setup');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-8">
        <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mb-8"></div>
        <h2 className="text-white text-3xl font-bold mb-4 animate-pulse">Consulting Gemini AI...</h2>
        <p className="text-slate-400 text-lg text-center max-w-md">
          Analyzing your architecture, drafting your demo script, and preparing potential Q&A responses for a world-class presentation.
        </p>
      </div>
    );
  }

  return (
    <>
      {view === 'setup' && (
        <Layout title="DevShowcase Hub">
          <div className="py-12 flex flex-col items-center">
            <div className="text-center mb-12 max-w-3xl">
              <h1 className="text-5xl font-black text-slate-900 mb-4">Your Project Demo, <span className="text-indigo-600">Perfected.</span></h1>
              <p className="text-xl text-slate-600">Enter your project details and let our AI-powered hub craft a professional presentation deck, speaker script, and FAQ for your next showcase.</p>
            </div>
            <ProjectForm onSubmit={handleProjectSubmit} />
          </div>
        </Layout>
      )}

      {view === 'dashboard' && project && script && (
        <Layout title={project.name} onReset={reset}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              {/* Ready to Demo Card */}
              <div className="bg-indigo-600 rounded-3xl p-10 text-white shadow-xl shadow-indigo-100 relative overflow-hidden group">
                <div className="relative z-10">
                  <h2 className="text-4xl font-bold mb-4">Ready to Showcase?</h2>
                  <p className="text-indigo-100 text-lg mb-8 max-w-lg">Your interactive presentation deck and speaker notes are generated and optimized for high-stakes demos.</p>
                  <button
                    onClick={() => setView('presentation')}
                    className="bg-white text-indigo-600 font-black px-8 py-4 rounded-2xl hover:bg-indigo-50 transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2 shadow-lg"
                  >
                    Launch Live Demo Mode
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </button>
                </div>
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-white/10 rounded-full blur-[80px] group-hover:bg-white/20 transition-all"></div>
              </div>

              {/* Stats & Insights Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                   <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Backend Architecture</h3>
                   <div className="space-y-4">
                     {project.backendTech.map(t => (
                        <div key={t} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                          <span className="font-bold text-slate-700">{t}</span>
                          <span className="text-xs text-indigo-500 font-bold uppercase">Optimized</span>
                        </div>
                     ))}
                   </div>
                 </div>
                 <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Frontend Experience</h3>
                    <div className="space-y-4">
                      {project.frontendTech.map(t => (
                         <div key={t} className="flex items-center justify-between p-3 bg-indigo-50 rounded-xl">
                           <span className="font-bold text-indigo-700">{t}</span>
                           <span className="text-xs text-indigo-400 font-bold uppercase">Reactive</span>
                         </div>
                      ))}
                    </div>
                 </div>
              </div>
            </div>

            <div className="space-y-8">
              {/* Quick Summary Sidebar */}
              <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm sticky top-24">
                <h3 className="text-lg font-bold text-slate-800 mb-6">Demo Breakdown</h3>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-1 bg-indigo-500 rounded-full"></div>
                    <div>
                      <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Estimated Duration</span>
                      <span className="text-slate-800 font-bold">12 - 15 Minutes</span>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-1 bg-emerald-500 rounded-full"></div>
                    <div>
                      <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Complexity Level</span>
                      <span className="text-slate-800 font-bold">Full-Stack Senior</span>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-1 bg-amber-500 rounded-full"></div>
                    <div>
                      <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Target Focus</span>
                      <span className="text-slate-800 font-bold">Architecture & Logic</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-slate-100">
                  <h4 className="font-bold text-slate-800 mb-4 text-sm">Documentation Preview</h4>
                  <p className="text-slate-500 text-sm leading-relaxed mb-6">
                    {script.intro.substring(0, 120)}...
                  </p>
                  <button className="w-full py-3 bg-slate-900 text-white font-bold rounded-xl text-sm hover:bg-slate-800 transition-colors">
                    Export Project Doc (PDF)
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Layout>
      )}

      {view === 'presentation' && project && script && (
        <PresentationMode
          project={project}
          script={script}
          onClose={() => setView('dashboard')}
        />
      )}
    </>
  );
};

export default App;
