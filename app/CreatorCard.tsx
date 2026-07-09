"use client";

import { motion } from "framer-motion";
import Image from "next/image";

// It's recommended to move this interface to your `app/types.ts` file
export interface Creator {
  name: string;
  handle: string;
  category: string;
  image: string;
  coverImage: string;
  objectPosition: string;
  overview: string;
  results: string[];
  platforms: string[];
}

const CheckmarkIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M5 13l4 4L19 7" />
  </svg>
);

interface CreatorCardProps {
  creator: Creator;
  index: number;
}

const CreatorCard = ({ creator, index }: CreatorCardProps) => {
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 12, mass: 0.5 },
    },
  };

  return (
    <motion.div
      variants={itemVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      style={{ transformStyle: "preserve-3d" }}
      className="group relative flex flex-col rounded-3xl border border-white/10 bg-zinc-900/50 shadow-2xl shadow-black/30"
    >
      <div className="absolute -inset-px z-10 rounded-3xl bg-gradient-to-br from-amber-400/80 via-amber-400/30 to-transparent opacity-0 transition-opacity duration-600 ease-in-out group-hover:opacity-100" />

      <div className="relative h-80 w-full overflow-hidden rounded-t-3xl" style={{ transform: "translateZ(40px)" }}>
        <Image
          src={creator.coverImage}
          alt={creator.name}
          fill
          className="object-cover transition-all duration-600 ease-in-out group-hover:scale-[1.03] group-hover:brightness-110"
          style={{ objectPosition: creator.objectPosition }}
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-zinc-900 to-transparent" />
      </div>

      <div className="flex flex-grow flex-col p-8" style={{ transform: "translateZ(20px)" }}>
        <div className="flex items-center gap-4">
          <div className="relative h-14 w-14 flex-shrink-0 rounded-full">
            <Image
              src={creator.image}
              alt={creator.name}
              fill
              className="rounded-full object-cover"
              sizes="56px"
            />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-white">{creator.name}</h3>
            <p className="text-sm text-zinc-400">{creator.handle}</p>
          </div>
        </div>

        <p className="mt-6 text-base leading-7 text-zinc-300">{creator.overview}</p>

        <ul className="mt-6 flex-grow space-y-3 text-zinc-300">
          {creator.results.map((result) => (
            <li key={result} className="flex items-start gap-3">
              <CheckmarkIcon className="mt-1 h-4 w-4 flex-shrink-0 text-[#D4AF37]" />
              <span>{result}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
};

export default CreatorCard;