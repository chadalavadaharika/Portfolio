import React from 'react';
import { Github, Linkedin, Mail, Phone, MapPin, ArrowRight, Download, Sparkles, Terminal, Code2, Brain, CheckCircle2 } from 'lucide-react';
import { personalDetails } from '../data/portfolioData';

const Hero = ({ onOpenResume }) => {
  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden">
      {/* Background Decorative Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-cyan-600/20 via-indigo-600/20 to-purple-600/10 rounded-full blur-[130px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none -z-10" />
      
      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:32px_32px] opacity-30 -z-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Hero Intro Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Status Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/80 border border-slate-700/80 text-cyan-300 text-xs font-semibold tracking-wide backdrop-blur-md shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              <span>Available for AI/ML & Software Engineering Roles</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-6xl font-extrabold tracking-tight text-white leading-none">
              Hello, I'm <br className="hidden sm:inline" />
              <span className="text-gradient-cyan">Chadalavada Harika</span>
            </h1>

            {/* Tagline / Role */}
            <h2 className="text-xl sm:text-2xl font-semibold text-slate-300 flex items-center justify-center lg:justify-start gap-3">
              <Brain className="w-6 h-6 text-cyan-400 animate-pulse" />
              <span>AI/ML Engineer & Full-Stack Developer</span>
            </h2>

            {/* Quick Bio Summary */}
            <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Computer Science graduate passionate about <span className="text-slate-200 font-medium">Artificial Intelligence</span>, <span className="text-slate-200 font-medium">Machine Learning</span>, and building high-impact <span className="text-slate-200 font-medium">Full-Stack Web Applications</span> & IoT systems. Proficient in Python, React, Node.js, and Predictive Data Analytics.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#projects"
                className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:opacity-95 shadow-lg shadow-cyan-500/25 transition-all transform hover:-translate-y-0.5"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenResume}
                className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-slate-200 bg-slate-800/90 hover:bg-slate-700/90 border border-slate-700 hover:border-cyan-500/50 shadow-md transition-all hover:text-cyan-300 transform hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                <span>Resume PDF</span>
              </button>

              <a
                href="#contact"
                className="flex items-center gap-2 px-5 py-3.5 rounded-xl font-medium text-slate-400 hover:text-white transition-colors border border-transparent hover:border-slate-800"
              >
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Icons & Contact Badges */}
            <div className="pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-center lg:justify-start gap-6">
              <a
                href={personalDetails.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors group text-sm font-medium"
              >
                <div className="p-2 rounded-lg bg-slate-800/60 border border-slate-700/60 group-hover:border-cyan-500/40">
                  <Github className="w-4 h-4" />
                </div>
                <span>GitHub</span>
              </a>

              <a
                href={personalDetails.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors group text-sm font-medium"
              >
                <div className="p-2 rounded-lg bg-slate-800/60 border border-slate-700/60 group-hover:border-cyan-500/40">
                  <Linkedin className="w-4 h-4" />
                </div>
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${personalDetails.email}`}
                className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors group text-sm font-medium"
              >
                <div className="p-2 rounded-lg bg-slate-800/60 border border-slate-700/60 group-hover:border-cyan-500/40">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="hidden sm:inline">{personalDetails.email}</span>
                <span className="sm:hidden">Email</span>
              </a>

              <div className="flex items-center gap-1.5 text-slate-500 text-xs font-medium bg-slate-900/60 px-3 py-1.5 rounded-lg border border-slate-800">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                <span>Hyderabad, TS</span>
              </div>
            </div>
          </div>

          {/* Right Column: Code Snippet / Interactive Visual Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              {/* Outer Glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-indigo-600 rounded-2xl blur-lg opacity-30 group-hover:opacity-100 transition duration-1000 group-hover:duration-200" />
              
              <div className="relative glass-card rounded-2xl p-6 border border-slate-700/60 shadow-2xl space-y-4">
                
                {/* Window Control Header */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono">
                    <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                    <span>harika_portfolio.py</span>
                  </div>
                </div>

                {/* Simulated Code Display */}
                <div className="font-mono text-xs space-y-2 text-slate-300">
                  <p className="text-purple-400"><span className="text-cyan-400">class</span> DeveloperProfile:</p>
                  <p className="pl-4"><span className="text-cyan-400">def</span> <span className="text-yellow-300">__init__</span>(self):</p>
                  <p className="pl-8 text-slate-400">self.name = <span className="text-emerald-400">"Chadalavada Harika"</span></p>
                  <p className="pl-8 text-slate-400">self.degree = <span className="text-emerald-400">"B.Tech CSE (8.05 CGPA)"</span></p>
                  <p className="pl-8 text-slate-400">self.passions = [<span className="text-emerald-400">"AI/ML"</span>, <span className="text-emerald-400">"Full-Stack Web"</span>, <span className="text-emerald-400">"IoT"</span>]</p>
                  <p className="pl-8 text-slate-400">self.status = <span className="text-emerald-400">"Ready to Deploy"</span></p>
                  
                  <p className="pl-4 pt-2 text-cyan-400">def <span className="text-yellow-300">get_tech_stack</span>(self):</p>
                  <p className="pl-8 text-indigo-300">return &#123;</p>
                  <p className="pl-12 text-slate-300"><span className="text-cyan-300 font-semibold">"AI_ML"</span>: ["Python", "Sentiment Analysis", "Predictive Modeling"],</p>
                  <p className="pl-12 text-slate-300"><span className="text-cyan-300 font-semibold">"Frontend"</span>: ["React", "JavaScript", "Tailwind CSS"],</p>
                  <p className="pl-12 text-slate-300"><span className="text-cyan-300 font-semibold">"Backend"</span>: ["Node.js", "Express", "SQLite", "MySQL"]</p>
                  <p className="pl-8 text-indigo-300">&#125;</p>
                </div>

                {/* Key Metrics Grid */}
                <div className="pt-4 border-t border-slate-800/80 grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
                    <p className="text-xs text-slate-400 font-medium">B.Tech CGPA</p>
                    <p className="text-lg font-bold text-cyan-400">8.05 / 10</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
                    <p className="text-xs text-slate-400 font-medium">Projects Built</p>
                    <p className="text-lg font-bold text-indigo-400">AI, Web & IoT</p>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
