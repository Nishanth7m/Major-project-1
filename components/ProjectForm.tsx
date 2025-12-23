
import React, { useState } from 'react';
import { ProjectDetails } from '../types';

interface ProjectFormProps {
  onSubmit: (details: ProjectDetails) => void;
}

const ProjectForm: React.FC<ProjectFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<ProjectDetails>({
    name: '',
    tagline: '',
    purpose: '',
    targetAudience: '',
    frontendTech: [],
    backendTech: [],
    databaseTech: [],
    keyFeatures: [],
    challenges: [{ challenge: '', solution: '' }],
    apiEndpoints: [{ path: '/', method: 'GET', description: '' }]
  });

  const handleListChange = (key: keyof ProjectDetails, val: string) => {
    setFormData(prev => ({
      ...prev,
      [key]: val.split(',').map(s => s.trim()).filter(Boolean)
    }));
  };

  const handleChallengeChange = (index: number, field: 'challenge' | 'solution', val: string) => {
    const newChallenges = [...formData.challenges];
    newChallenges[index][field] = val;
    setFormData(prev => ({ ...prev, challenges: newChallenges }));
  };

  const addChallenge = () => {
    setFormData(prev => ({
      ...prev,
      challenges: [...prev.challenges, { challenge: '', solution: '' }]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-slate-800">Initialize Your Demo</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Project Name</label>
            <input
              required
              className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              placeholder="e.g. Nexus E-Commerce"
              value={formData.name}
              onChange={e => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Tagline</label>
            <input
              required
              className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              placeholder="e.g. Next-gen shopping experience"
              value={formData.tagline}
              onChange={e => setFormData({ ...formData, tagline: e.target.value })}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">Core Purpose & Target Audience</label>
          <textarea
            required
            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all h-24"
            placeholder="What does it do and who is it for?"
            value={formData.purpose}
            onChange={e => setFormData({ ...formData, purpose: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Frontend Stack</label>
            <input
              required
              className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              placeholder="React, Tailwind, Framer..."
              onChange={e => handleListChange('frontendTech', e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Backend Stack</label>
            <input
              required
              className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              placeholder="Node.js, Express, Go..."
              onChange={e => handleListChange('backendTech', e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Database</label>
            <input
              required
              className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              placeholder="PostgreSQL, Redis..."
              onChange={e => handleListChange('databaseTech', e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-sm font-semibold text-slate-700">Challenges & Solutions</label>
            <button
              type="button"
              onClick={addChallenge}
              className="text-indigo-600 text-sm font-medium hover:underline"
            >
              + Add Another
            </button>
          </div>
          {formData.challenges.map((c, idx) => (
            <div key={idx} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                placeholder="The Problem..."
                value={c.challenge}
                onChange={e => handleChallengeChange(idx, 'challenge', e.target.value)}
              />
              <input
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                placeholder="The Resolution..."
                value={c.solution}
                onChange={e => handleChallengeChange(idx, 'solution', e.target.value)}
              />
            </div>
          ))}
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-700 transition-all transform hover:scale-[1.01] active:scale-[0.99] shadow-lg shadow-indigo-200"
        >
          Generate Presentation
        </button>
      </form>
    </div>
  );
};

export default ProjectForm;
