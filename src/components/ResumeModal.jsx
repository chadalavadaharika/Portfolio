import React from 'react';
import { X, Download, Printer, FileText, CheckCircle2, GraduationCap, Award, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import { personalDetails, education, skillCategories, projects, certifications, interests } from '../data/portfolioData';

const ResumeModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleDownload = () => {
    // Create printable window / download PDF trigger
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      
      <div className="relative w-full max-w-4xl glass-card rounded-2xl border border-slate-700 shadow-2xl max-h-[92vh] flex flex-col overflow-hidden bg-[#0c1220]">
        
        {/* Modal Top Control Bar */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/90">
          <div className="flex items-center gap-2 text-white font-bold font-outfit">
            <FileText className="w-5 h-5 text-cyan-400" />
            <span>Chadalavada Harika - Official Resume</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownload}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:opacity-95 shadow-md transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print / Download PDF</span>
              <span className="sm:hidden">Download</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 border border-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Printable Resume Document */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-8 bg-slate-950 text-slate-200 print:bg-white print:text-black">
          
          {/* Document Header */}
          <div className="text-center space-y-2 border-b border-slate-800 pb-6 print:border-black">
            <h1 className="text-3xl font-extrabold text-white print:text-black tracking-tight uppercase">
              {personalDetails.name}
            </h1>
            <p className="text-sm font-semibold text-cyan-400 print:text-blue-600">
              {personalDetails.role}
            </p>
            <div className="flex flex-wrap justify-center items-center gap-4 text-xs text-slate-400 print:text-gray-700 pt-1">
              <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-cyan-400" /> {personalDetails.location}</span>
              <span>•</span>
              <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5 text-cyan-400" /> {personalDetails.email}</span>
              <span>•</span>
              <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5 text-cyan-400" /> {personalDetails.phone}</span>
            </div>
            <div className="flex flex-wrap justify-center items-center gap-4 text-xs font-mono text-cyan-300 print:text-blue-800 pt-1">
              <a href={personalDetails.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline">LinkedIn Profile</a>
              <span>|</span>
              <a href={personalDetails.github} target="_blank" rel="noopener noreferrer" className="hover:underline">GitHub Profile</a>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="space-y-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-cyan-400 border-b border-slate-800 pb-1 print:text-blue-700 print:border-black">
              Professional Summary
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 print:text-gray-800 leading-relaxed">
              {personalDetails.bioSummary}
            </p>
          </div>

          {/* Education */}
          <div className="space-y-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-cyan-400 border-b border-slate-800 pb-1 print:text-blue-700 print:border-black">
              Education
            </h2>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center text-xs sm:text-sm pt-1">
              <div>
                <h3 className="font-bold text-white print:text-black">{education.institution}</h3>
                <p className="text-slate-300 print:text-gray-700">{education.degree}</p>
              </div>
              <div className="text-right mt-1 sm:mt-0 text-xs text-slate-400 print:text-gray-600">
                <p>Graduation: {education.period}</p>
                <p className="font-bold text-cyan-400 print:text-black">CGPA: {education.cgpa}</p>
              </div>
            </div>
          </div>

          {/* Technical Skills */}
          <div className="space-y-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-cyan-400 border-b border-slate-800 pb-1 print:text-blue-700 print:border-black">
              Technical Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300 print:text-gray-800">
              <p><strong className="text-white print:text-black">Programming Languages:</strong> Python, C</p>
              <p><strong className="text-white print:text-black">Frontend Stack:</strong> React, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS</p>
              <p><strong className="text-white print:text-black">Backend & Databases:</strong> Node.js, Express, SQLite, MySQL</p>
              <p><strong className="text-white print:text-black">Machine Learning & Data:</strong> Python Libraries (Pandas, NumPy), Sentiment Analysis, Predictive Modeling</p>
            </div>
          </div>

          {/* Featured Projects */}
          <div className="space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-cyan-400 border-b border-slate-800 pb-1 print:text-blue-700 print:border-black">
              Key Projects
            </h2>
            <div className="space-y-3">
              {projects.map((proj) => (
                <div key={proj.id} className="space-y-1">
                  <div className="flex justify-between items-center text-xs font-bold text-white print:text-black">
                    <span>{proj.title}</span>
                    <span className="text-cyan-400 font-mono text-[11px] print:text-gray-600">{proj.tags.join(', ')}</span>
                  </div>
                  <ul className="list-disc list-inside text-xs text-slate-300 print:text-gray-700 space-y-1 pl-1">
                    {proj.detailedInfo.keyFeatures.map((feat, fIdx) => (
                      <li key={fIdx}>{feat}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="space-y-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-cyan-400 border-b border-slate-800 pb-1 print:text-blue-700 print:border-black">
              Certifications & Accomplishments
            </h2>
            <ul className="list-disc list-inside text-xs text-slate-300 print:text-gray-700 space-y-1">
              {certifications.map((c, cIdx) => (
                <li key={cIdx}>
                  <strong className="text-white print:text-black">{c.title}</strong> — {c.issuer} ({c.role})
                </li>
              ))}
            </ul>
          </div>

          {/* Interests */}
          <div className="space-y-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-cyan-400 border-b border-slate-800 pb-1 print:text-blue-700 print:border-black">
              Interests & Focus Areas
            </h2>
            <p className="text-xs text-slate-300 print:text-gray-700">
              {interests.join(' • ')}
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};

export default ResumeModal;
