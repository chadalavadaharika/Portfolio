import React, { useState } from 'react';
import { Layout, Server, Brain, Wrench, Code, FileCode, Globe, Palette, Smartphone, Cpu, Zap, Database, Terminal, Code2, BarChart3, MessageSquare, TrendingUp, PieChart, Eye, GitBranch, Cloud, Radio, Mic, Monitor, Sparkles } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

// Dynamic Icon Renderer Map
const iconMap = {
  Layout: Layout,
  Server: Server,
  Brain: Brain,
  Wrench: Wrench,
  Code: Code,
  FileCode: FileCode,
  Globe: Globe,
  Palette: Palette,
  Smartphone: Smartphone,
  Cpu: Cpu,
  Zap: Zap,
  Database: Database,
  Terminal: Terminal,
  Code2: Code2,
  BarChart3: BarChart3,
  MessageSquare: MessageSquare,
  TrendingUp: TrendingUp,
  PieChart: PieChart,
  Eye: Eye,
  GitBranch: GitBranch,
  Cloud: Cloud,
  Radio: Radio,
  Mic: Mic,
  Monitor: Monitor,
};

const Skills = () => {
  const [activeTab, setActiveTab] = useState('all');

  const filterCategories = [
    { id: 'all', label: 'All Skills' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'ml', label: 'Machine Learning & Data' },
    { id: 'tools', label: 'Tools & Hardware' },
  ];

  const displayedCategories = activeTab === 'all'
    ? skillCategories
    : skillCategories.filter(cat => cat.id === activeTab);

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      
      {/* Ambient background glow */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-cyan-600/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Technical Expertise</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Tech Stack & <span className="text-gradient-cyan">Skills</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Interactive breakdown of technologies across Frontend, Backend, Machine Learning, and IoT development.
          </p>
        </div>

        {/* Tab Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filterCategories.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25 border border-cyan-400/30 scale-105'
                  : 'bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800/80 border border-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {displayedCategories.map((category) => {
            const CategoryIcon = iconMap[category.icon] || Code;

            return (
              <div
                key={category.id}
                className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 border border-slate-800 space-y-6"
              >
                {/* Category Header */}
                <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                      <CategoryIcon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-white">{category.title}</h3>
                  </div>
                  <span className="text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-full border border-slate-800">
                    {category.skills.length} Skills
                  </span>
                </div>

                {/* Skills List with Progress Bars & Pills */}
                <div className="space-y-4">
                  {category.skills.map((skill) => {
                    const SkillIcon = iconMap[skill.icon] || Code;
                    return (
                      <div key={skill.name} className="space-y-1.5 group/skill">
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2 text-slate-200 group-hover/skill:text-cyan-300 transition-colors font-medium">
                            <SkillIcon className="w-4 h-4 text-cyan-400" />
                            <span>{skill.name}</span>
                          </div>
                          <span className="text-xs font-mono text-slate-400">{skill.level}%</span>
                        </div>
                        
                        {/* Progress Bar Container */}
                        <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800/80">
                          <div
                            className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 rounded-full transition-all duration-1000 ease-out"
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

              </div>
            );
          })}
        </div>

        {/* Quick Summary Pill Banner */}
        <div className="mt-12 p-6 rounded-2xl glass-card border border-slate-800 text-center flex flex-wrap items-center justify-center gap-3">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-2">Featured Skillsets:</span>
          <span className="px-3 py-1 rounded-lg bg-cyan-500/10 text-cyan-300 text-xs font-semibold border border-cyan-500/20">Python</span>
          <span className="px-3 py-1 rounded-lg bg-indigo-500/10 text-indigo-300 text-xs font-semibold border border-indigo-500/20">React</span>
          <span className="px-3 py-1 rounded-lg bg-purple-500/10 text-purple-300 text-xs font-semibold border border-purple-500/20">Sentiment Analysis</span>
          <span className="px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-300 text-xs font-semibold border border-emerald-500/20">SQLite / SQL</span>
          <span className="px-3 py-1 rounded-lg bg-sky-500/10 text-sky-300 text-xs font-semibold border border-sky-500/20">Node.js</span>
          <span className="px-3 py-1 rounded-lg bg-amber-500/10 text-amber-300 text-xs font-semibold border border-amber-500/20">Predictive Modeling</span>
        </div>

      </div>
    </section>
  );
};

export default Skills;
