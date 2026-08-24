import React, { useState } from 'react';
import { PORTFOLIO_PROJECTS } from '../data/portfolioData';
import { PortfolioCategory, PortfolioItem } from '../types';
import { 
  Palette, 
  Globe, 
  Video, 
  FileSpreadsheet, 
  ExternalLink, 
  Play, 
  Pause,
  Sparkles, 
  X, 
  Clock, 
  CheckCircle2, 
  Quote, 
  Eye, 
  Award,
  BookOpen,
  Volume2
} from 'lucide-react';

export const PortfolioShowcase: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('all');
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);
  const [isPlayingVideo, setIsPlayingVideo] = useState<boolean>(false);
  const [videoProgress, setVideoProgress] = useState<number>(35);

  const filteredProjects = activeCategory === 'all'
    ? PORTFOLIO_PROJECTS
    : PORTFOLIO_PROJECTS.filter(p => p.category === activeCategory);

  const filterTabs: { id: PortfolioCategory; label: string; icon: React.ReactNode }[] = [
    { id: 'all', label: 'All Projects', icon: <Sparkles className="w-3.5 h-3.5" /> },
    { id: 'flyers', label: 'Flyers & Branding', icon: <Palette className="w-3.5 h-3.5" /> },
    { id: 'websites', label: 'Websites & Portals', icon: <Globe className="w-3.5 h-3.5" /> },
    { id: 'ai-video', label: 'AI Video & Promos', icon: <Video className="w-3.5 h-3.5" /> },
    { id: 'excel', label: 'Excel & Data', icon: <FileSpreadsheet className="w-3.5 h-3.5" /> },
  ];

  return (
    <section id="portfolio" className="py-20 bg-stone-950 border-t border-stone-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-xs font-semibold text-amber-400">
            <span>PROVEN RESULTS FOR REAL CLIENTS</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            Sample Projects & Case Studies
          </h2>
          <p className="text-stone-400 text-sm sm:text-base">
            Explore recent commercial flyers, live responsive business websites, AI video advertisements, and automated Excel workbooks.
          </p>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                id={`portfolio-filter-${tab.id}`}
                onClick={() => setActiveCategory(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  activeCategory === tab.id
                    ? 'bg-amber-500 text-stone-950 shadow-md shadow-amber-500/20 scale-105'
                    : 'bg-stone-900 text-stone-300 hover:bg-stone-850 hover:text-white border border-stone-800'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              id={`portfolio-card-${project.id}`}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer rounded-2xl bg-stone-900/80 border border-stone-800 hover:border-amber-500/50 transition-all duration-300 hover:-translate-y-1.5 shadow-xl hover:shadow-amber-500/10 flex flex-col overflow-hidden"
            >
              {/* Media Preview Box */}
              <div className={`relative h-56 w-full bg-gradient-to-br ${project.imagePlaceholderColor} p-4 flex flex-col justify-between overflow-hidden border-b border-stone-800`}>
                
                {/* Visual Simulation for specific media types */}
                {project.mediaType === 'image' && (
                  <div className="absolute inset-0 p-5 flex flex-col justify-between">
                    {/* Simulated Flyer / Certificate / Book layout */}
                    {project.id === 'savanna-grill-flyer' && (
                      <div className="h-full w-full rounded-xl bg-stone-950/85 p-4 border border-amber-500/40 flex flex-col justify-between text-left shadow-inner">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-extrabold tracking-widest text-amber-400 uppercase">SAVANNA FEAST & GRILL</span>
                          <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-500 text-stone-950 font-bold">TAMALE</span>
                        </div>
                        <div className="my-auto space-y-1 text-center">
                          <p className="font-display font-extrabold text-lg text-white leading-tight">🔥 GRAND OPENING WEEKEND</p>
                          <p className="text-[10px] text-amber-300">Free Fresh Drink with Every Grilled Order</p>
                          <div className="inline-block px-3 py-1 rounded bg-amber-500/20 text-amber-400 text-[10px] font-bold border border-amber-500/30">
                            WhatsApp: +233 24 000 0000
                          </div>
                        </div>
                        <div className="text-[9px] text-stone-400 flex justify-between">
                          <span>📍 Tamale Central</span>
                          <span>Delivery Available</span>
                        </div>
                      </div>
                    )}

                    {project.id === 'digital-certificate-ghana' && (
                      <div className="h-full w-full rounded-xl bg-stone-950/90 p-4 border-2 border-emerald-500/50 flex flex-col justify-between text-center relative shadow-inner">
                        {/* Ghana Flag Ribbon Accent */}
                        <div className="absolute top-2 left-3 right-3 flex h-1.5 rounded overflow-hidden">
                          <div className="w-1/3 bg-red-600"></div>
                          <div className="w-1/3 bg-amber-400 flex items-center justify-center">
                            <span className="text-[6px] text-black">★</span>
                          </div>
                          <div className="w-1/3 bg-emerald-600"></div>
                        </div>
                        <div className="pt-3">
                          <div className="inline-flex p-1 rounded-full bg-amber-500/20 text-amber-400 mb-1">
                            <Award className="w-4 h-4" />
                          </div>
                          <p className="font-display font-bold text-xs text-amber-300 tracking-wider">CERTIFICATE OF EXCELLENCE</p>
                        </div>
                        <div className="text-[10px] text-stone-300 space-y-0.5">
                          <p className="italic text-stone-400 text-[8px]">This is proudly presented to</p>
                          <p className="font-bold text-white text-xs border-b border-stone-700 pb-0.5 max-w-[140px] mx-auto">Graduating Scholar</p>
                          <p className="text-[8px] text-stone-400">For Mastery in Digital Information & Technology</p>
                        </div>
                        <div className="flex justify-between items-center text-[8px] text-stone-500 pt-1">
                          <span>Seal #2026-GH</span>
                          <span className="text-amber-400 font-serif">★ Official ★</span>
                          <span>Verified</span>
                        </div>
                      </div>
                    )}

                    {project.id === 'shea-butter-booklet' && (
                      <div className="h-full w-full rounded-xl bg-stone-950/90 p-4 border border-yellow-500/40 flex flex-col justify-between text-left shadow-inner">
                        <div className="flex items-center gap-1.5 text-yellow-400 text-[10px] font-bold">
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>SAVANNA GOLDEN SHEA</span>
                        </div>
                        <div className="space-y-1">
                          <span className="text-[9px] uppercase tracking-widest text-stone-400">Official Product Catalog</span>
                          <h4 className="font-display font-bold text-sm text-white">100% Pure Organic Shea Butter & Skincare Line</h4>
                          <p className="text-[9px] text-stone-300">Grade-A Export Quality • Sourced ethically in Northern Ghana</p>
                        </div>
                        <div className="flex items-center justify-between text-[9px] text-stone-400 border-t border-stone-800 pt-1.5">
                          <span>12 Full Pages</span>
                          <span className="text-yellow-400 font-semibold">2026 Wholesale Edition</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Simulated Interactive Web Preview */}
                {project.mediaType === 'interactive-web' && (
                  <div className="h-full w-full rounded-xl bg-stone-950/90 border border-stone-700 p-2.5 flex flex-col shadow-inner">
                    <div className="flex items-center gap-1.5 pb-2 border-b border-stone-800">
                      <div className="w-2 h-2 rounded-full bg-red-500"></div>
                      <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                      <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                      <span className="text-[9px] font-mono text-stone-400 ml-2 truncate">
                        https://{project.id.replace(/-/g, '')}.com.gh
                      </span>
                    </div>
                    <div className="flex-1 p-2 flex flex-col justify-center text-center space-y-1">
                      <div className="w-12 h-1 bg-amber-500 mx-auto rounded"></div>
                      <p className="font-display font-bold text-xs text-white truncate">{project.title}</p>
                      <p className="text-[9px] text-stone-400 line-clamp-1">{project.description}</p>
                      <div className="inline-flex items-center justify-center gap-1 text-[9px] text-emerald-400 pt-1 font-semibold">
                        <span>● Live Responsive Preview</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Simulated AI Video Demo */}
                {project.mediaType === 'video-demo' && (
                  <div className="h-full w-full rounded-xl bg-stone-950/90 border border-purple-500/40 p-3 flex flex-col justify-between shadow-inner">
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="px-1.5 py-0.5 rounded bg-purple-950 text-purple-300 font-bold border border-purple-800">
                        AI Video Reel (9:16)
                      </span>
                      <span className="text-stone-400 font-mono">00:45</span>
                    </div>
                    <div className="flex flex-col items-center justify-center space-y-2">
                      <div className="w-10 h-10 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center border border-purple-500/40 shadow-lg group-hover:scale-110 transition-transform">
                        <Play className="w-5 h-5 ml-0.5" />
                      </div>
                      <div className="flex items-center gap-1 text-[10px] text-purple-300 font-medium">
                        <Volume2 className="w-3 h-3" />
                        <span>AI Voiceover & Background Music Track</span>
                      </div>
                    </div>
                    <div className="w-full bg-stone-900 rounded-full h-1.5 overflow-hidden">
                      <div className="bg-purple-500 h-full w-1/3"></div>
                    </div>
                  </div>
                )}

                {/* Simulated Excel Sheet Preview */}
                {project.mediaType === 'excel-sheet' && (
                  <div className="h-full w-full rounded-xl bg-stone-950/90 border border-emerald-500/40 p-3 flex flex-col justify-between shadow-inner font-mono text-[9px]">
                    <div className="flex justify-between items-center text-emerald-400 font-bold border-b border-stone-800 pb-1 font-sans">
                      <span>Automated Sales Ledger</span>
                      <span className="text-[8px] bg-emerald-950 px-1 py-0.5 rounded text-emerald-300">Auto-Sum</span>
                    </div>
                    <div className="space-y-1 text-stone-300">
                      <div className="flex justify-between border-b border-stone-800/50 py-0.5">
                        <span className="text-stone-400">Total Revenue:</span>
                        <span className="font-bold text-white">GH₵ 14,850.00</span>
                      </div>
                      <div className="flex justify-between border-b border-stone-800/50 py-0.5">
                        <span className="text-stone-400">Profit Margin:</span>
                        <span className="text-emerald-400 font-bold">42.5%</span>
                      </div>
                      <div className="flex justify-between py-0.5">
                        <span className="text-stone-400">Stock Status:</span>
                        <span className="text-amber-400">Automated Alerts</span>
                      </div>
                    </div>
                    <div className="text-[8px] text-stone-500 font-sans">
                      Click to view full formula breakdown
                    </div>
                  </div>
                )}

                {/* Category Badge Floating */}
                <div className="absolute top-3 left-3 z-10">
                  <span className="px-2.5 py-1 rounded-md text-[10px] font-bold bg-stone-950/90 text-stone-200 border border-stone-700 shadow-md">
                    {project.categoryLabel}
                  </span>
                </div>

                {/* View Details Hover Overlay */}
                <div className="absolute inset-0 bg-stone-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <span className="px-3.5 py-1.5 rounded-lg bg-amber-500 text-stone-950 text-xs font-bold shadow-lg flex items-center gap-1.5">
                    <Eye className="w-3.5 h-3.5" />
                    View Case Study
                  </span>
                </div>
              </div>

              {/* Project Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="text-[11px] font-semibold text-amber-400 uppercase tracking-wider mb-1">
                    {project.clientType}
                  </div>
                  <h3 className="font-display font-bold text-base text-white group-hover:text-amber-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-stone-400 mt-2 line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Tags & Turnaround */}
                <div className="pt-3 border-t border-stone-800/80 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1">
                    {project.tags.slice(0, 2).map((tag, idx) => (
                      <span key={idx} className="text-[10px] px-2 py-0.5 rounded bg-stone-800 text-stone-300">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-stone-400">
                    <Clock className="w-3 h-3 text-amber-400" />
                    <span>{project.details.turnaround}</span>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Project Details Modal */}
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-md animate-in fade-in">
            <div className="relative w-full max-w-2xl rounded-3xl bg-stone-900 border border-stone-700 shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto space-y-6">
              
              {/* Modal Header */}
              <div className="flex items-start justify-between border-b border-stone-800 pb-4">
                <div>
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                    {selectedProject.categoryLabel} • {selectedProject.clientType}
                  </span>
                  <h3 className="font-display font-extrabold text-2xl text-white mt-1">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Description & Problem Solved */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400">Project Overview</h4>
                <p className="text-sm text-stone-200 leading-relaxed">
                  {selectedProject.description}
                </p>
                <div className="p-4 rounded-xl bg-stone-950/80 border border-stone-800 text-xs text-stone-300">
                  <strong className="text-amber-400 font-semibold">Client Challenge: </strong>
                  {selectedProject.details.problemSolved}
                </div>
              </div>

              {/* Metrics */}
              {selectedProject.metrics && (
                <div className="grid grid-cols-3 gap-3">
                  {selectedProject.metrics.map((m, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-stone-950 border border-stone-800 text-center">
                      <p className="font-display font-extrabold text-lg text-amber-400">{m.value}</p>
                      <p className="text-[10px] text-stone-400">{m.label}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Classroom Skills Used */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-2">Classroom Skills Applied</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.details.skillsUsed.map((skill, idx) => (
                    <span key={idx} className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-md bg-stone-800 text-emerald-300 border border-stone-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Testimonial if available */}
              {selectedProject.details.testimonial && (
                <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs space-y-2">
                  <div className="flex items-center gap-1.5 text-amber-400 font-bold">
                    <Quote className="w-4 h-4" />
                    <span>Client Testimonial</span>
                  </div>
                  <p className="text-stone-200 italic leading-relaxed">
                    "{selectedProject.details.testimonial.quote}"
                  </p>
                  <p className="text-stone-400 font-semibold text-[11px]">
                    — {selectedProject.details.testimonial.author}, <span className="text-stone-500">{selectedProject.details.testimonial.role}</span>
                  </p>
                </div>
              )}

              {/* Modal Actions */}
              <div className="pt-4 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="text-xs text-stone-400">
                  Ready to achieve similar results for your business?
                </div>
                <a
                  id="modal-hire-btn"
                  href="#contact"
                  onClick={() => setSelectedProject(null)}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs text-center transition-colors shadow-md"
                >
                  Order a Similar Project
                </a>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
