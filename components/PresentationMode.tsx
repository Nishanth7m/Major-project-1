
import React, { useState } from 'react';
import { ProjectDetails, DemoScript } from '../types';

interface PresentationModeProps {
  project: ProjectDetails;
  script: DemoScript;
  onClose: () => void;
}

const PresentationMode: React.FC<PresentationModeProps> = ({ project, script, onClose }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: project.name,
      subtitle: project.tagline,
      content: (
        <div className="flex flex-col items-center justify-center h-full text-center space-y-6">
          <div className="w-24 h-24 bg-indigo-100 rounded-3xl flex items-center justify-center mb-4">
            <span className="text-indigo-600 text-5xl font-black">{project.name.charAt(0)}</span>
          </div>
          <p className="text-2xl text-slate-600 max-w-2xl italic">"{project.purpose}"</p>
          <div className="bg-slate-100 px-4 py-2 rounded-full text-slate-500 font-medium">
            Project Demo • {new Date().toLocaleDateString()}
          </div>
        </div>
      ),
      speakerNotes: script.intro
    },
    {
      title: "The Architecture Stack",
      subtitle: "Full-Stack Integration",
      content: (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 h-full items-center">
          <div className="bg-indigo-50 p-8 rounded-2xl border border-indigo-100 h-64 flex flex-col justify-center">
            <h4 className="text-indigo-600 font-bold mb-4 uppercase tracking-wider text-sm">Frontend</h4>
            <ul className="space-y-2">
              {project.frontendTech.map(t => <li key={t} className="text-slate-700 font-medium">• {t}</li>)}
            </ul>
          </div>
          <div className="bg-emerald-50 p-8 rounded-2xl border border-emerald-100 h-64 flex flex-col justify-center">
            <h4 className="text-emerald-600 font-bold mb-4 uppercase tracking-wider text-sm">Backend</h4>
            <ul className="space-y-2">
              {project.backendTech.map(t => <li key={t} className="text-slate-700 font-medium">• {t}</li>)}
            </ul>
          </div>
          <div className="bg-amber-50 p-8 rounded-2xl border border-amber-100 h-64 flex flex-col justify-center">
            <h4 className="text-amber-600 font-bold mb-4 uppercase tracking-wider text-sm">Database</h4>
            <ul className="space-y-2">
              {project.databaseTech.map(t => <li key={t} className="text-slate-700 font-medium">• {t}</li>)}
            </ul>
          </div>
        </div>
      ),
      speakerNotes: script.frontendSection
    },
    {
      title: "Backend Core Logic",
      subtitle: "API Design & Server Processes",
      content: (
        <div className="space-y-8 flex flex-col justify-center h-full">
          <p className="text-xl text-slate-600">{script.backendSection.substring(0, 300)}...</p>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-slate-100 rounded-lg">
              <span className="block font-bold text-slate-800">RESTful Architecture</span>
              <span className="text-sm text-slate-500">Optimized endpoints for minimal latency.</span>
            </div>
            <div className="p-4 bg-slate-100 rounded-lg">
              <span className="block font-bold text-slate-800">Secure Auth Flow</span>
              <span className="text-sm text-slate-500">JWT and OAuth implementation.</span>
            </div>
          </div>
        </div>
      ),
      speakerNotes: script.backendSection
    },
    {
      title: "Challenges Overcome",
      subtitle: "Technical Problem Solving",
      content: (
        <div className="space-y-6 h-full flex flex-col justify-center">
          {project.challenges.map((c, i) => (
            <div key={i} className="flex gap-4">
              <div className="w-10 h-10 bg-red-100 text-red-600 flex-shrink-0 rounded-full flex items-center justify-center font-bold">!</div>
              <div>
                <h4 className="font-bold text-slate-800 text-lg">{c.challenge}</h4>
                <p className="text-slate-600 bg-green-50 p-3 rounded-lg mt-2 border-l-4 border-green-400">
                  <span className="font-semibold text-green-700">Solution:</span> {c.solution}
                </p>
              </div>
            </div>
          ))}
        </div>
      ),
      speakerNotes: script.challengesSection
    },
    {
      title: "Questions & Discussion",
      subtitle: "Q&A Session",
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="space-y-4">
            <h4 className="text-2xl font-bold text-slate-800">Ask me anything!</h4>
            <p className="text-slate-600">I'm happy to dive deeper into any specific technical decisions or features.</p>
          </div>
          <div className="bg-indigo-600 p-8 rounded-3xl text-white shadow-2xl">
            <span className="text-indigo-200 text-sm font-bold uppercase tracking-widest">Speaker Tip</span>
            <p className="mt-4 text-xl">"Remember to listen fully to the question before starting your response. Provide concise, expert-level answers."</p>
          </div>
        </div>
      ),
      speakerNotes: "Be ready for questions! Use the generated Q&A prep below for guidance."
    }
  ];

  const next = () => currentSlide < slides.length - 1 && setCurrentSlide(s => s + 1);
  const prev = () => currentSlide > 0 && setCurrentSlide(s => s - 1);

  return (
    <div className="fixed inset-0 z-[60] bg-white flex flex-col md:flex-row">
      {/* Presentation Screen */}
      <div className="flex-1 bg-slate-900 flex flex-col p-8 md:p-16 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 blur-[100px] rounded-full -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-violet-500/10 blur-[100px] rounded-full -ml-48 -mb-48"></div>

        <div className="relative z-10 flex flex-col h-full text-white">
          <header className="mb-12 flex justify-between items-start">
            <div>
              <h2 className="text-5xl font-black tracking-tight">{slides[currentSlide].title}</h2>
              <p className="text-indigo-400 font-bold mt-2 uppercase tracking-widest">{slides[currentSlide].subtitle}</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
               <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </header>

          <div className="flex-1 bg-white rounded-[2rem] p-12 text-slate-900 shadow-2xl">
            {slides[currentSlide].content}
          </div>

          <footer className="mt-12 flex items-center justify-between">
            <div className="flex gap-4">
              <button
                onClick={prev}
                disabled={currentSlide === 0}
                className="px-6 py-3 bg-white/10 hover:bg-white/20 disabled:opacity-30 rounded-xl transition-all font-bold"
              >
                Previous
              </button>
              <button
                onClick={next}
                disabled={currentSlide === slides.length - 1}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-30 rounded-xl transition-all font-bold"
              >
                Next Slide
              </button>
            </div>
            <div className="text-white/40 font-mono">
              {currentSlide + 1} / {slides.length}
            </div>
          </footer>
        </div>
      </div>

      {/* Speaker Notes Sidebar */}
      <div className="w-full md:w-[450px] bg-slate-50 border-l border-slate-200 p-8 flex flex-col overflow-y-auto">
        <div className="mb-8">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Speaker Notes</h3>
          <div className="prose prose-slate prose-sm bg-white p-6 rounded-2xl border border-slate-200 shadow-sm leading-relaxed whitespace-pre-wrap">
            {slides[currentSlide].speakerNotes}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Live Q&A Cheat Sheet</h3>
          <div className="space-y-4">
            {script.qaPrep.map((q, i) => (
              <details key={i} className="group bg-white rounded-xl border border-slate-200 overflow-hidden">
                <summary className="p-4 cursor-pointer font-bold text-slate-700 hover:bg-slate-50 list-none flex justify-between items-center transition-colors">
                  <span>{q.question}</span>
                  <span className="text-indigo-400 transition-transform group-open:rotate-180">▼</span>
                </summary>
                <div className="p-4 pt-0 text-sm text-slate-600 border-t border-slate-100 mt-2">
                  {q.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PresentationMode;
