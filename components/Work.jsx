'use client';

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { workData } from "@/assets/assets";

// Tabs are built from the categories that actually exist in workData.
const categories = ["All", ...new Set(workData.map((p) => p.category))];

const Work = ({ limit, showFilters = true, showHeading = true }) => {
  const [activeTab, setActiveTab] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null); // Modal state

  const matchingProjects = workData.filter(
    (project) => activeTab === "All" || project.category === activeTab
  );
  const filteredProjects = limit ? matchingProjects.slice(0, limit) : matchingProjects;

  return (
    <section
      id={showHeading ? "work" : undefined}
      className="relative w-full bg-[#F3F0E8] px-0 md:px-6 py-24 md:py-32 text-black md:px-[10%] overflow-hidden selection:bg-[#2F4B3A] selection:text-white"
    >
      <div className="mx-auto w-full max-w-7xl">
        
        {/* HEADER & FILTER TABS */}
        <div className={`px-6 md:px-0 flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 md:gap-10 border-b-2 border-black ${showHeading ? "pb-10 md:pb-12 mb-10 md:mb-16" : "pb-6 mb-10"}`}>
          
          {showHeading && (
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[10px] font-black uppercase tracking-[0.4em] text-[#2F4B3A] mb-4 md:mb-6"
            >
              Portfolio
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-7xl lg:text-8xl font-black text-black tracking-tighter leading-[0.85] uppercase"
            >
              Selected <br />
              <span className="text-transparent" style={{ WebkitTextStroke: '2px black' }}>
                Works.
              </span>
            </motion.h2>
          </div>
          )}

          {showFilters && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap items-center gap-4 md:gap-8"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`relative text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] transition-colors duration-300 pb-2 ${
                  activeTab === cat ? "text-black" : "text-black/30 hover:text-black/60"
                }`}
              >
                {cat}
                {activeTab === cat && (
                  <motion.div
                    layoutId="workTab"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#2F4B3A]"
                  />
                )}
              </button>
            ))}
          </motion.div>
          )}
        </div>

        {/* PROJECTS SECTION */}
        <motion.div 
          layout 
          className="flex md:grid md:grid-cols-2 gap-6 md:gap-x-12 md:gap-y-20 lg:gap-x-16 lg:gap-y-24 
                     overflow-x-auto md:overflow-visible snap-x snap-mandatory 
                     px-6 md:px-0 pb-12 md:pb-0 scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const num = String(index + 1).padStart(2, '0');
              
              return (
                <motion.div
                  layout
                  key={`${project.title}-${project.liveSite}`}
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, filter: 'blur(5px)' }}
                  transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
                  onClick={() => setSelectedProject(project)} // Card click karne par popup khulega
                  className="group flex flex-col w-[85vw] md:w-full flex-shrink-0 snap-center md:snap-align-none h-full cursor-pointer"
                >
                  
                  {/* IMAGE CONTAINER */}
                  <div className="relative w-full aspect-[4/3] bg-[#F3F0E8] overflow-hidden mb-6 md:mb-8 border border-black/10 transition-all duration-300 group-hover:border-black">
                    
                    {/* Floating Number */}
                    <div className="absolute top-4 left-4 md:top-6 md:left-6 z-20 text-2xl md:text-3xl font-black text-black/15 select-none">
                      /{num}
                    </div>
                    
                    {/* PROJECT IMAGE */}
                    <Image
                      src={project.bgImage}
                      alt={`${project.title.split(" — ")[0]} preview`}
                      fill
                      sizes="(min-width: 768px) 45vw, 85vw"
                      className="object-contain p-6 md:p-10 opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
                    />
                    
                    {/* Hover Overlay Prompt */}
                    <div className="absolute inset-0 items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-[2px] z-20 hidden md:flex">
                      <span className="flex items-center gap-3 bg-black px-6 py-3 text-[10px] font-black uppercase tracking-widest text-white hover:bg-[#2F4B3A] hover:text-black transition-colors shadow-2xl">
                        Quick Inspect <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>

                  {/* Content Container */}
                  <div className="flex flex-col flex-grow">
                    
                    <div className="flex items-center gap-4 mb-3 md:mb-4">
                      <span className="px-3 py-1 border border-black/20 text-[9px] font-black uppercase tracking-[0.2em] text-black">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="text-2xl md:text-3xl lg:text-4xl font-black text-black tracking-tight leading-[1.1] mb-3 md:mb-4 group-hover:text-[#2F4B3A] transition-colors duration-300">
                      {project.title}
                    </h3>

                    <p className="text-xs md:text-sm font-medium leading-relaxed text-black/60 mb-6 md:mb-8 line-clamp-3">
                      {project.description}
                    </p>

                    {/* Tech Tags */}
                    {project.techStack && (
                      <div className="flex flex-wrap gap-y-2 gap-x-4 mt-auto border-t border-black/10 pt-4 md:pt-5">
                        {project.techStack.map((item) => (
                          <span
                            key={item}
                            className="text-[9px] font-bold text-black/50 uppercase tracking-[0.1em]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    )}

                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {limit && matchingProjects.length > limit && (
          <div className="mt-14 px-6 md:px-0">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-3 border border-black px-8 py-4 text-xs font-bold uppercase tracking-widest transition-colors hover:bg-black hover:text-white"
            >
              View all {matchingProjects.length} projects <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        )}

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="w-full py-20 flex flex-col items-center text-center px-6"
          >
            <p className="text-xl md:text-2xl font-black text-black/20 uppercase tracking-widest">No Projects found in this category.</p>
            <button onClick={() => setActiveTab("All")} className="mt-6 text-[10px] font-bold uppercase tracking-widest text-[#2F4B3A] border-b border-[#2F4B3A] pb-1">
              View All Works
            </button>
          </motion.div>
        )}

      </div>

      {/* 🔥 INTERACTIVE POPUP MODAL (ON CLICK) 🔥 */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 md:p-6 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()} // Modal ke andar click karne se close na ho
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-black/20 bg-white p-6 md:p-10 shadow-2xl text-black"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center bg-black text-white transition-all hover:bg-[#2F4B3A] hover:text-black z-30"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Category & Title */}
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#2F4B3A] mb-2">
                {selectedProject.category} Case Study
              </p>
              <h3 className="text-3xl md:text-4xl font-black tracking-tight uppercase">
                {selectedProject.title}
              </h3>

              {/* Modal Preview Image */}
              <div className="relative mt-6 h-64 md:h-80 w-full bg-[#F3F0E8] border border-black/10 overflow-hidden">
                <Image
                  src={selectedProject.bgImage}
                  alt={`${selectedProject.title.split(" — ")[0]} preview`}
                  fill
                  className="object-contain p-6"
                />
              </div>

              {/* Details & Overview */}
              <div className="mt-8 space-y-6">
                <div>
                  <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-black/40 mb-2">
                    Project Overview
                  </h4>
                  <p className="text-sm md:text-base font-medium leading-relaxed text-black/80">
                    {selectedProject.description}
                  </p>
                </div>

                {/* Tech Stack */}
                {selectedProject.techStack && (
                  <div>
                    <h5 className="text-[11px] font-black uppercase tracking-[0.2em] text-black/40 mb-3">
                      Technologies & Stack
                    </h5>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.techStack.map((tech) => (
                        <span key={tech} className="bg-gray-100 border border-black/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-black">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Action Link */}
              {selectedProject.liveSite && (
                <div className="mt-10 pt-6 border-t border-black/10 flex justify-end">
                  <a
                    href={selectedProject.liveSite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 bg-black px-8 py-4 text-xs font-black uppercase tracking-widest text-white hover:bg-[#2F4B3A] hover:text-black transition-all shadow-xl w-full sm:w-auto"
                  >
                    <span>Launch Live Project</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              )}

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default Work;