"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "./icons";
import { Project } from "../types";
import { useCursor } from "./CursorProvider";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const { setVariant } = useCursor();

  const cardX = useSpring(0, { stiffness: 400, damping: 25 });
  const cardY = useSpring(0, { stiffness: 400, damping: 25 });

  const spotlightX = useMotionValue(0);
  const spotlightY = useMotionValue(0);

  function onMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = clientX - left;
    const y = clientY - top;
    mouseX.set(x);
    mouseY.set(y);
    cardX.set((x - width / 2) / 25);
    cardY.set((y - height / 2) / -25);
    spotlightX.set(x);
    spotlightY.set(y);
  }

  function onMouseLeave() {
    cardX.set(0);
    cardY.set(0);
    setVariant("default");
  }

  return (
    <motion.article
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{
        rotateX: cardY,
        rotateY: cardX,
        transformStyle: "preserve-3d",
      }}
      onMouseEnter={() => setVariant("card")}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/40 p-8 shadow-2xl shadow-black/30 backdrop-blur-lg"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="absolute left-0 top-0 h-full w-full overflow-hidden rounded-3xl"><div className="absolute -left-40 -top-40 h-80 w-80 rounded-full bg-amber-500/20 opacity-0 blur-3xl transition-all duration-700 group-hover:left-40 group-hover:top-40 group-hover:opacity-40" /></div>
      <div
        className="absolute inset-0 rounded-3xl border border-amber-300/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ transform: "translateZ(20px)" }}
      />
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`radial-gradient(350px circle at ${spotlightX}px ${spotlightY}px, rgba(212, 175, 55, 0.15), transparent 80%)`,
        }}
      />
      <div style={{ transform: "translateZ(50px)" }}>
        <div className="relative mb-6 h-48 overflow-hidden rounded-xl bg-zinc-800/50" style={{ transform: "translateZ(20px)" }}>
          <Image
            src={project.image}
            alt={`${project.title} logo`}
            fill
            className="object-contain p-6 transition-transform duration-500 ease-out group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 rounded-xl bg-black/10" />
        </div>
        <div className="flex items-center justify-between gap-4 text-xs uppercase tracking-[0.3em] text-[#D4AF37]">
          <span>{project.industry}</span>
        </div>
        <h3 className="mt-4 text-2xl font-semibold leading-tight text-white">
          {project.title}
        </h3>
        <p className="mt-4 text-sm text-zinc-400">{project.problem}</p>
        <div className="mt-6 space-y-6 border-t border-white/10 pt-6 text-sm" style={{ transform: "translateZ(30px)" }}>
          <div className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
            <div>
              <p className="font-semibold text-white">Strategy</p>
              <p className="mt-1 text-zinc-400">{project.strategy}</p>
            </div>
            <div>
              <p className="font-semibold text-white">Execution</p>
              <p className="mt-1 text-zinc-400">{project.execution}</p>
            </div>
          </div>
          <div>
            <p className="font-semibold text-white">Key Metrics</p>
            <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1">
              {Object.entries(project.metrics).map(([key, value]) => (
                <div key={key} className="flex justify-between text-zinc-400">
                  <dt>{key}</dt>
                  <dd className="font-medium text-white">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <p className="rounded-lg border border-amber-500/20 bg-amber-500/10 p-4 text-sm text-amber-100">{project.results}</p>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {project.tools.map((tool) => (
            <span
              key={tool}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-widest text-zinc-400"
            >
              {tool}
            </span>
          ))}
        </div>
        <div className="mt-8 flex justify-end">
          <a href="#" className="group/link inline-flex items-center gap-2 text-sm font-medium text-[#D4AF37]">
            View Project
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}
