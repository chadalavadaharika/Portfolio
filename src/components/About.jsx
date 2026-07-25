import React from 'react';
import { GraduationCap, Brain, Code, Cpu, Award, CheckCircle, Sparkles, Compass } from 'lucide-react';
import { personalDetails, education, interests } from '../data/portfolioData';

const About = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-slate-950/60">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Get To Know Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            About <span className="text-gradient-cyan">Me</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
            Bridging the gap between Machine Learning models and seamless Web Application User Experiences.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Story & Background (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="glass-card rounded-2xl p-8 border border-slate-800 space-y-6">
              <h3 className="text-2xl font-bold text-white flex items-center gap-3">
                <Brain className="w-6 h-6 text-cyan-400" />
                <span>My Journey & Passion</span>
              </h3>
              
              <p className="text-slate-300 leading-relaxed">
                {personalDetails.fullBio}
              </p>

              <p className="text-slate-400 leading-relaxed">
                Whether it's building an <span className="text-cyan-300 font-medium">AI-based wildfire prediction algorithm</span> using deep learning, architecting a <span className="text-cyan-300 font-medium">full-stack feedback sentiment analysis portal</span> in React and Node.js, or engineering <span className="text-cyan-300 font-medium">IoT voice-controlled home automation</span> systems, I am dedicated to delivering clean, scalable, and user-friendly software solutions.
              </p>

              {/* Core Focus Badges */}
              <div className="pt-4 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80">
                  <Code className="w-5 h-5 text-cyan-400 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-white">Software Development</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Modular frontend, clean REST APIs & database systems.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80">
                  <Brain className="w-5 h-5 text-indigo-400 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-white">Artificial Intelligence</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Sentiment analysis, predictive modeling & computer vision.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80">
                  <Cpu className="w-5 h-5 text-purple-400 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-white">IoT Systems</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Microcontrollers, Google Assistant & Wi-Fi automation.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80">
                  <Compass className="w-5 h-5 text-emerald-400 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-white">Data Analytics</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Insights extraction, visualization & statistical analysis.</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Core Interests Tags */}
            <div className="glass-card rounded-2xl p-6 border border-slate-800">
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>Primary Technical Interests</span>
              </h4>
              <div className="flex flex-wrap gap-2">
                {interests.map((interest, idx) => (
                  <span
                    key={idx}
                    className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-800/80 text-cyan-300 border border-slate-700/80 hover:border-cyan-500/50 transition-colors"
                  >
                    ✨ {interest}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Education Card (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Education Card */}
            <div className="glass-card rounded-2xl p-8 border border-slate-800 space-y-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 text-slate-800 group-hover:text-cyan-500/10 transition-colors pointer-events-none">
                <GraduationCap className="w-32 h-32 -mr-8 -mt-8" />
              </div>

              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">Education</span>
                  <h3 className="text-xl font-bold text-white">Academic Degree</h3>
                </div>
              </div>

              <div className="space-y-3 pt-2 border-t border-slate-800">
                <h4 className="text-lg font-bold text-white leading-snug">{education.institution}</h4>
                <p className="text-sm font-medium text-cyan-300">{education.degree}</p>
                <div className="flex items-center justify-between text-xs font-medium text-slate-400 bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                  <span>Graduation Year: <strong className="text-white">2026</strong></span>
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/30">
                    CGPA: {education.cgpa}
                  </span>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400">Key Focus Areas:</h5>
                <ul className="space-y-2 text-xs text-slate-300">
                  {education.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Quick Stat Banner */}
            <div className="glass-card rounded-2xl p-6 border border-slate-800 bg-gradient-to-r from-cyan-950/40 to-indigo-950/40 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-400 font-medium">Seeking Roles In</p>
                <p className="text-sm font-bold text-white">IT & AI-Focused Organizations</p>
              </div>
              <div className="px-3 py-1.5 rounded-lg bg-cyan-500/20 text-cyan-300 text-xs font-bold border border-cyan-500/40">
                Fresher 2026
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default About;
