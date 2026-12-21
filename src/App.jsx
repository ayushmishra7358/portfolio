import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import aigurukl from "./assets/aigurukl.jpg";
import hrms from "./assets/hrms.jpg";
import aishcraft from "./assets/aishcraft.jpg";
import sneak from "./assets/sneak.jpg";
import experience from "./assets/experience.avif";
import experience1 from "./assets/experience1.jpg";
import contact from "./assets/contact1.avif";
import contact1 from "./assets/contact.jpg";

// --- CUSTOM ICONS (SVG) ---
const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);
const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.6 6-6.5a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.9 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4" />
  </svg>
);
const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);
const ExternalLinkIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" x2="21" y1="14" y2="3" />
  </svg>
);
const WavyLine = () => (
  <svg width="60" height="20" viewBox="0 0 60 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-amber-500 drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]">
    <path d="M1 10C8.5 10 10.5 2 15.5 2C20.5 2 22.5 18 28.5 18C34.5 18 36.5 2 41.5 2C46.5 2 48.5 18 54.5 18C59.5 18 60 10 60 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);
const MenuIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="4" x2="20" y1="12" y2="12" />
    <line x1="4" x2="20" y1="6" y2="6" />
    <line x1="4" x2="20" y1="18" y2="18" />
  </svg>
);
const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

// --- ANIMATION VARIANTS (Inner components) ---
const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};
const fadeInLeft = {
  hidden: { opacity: 0, x: -120 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};
const fadeInRight = {
  hidden: { opacity: 0, x: 120 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

// --- SLIDE SCROLL ANIMATION VARIANTS (New) ---
const slideVariants = {
  enter: (direction) => ({
    y: direction > 0 ? "100%" : "-100%", // Comes from bottom if next, top if prev
    opacity: 0,
    scale: 0.9,
  }),
  center: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: {
      y: { type: "spring", stiffness: 250, damping: 30 },
      opacity: { duration: 0.4 },
      scale: { duration: 0.5 }
    },
  },
  exit: (direction) => ({
    y: direction < 0 ? "100%" : "-100%", // Exits to top if next, bottom if prev
    opacity: 0,
    scale: 0.9,
    transition: {
      y: { type: "spring", stiffness: 250, damping: 30 },
      opacity: { duration: 0.4 },
      scale: { duration: 0.5 }
    },
  }),
};

// --- FLIPPABLE IMAGE COMPONENT ---
const FlippableImage = ({ frontImg, backImg, alt, containerClassName, imgClassName, roundedClass = "rounded-2xl", children, isProject = false, techStack, priority = false }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const handleFlip = (e) => {
    e.stopPropagation();
    setIsFlipped(!isFlipped);
  };
  const handleMouseEnter = () => setIsFlipped(true);
  const handleMouseLeave = () => setIsFlipped(false);

  const BrowserBar = () => (
    <div className="absolute top-0 left-0 w-full h-5 md:h-8 bg-[#111] flex items-center px-2 md:px-4 gap-1.5 z-20 border-b border-white/10">
      <div className="w-1.5 h-1.5 md:w-2.5 md:h-2.5 rounded-full bg-red-500/80"></div>
      <div className="w-1.5 h-1.5 md:w-2.5 md:h-2.5 rounded-full bg-yellow-500/80"></div>
      <div className="w-1.5 h-1.5 md:w-2.5 md:h-2.5 rounded-full bg-green-500/80"></div>
      <div className="absolute left-1/2 -translate-x-1/2 text-[6px] md:text-[10px] font-mono text-white/30 uppercase tracking-widest">
        {alt}
      </div>
    </div>
  );

  return (
    <div className={`${containerClassName} cursor-pointer group`} style={{ perspective: 1500 }} onClick={handleFlip} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <motion.div className="w-full h-full relative" style={{ transformStyle: "preserve-3d" }} animate={{ rotateY: isFlipped ? 180 : 0 }} transition={{ duration: 0.7, ease: "easeInOut" }}>
        {/* Front Face */}
        <div className={`absolute inset-0 overflow-hidden ${roundedClass} border border-white/10 shadow-2xl bg-[#0a0a0a]`} style={{ backfaceVisibility: "hidden" }}>
          {isProject && <BrowserBar />}
          <img src={frontImg} alt={alt} loading={priority ? "eager" : "lazy"} fetchpriority={priority ? "high" : "auto"} decoding="async" className={`w-full h-full object-cover object-top ${isProject ? "pt-5 md:pt-8" : ""} ${imgClassName}`} />
          {children}
        </div>
        {/* Back Face */}
        <div className={`absolute inset-0 overflow-hidden ${roundedClass} border border-amber-500/30 shadow-2xl bg-[#0a0a0a]`} style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>
          {isProject && <BrowserBar />}
          <img src={backImg} alt={`${alt} Back`} loading={priority ? "eager" : "lazy"} fetchpriority={priority ? "high" : "auto"} decoding="async" className={`w-full h-full object-cover object-top ${isProject ? "pt-5 md:pt-8" : ""} ${imgClassName}`} />
          {isProject && techStack && (
            <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center pointer-events-none backdrop-blur-sm px-4 text-center">
              <span className="font-anton text-white text-xl md:text-3xl tracking-widest uppercase">Tech Stack</span>
              <span className="font-mono text-amber-500 text-[10px] md:text-sm mt-2">{techStack}</span>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

// --- SLIDE COMPONENTS ---
const Hero = () => (
  <div className="h-full w-full flex flex-col items-center justify-center relative px-4 overflow-hidden pt-10 bg-black">
    <div className="relative text-center w-full max-w-6xl mx-auto flex flex-col items-center justify-center">
      <motion.div initial="hidden" animate="visible" variants={fadeUp} className="w-full flex justify-between px-6 md:px-10 absolute top-[-30px] md:top-[-50px] text-white/40 text-[8px] md:text-[10px] font-mono z-30 tracking-widest uppercase">
        <span className="hidden md:inline">MERN Stack Expert</span>
        <span className="hidden md:inline">Ayush Mishra</span>
      </motion.div>
      <motion.h1 initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.2 }} className="text-[16vw] md:text-[10vw] font-anton leading-none tracking-widest z-10 w-full animate-premium-glow">
        PORTFOLIO
      </motion.h1>
      <motion.div initial={{ opacity: 0, rotate: -15, y: 50 }} animate={{ opacity: 1, rotate: -10, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
        <span className="font-caveat text-amber-500 text-5xl md:text-[7rem] drop-shadow-[0_5px_15px_rgba(0,0,0,0.5)]">Creative</span>
      </motion.div>
    </div>
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.8 }} className="mt-16 md:mt-24 border border-white/10 rounded-full px-4 md:px-12 py-2.5 md:py-3 flex items-center gap-3 md:gap-4 max-w-2xl text-center z-20 bg-white/5 backdrop-blur-md">
      <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-amber-500 shrink-0"></div>
      <p className="text-white/80 text-[10px] md:text-sm font-medium tracking-wider leading-tight uppercase font-mono">A Curated Showcase of MERN Applications</p>
      <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-amber-500 shrink-0"></div>
    </motion.div>
  </div>
);

const About = () => (
  <div className="h-full w-full px-6 md:px-20 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-center relative bg-black">
    <motion.div initial="hidden" animate="visible" variants={fadeInLeft} className="flex flex-col relative z-10 mt-12 md:mt-0">
      <h2 className="text-4xl md:text-[5rem] font-anton text-white leading-none">HELLO I'M</h2>
      <div className="relative h-12 md:h-24 -mt-2 md:-mt-8 ml-4 md:ml-10">
        <span className="font-caveat text-amber-500 text-4xl md:text-7xl absolute -rotate-6 drop-shadow-lg">Ayush Mishra</span>
      </div>
      <p className="text-white/60 text-[11px] md:text-base leading-relaxed max-w-md mt-4 md:mt-6 font-light line-clamp-3 md:line-clamp-none">
        I am a <strong className="text-white">Full Stack Developer</strong>, Web Developer and Software Developer with an MCA and 3+ years of experience including internship. I build websites and web applications using <span className="text-white font-medium">React.js, JavaScript, Node.js, Express.js and MongoDB</span>.
      </p>
      <div className="mt-6 md:mt-8 flex gap-4 items-center">
        <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-amber-500"></div>
        <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full border border-amber-500"></div>
      </div>
    </motion.div>
    <motion.div initial="hidden" animate="visible" variants={fadeInRight} className="relative h-[30vh] md:h-[70vh] w-full">
      <FlippableImage containerClassName="w-full h-full relative" imgClassName="grayscale brightness-75 contrast-125 group-hover:scale-105 transition-transform duration-700" frontImg={experience1} backImg={experience} alt="Developer Workspace" roundedClass="rounded-3xl" priority={true}>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>
      </FlippableImage>
      <div className="absolute top-2 right-2 md:top-10 md:right-10 z-20 scale-75 md:scale-100 pointer-events-none"><WavyLine /></div>
    </motion.div>
  </div>
);

const Skills = () => {
  const skills = [
    { num: "01", title: "Frontend and Mobile", desc: "TypeScript, JavaScript, React.js, Next.js, Tailwind CSS, React Native, Expo" },
    { num: "02", title: "Backend and APIs", desc: "Node.js, Express.js, REST APIs, WebSockets, Razorpay, WhatsApp API" },
    { num: "03", title: "Databases and Cloud", desc: "PostgreSQL, MongoDB, Redis, Firebase, Supabase, AWS" },
    { num: "04", title: "Deployment and Tools", desc: "Linux, Docker, Nginx, Git, GitHub, Google Play Console" },
  ];
  return (
    <div className="h-full w-full px-6 md:px-20 flex flex-col justify-center pt-10 md:pt-0 bg-black">
      <motion.div initial="hidden" animate="visible" variants={fadeUp} className="text-center mb-6 md:mb-20 relative">
        <h2 className="text-3xl md:text-[5rem] font-anton text-white leading-none relative z-10">TECH STACK</h2>
        <span className="font-caveat text-amber-500 text-3xl md:text-7xl absolute left-1/2 -translate-x-1/2 top-4 md:top-14 -rotate-6 z-20 drop-shadow-lg">Expertise</span>
        <div className="absolute top-0 right-5 md:right-32 hidden md:block scale-75 md:scale-100 pointer-events-none"><WavyLine /></div>
      </motion.div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 md:gap-x-20 gap-y-4 md:gap-y-12 max-w-5xl mx-auto">
        {skills.map((s, i) => (
          <motion.div key={i} initial="hidden" animate="visible" variants={fadeUp} custom={i} className="flex gap-3 md:gap-6 group">
            <div className="text-3xl md:text-6xl font-anton text-transparent group-hover:text-amber-500 transition-colors duration-300" style={{ WebkitTextStroke: "1px rgba(255,255,255,0.2)" }}>
              {s.num}
            </div>
            <div>
              <h3 className="text-sm md:text-2xl font-bold text-white mb-0.5 md:mb-2 group-hover:text-amber-400 transition-colors">{s.title}</h3>
              <p className="text-white/50 text-[10px] md:text-sm leading-relaxed font-light line-clamp-2 md:line-clamp-none">{s.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const Experience = () => (
  <div className="h-full w-full px-6 md:px-20 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-center bg-black">
    <motion.div initial="hidden" animate="visible" variants={fadeInLeft} className="relative h-[25vh] md:h-[70vh] w-full order-2 md:order-1 mt-4 md:mt-0 flex justify-center md:justify-start items-center">
      <FlippableImage containerClassName="w-full  md:max-w-none h-[30vh] md:h-[70vh] relative" imgClassName="grayscale brightness-50 hover:scale-105 transition-transform duration-700" frontImg={experience} backImg={experience1} alt="Workspace" roundedClass="rounded-[2rem]" priority={true} />
    </motion.div>
    <motion.div initial="hidden" animate="visible" variants={fadeInRight} className="flex flex-col relative z-10 order-1 md:order-2 pt-16 md:pt-0">
      <h2 className="text-3xl md:text-[4rem] font-anton text-white leading-none">WORK HISTORY</h2>
      <div className="relative h-8 md:h-16 ml-2 md:ml-10 -mt-1 md:-mt-2">
        <span className="font-caveat text-amber-500 text-3xl md:text-6xl absolute -rotate-6 drop-shadow-lg">Experience</span>
      </div>
      <div className="mt-4 md:mt-10 space-y-6 md:space-y-10 border-l border-white/10 pl-4 md:pl-8 relative">
        <div className="relative">
          <div className="absolute -left-[23px] md:-left-[39px] top-1 w-3 h-3 md:w-4 md:h-4 bg-amber-500 rounded-full border-[3px] md:border-4 border-black"></div>
          <h3 className="text-white text-sm md:text-lg font-bold">Full Stack Developer</h3>
          <p className="text-amber-500 text-[9px] md:text-xs mb-1 uppercase tracking-widest font-mono">Syntech Solutions | Apr 2025 - Present</p>
          <p className="text-white/60 text-[10px] md:text-sm leading-relaxed font-light line-clamp-2 md:line-clamp-none">Developing and maintaining web applications and improving performance and user experience.</p>
        </div>
        <div className="relative">
          <div className="absolute -left-[23px] md:-left-[39px] top-1 w-3 h-3 md:w-4 md:h-4 bg-white/20 rounded-full border-[3px] md:border-4 border-black"></div>
          <h3 className="text-white text-sm md:text-lg font-bold">Full Stack Developer</h3>
          <p className="text-amber-500 text-[9px] md:text-xs mb-1 uppercase tracking-widest font-mono">Highlight Educare Pvt Ltd | Feb 2024 - Mar 2025</p>
          <p className="text-white/60 text-[10px] md:text-sm leading-relaxed font-light line-clamp-2 md:line-clamp-none">Built web applications with React.js, HTML and CSS and demonstrated software features to clients.</p>
        </div>
        <div className="relative">
          <div className="absolute -left-[23px] md:-left-[39px] top-1 w-3 h-3 md:w-4 md:h-4 bg-white/20 rounded-full border-[3px] md:border-4 border-black"></div>
          <h3 className="text-white text-sm md:text-lg font-bold">Full Stack Developer Intern</h3>
          <p className="text-amber-500 text-[9px] md:text-xs mb-1 uppercase tracking-widest font-mono">Nanostack Pvt Ltd | Jun 2023 - Jan 2024</p>
          <p className="text-white/60 text-[10px] md:text-sm leading-relaxed font-light line-clamp-2 md:line-clamp-none">Built and updated frontend features and supported application usability.</p>
        </div>
      </div>
      <div className="absolute right-0 top-1/4 hidden md:block pointer-events-none"><WavyLine /></div>
    </motion.div>
  </div>
);

const ProjectSlide = ({ num, title, tagline, desc, features, link, frontImg, backImg, reverse, techStack }) => (
  <div className={`h-full w-full px-6 md:px-16 lg:px-24 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center bg-black ${reverse ? "md:flex-row-reverse" : ""}`}>
    <motion.div initial="hidden" animate="visible" variants={reverse ? fadeInRight : fadeInLeft} className={`flex flex-col relative pt-12 md:pt-0 ${reverse ? "md:order-2" : ""}`}>
      <h2 className="text-3xl md:text-[3rem] lg:text-[4rem] font-anton text-white leading-none">PROJECT 0{num}</h2>
      <div className="relative h-10 md:h-16 -mt-1 md:-mt-3">
        <span className="font-caveat text-amber-500 text-2xl md:text-4xl lg:text-5xl absolute -rotate-6 drop-shadow-md">{title}</span>
      </div>
      <p className="text-white/70 text-[11px] md:text-sm leading-relaxed max-w-md mt-2 md:mt-8 mb-4 md:mb-8 font-light line-clamp-4 md:line-clamp-none">{desc}</p>
      <h4 className="text-white font-bold mb-2 md:mb-4 text-[10px] md:text-sm uppercase tracking-widest text-amber-500/80">{tagline}</h4>
      <ul className="space-y-1.5 md:space-y-3">
        {features.map((p, i) => (
          <li key={i} className="flex gap-2 md:gap-4 items-center">
            <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-amber-500 shrink-0"></div>
            <p className="text-white/80 text-[10px] md:text-sm font-light">{p}</p>
          </li>
        ))}
      </ul>
      <a href={link} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="mt-6 md:mt-10 px-5 md:px-8 py-2.5 md:py-3.5 border border-white/20 text-white rounded-full hover:bg-white hover:text-black transition-all font-bold tracking-widest text-[9px] md:text-xs uppercase flex items-center justify-center gap-2 w-max">
        View Live Project <ExternalLinkIcon />
      </a>
    </motion.div>
    <motion.div initial="hidden" animate="visible" variants={reverse ? fadeInLeft : fadeInRight} className={`relative w-full flex justify-center items-center ${reverse ? "md:order-1" : ""}`}>
      <div className={`absolute -top-6 ${reverse ? "left-0" : "right-0"} text-[6px] text-white/30 uppercase tracking-widest font-mono hidden md:block`}>Hover image to flip logic</div>
      <FlippableImage containerClassName="w-full max-w-[320px] sm:max-w-[400px] md:max-w-none md:w-[32rem] lg:w-[40rem] aspect-[2/1] relative" imgClassName="transition-all duration-700" roundedClass="rounded-xl md:rounded-2xl" frontImg={frontImg} backImg={backImg} alt={title} isProject={true} techStack={techStack}>
        <div className="absolute inset-0 flex items-center justify-center bg-transparent transition-colors duration-500 pointer-events-none"></div>
      </FlippableImage>
      <div className={`absolute -bottom-10 ${reverse ? "right-0" : "left-0"} hidden md:block pointer-events-none`}><WavyLine /></div>
    </motion.div>
  </div>
);

const Contact = () => (
  <div className="h-full w-full px-6 md:px-20 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-center bg-black">
    <motion.div initial="hidden" animate="visible" variants={fadeInLeft} className="flex flex-col relative z-10 pt-16 md:pt-0">
      <h2 className="text-3xl md:text-[4rem] font-anton text-white leading-none">CONTACT ME</h2>
      <div className="relative h-10 md:h-16 ml-2 md:ml-10 -mt-1 md:-mt-2">
        <span className="font-caveat text-amber-500 text-4xl md:text-5xl absolute -rotate-6 drop-shadow-lg">Let's connect</span>
      </div>
      <p className="text-white/70 text-[11px] md:text-sm mt-3 md:mt-6 mb-6 md:mb-12 font-light">Looking for a highly skilled MERN Stack developer for your next big project? I'd love to hear from you and discuss how we can build something amazing.</p>
      <div className="space-y-3 md:space-y-3 relative z-50">
        <a href="tel:+918602222494" onClick={(e) => e.stopPropagation()} className="block w-max font-mono text-xs md:text-base text-white hover:text-amber-500">+91 8602222494</a>
        <a href="https://www.linkedin.com/in/ayush-mishra-89a89a341" target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="flex items-center gap-3 md:gap-4 text-white hover:text-amber-500 transition-colors w-max text-xs md:text-base cursor-pointer group">
          <div className="p-2.5 md:p-3 bg-white/5 rounded-full border border-white/10 group-hover:border-amber-500/50 transition-colors"><LinkedinIcon /></div>
          <span className="font-mono uppercase tracking-widest text-[10px] md:text-sm">Ayush Mishra</span>
        </a>
        <a href="mailto:ayushh.mishraa00@gmail.com" onClick={(e) => e.stopPropagation()} className="flex items-center gap-3 md:gap-4 text-white hover:text-amber-500 transition-colors w-max text-xs md:text-base cursor-pointer group">
          <div className="p-2.5 md:p-3 bg-white/5 rounded-full border border-white/10 group-hover:border-amber-500/50 transition-colors"><MailIcon /></div>
          <span className="font-mono uppercase tracking-widest text-[10px] md:text-sm">ayushh.mishraa00@gmail.com</span>
        </a>
      </div>
    </motion.div>
    <motion.div initial="hidden" animate="visible" variants={fadeInRight} className="relative h-[30vh] md:h-[60vh] w-full mt-4 md:mt-0">
      <FlippableImage containerClassName="w-full h-full" imgClassName="grayscale brightness-50 hover:scale-105 transition-transform duration-700" frontImg={contact} backImg={contact1} alt="Contact" roundedClass="rounded-3xl" />
      <div className="absolute top-2 right-2 md:top-20 md:right-10 scale-75 md:scale-100 pointer-events-none"><WavyLine /></div>
    </motion.div>
  </div>
);

const Footer = () => (
  <div className="h-full w-full flex flex-col items-center justify-center relative overflow-hidden text-center px-4 bg-black">
    <motion.div initial="hidden" animate="visible" variants={fadeUp} className="relative z-10 flex flex-col items-center">
      <div className="relative flex flex-col items-center justify-center mb-4 md:mb-8">
        <span className="font-caveat text-amber-500 text-2xl md:text-6xl absolute -top-5 md:-top-16 z-20 -rotate-6 drop-shadow-lg">Let's Build</span>
        <h2 className="text-[14vw] md:text-[10vw] font-anton leading-none tracking-tight animate-premium-glow">TOGETHER</h2>
      </div>
      <a href="mailto:ayushh.mishraa00@gmail.com" onClick={(e) => e.stopPropagation()} className="inline-block mt-2 md:mt-4 px-6 md:px-12 py-2.5 md:py-4 rounded-full border border-white/20 text-white font-bold uppercase tracking-widest text-[10px] md:text-sm hover:bg-white hover:text-black transition-all z-50 relative cursor-pointer">
        ayushh.mishraa00@gmail.com
      </a>
    </motion.div>
    <div className="absolute bottom-6 md:bottom-10 flex w-full justify-between px-6 md:px-10">
      <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-white/20"></div>
      <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-amber-500"></div>
    </div>
  </div>
);

// --- MAIN APP COMPONENT ---
export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = Next (Scroll up), -1 = Prev (Scroll down)
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAnimatingScroll, setIsAnimatingScroll] = useState(false);
  const [touchStart, setTouchStart] = useState({ x: 0, y: 0 });

  const slides = [
    { id: "hero", component: <Hero />, duration: 3000, navTitle: "Home" },
    { id: "about", component: <About />, duration: 5000, navTitle: "About" },
    { id: "skills", component: <Skills />, duration: 4000, navTitle: "Tech Stack" },
    { id: "experience", component: <Experience />, duration: 4000, navTitle: "Experience" },
    {
      id: "proj1", navTitle: "Projects", duration: 5000,
      component: <ProjectSlide num="1" title="AI Gurukul" tagline="AI Learning Platform" desc="An education platform offering experiential AI learning for school students in Grades 5 to 9." features={['Guided Lessons', 'Practical Activities and Assessments', 'Teacher Monitoring']} link="https://aigurukl.com/" frontImg={aigurukl} backImg={aigurukl} techStack="Education • AI Learning" />
    },
    {
      id: "proj2", navTitle: null, duration: 5000,
      component: <ProjectSlide num="2" title="Indus HRMS" tagline="Human Resource Management System" desc="A web-based HR system to manage the workforce from a single dashboard." features={['Attendance and Leave', 'Payroll', 'Employees and Recruitment']} link="https://indushrms.vercel.app/login" frontImg={hrms} backImg={hrms} techStack="HRMS • Dashboard" reverse={true} />
    },
    {
      id: "proj3", navTitle: null, duration: 5000,
      component: <ProjectSlide num="3" title="Aishcraft" tagline="E-Commerce Store" desc="An online store for personalized diaries, planners, journals, photobooks and gifts." features={['Product Categories', 'Wishlist and Cart', 'Bulk Enquiry']} link="https://aishcraft.com/" frontImg={aishcraft} backImg={aishcraft} techStack="E-Commerce" />
    },
    {
      id: "proj4", navTitle: null, duration: 5000,
      component: <ProjectSlide num="4" title="Sneak" tagline="Travel and Trip Planning" desc="A travel platform to discover curated trips by trip planners." features={['Trip Search and Categories', 'Rewards and Invites', 'Community']} link="https://joinsneak.com/" frontImg={sneak} backImg={sneak} techStack="Travel Platform" reverse={true} />
    },
    { id: "contact", component: <Contact />, duration: 4000, navTitle: "Contact" },
    { id: "footer", component: <Footer />, duration: null, navTitle: null },
  ];

  // --- PRELOAD IMAGES ---
  // यह वेबसाइट ओपन होते ही बैकग्राउंड में सारी इमेजेज लोड कर लेगा
  useEffect(() => {
    const imagesToPreload = [
      experience, experience1, contact, contact1, aigurukl, hrms, aishcraft, sneak
    ];
    imagesToPreload.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  // --- AUTO PLAY LOGIC ---
  useEffect(() => {
    if (isMenuOpen) return;
    const currentDuration = slides[currentSlide].duration;
    if (currentDuration !== null) {
      const timer = setTimeout(() => {
        setDirection(1); // Set direction forward for auto-scroll
        setCurrentSlide((prev) => (prev < slides.length - 1 ? prev + 1 : prev));
      }, currentDuration);
      return () => clearTimeout(timer);
    }
  }, [currentSlide, isMenuOpen, slides.length]);

  // Global Fonts & Styling
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      @import url('https://fonts.googleapis.com/css2?family=Anton&family=Caveat:wght@700&display=swap');
      body { background-color: #000; margin: 0; overflow: hidden; touch-action: none; }
      .font-anton { font-family: 'Anton', sans-serif; }
      .font-caveat { font-family: 'Caveat', cursive; }
      body::before {
        content: ""; position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
        background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
        opacity: 0.04; pointer-events: none; z-index: 999;
      }
      .animate-premium-glow {
        color: transparent; -webkit-text-stroke: 1px rgba(255, 255, 255, 0.4);
        animation: premiumPulse 4s ease-in-out infinite alternate;
      }
      @media (min-width: 768px) { .animate-premium-glow { -webkit-text-stroke: 2px rgba(255, 255, 255, 0.3); } }
      @keyframes premiumPulse {
        0% { -webkit-text-stroke-color: rgba(255, 255, 255, 0.2); text-shadow: 0 0 0px rgba(255, 255, 255, 0); }
        100% { -webkit-text-stroke-color: rgba(255, 255, 255, 0.9); text-shadow: 0 0 20px rgba(255, 255, 255, 0.3); }
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  const goToSlide = (index) => {
    setDirection(index > currentSlide ? 1 : -1);
    setCurrentSlide(index);
    setIsMenuOpen(false);
  };

  const triggerCooldown = () => {
    setIsAnimatingScroll(true);
    setTimeout(() => setIsAnimatingScroll(false), 800);
  };

  const handleNextSlide = () => {
    if (isAnimatingScroll || isMenuOpen) return;
    if (currentSlide < slides.length - 1) {
      setDirection(1);
      setCurrentSlide((prev) => prev + 1);
      triggerCooldown();
    }
  };

  const handlePrevSlide = () => {
    if (isAnimatingScroll || isMenuOpen) return;
    if (currentSlide > 0) {
      setDirection(-1);
      setCurrentSlide((prev) => prev - 1);
      triggerCooldown();
    }
  };

  const handleWheel = (e) => {
    if (Math.abs(e.deltaY) > 30) {
      if (e.deltaY > 0) handleNextSlide();
      else handlePrevSlide();
    }
  };

  const handleTouchStart = (e) => setTouchStart({ x: e.touches[0].clientX, y: e.touches[0].clientY });

  const handleTouchEnd = (e) => {
    const deltaX = touchStart.x - e.changedTouches[0].clientX;
    const deltaY = touchStart.y - e.changedTouches[0].clientY;
    if (Math.abs(deltaX) > 50 || Math.abs(deltaY) > 50) {
      if (Math.abs(deltaX) > Math.abs(deltaY)) {
        if (deltaX > 50) handleNextSlide(); else handlePrevSlide();
      } else {
        if (deltaY > 50) handleNextSlide(); else handlePrevSlide();
      }
    }
  };

  const handleScreenClick = (e) => {
    if (e.target.closest("a") || e.target.closest("button") || isMenuOpen) return;
    const screenWidth = window.innerWidth;
    if (e.clientX > screenWidth / 2) {
      if (currentSlide < slides.length - 1) {
        setDirection(1);
        setCurrentSlide((prev) => prev + 1);
      }
    } else {
      if (currentSlide > 0) {
        setDirection(-1);
        setCurrentSlide((prev) => prev - 1);
      }
    }
  };

  return (
    <div className="bg-black h-screen w-screen text-white font-sans overflow-hidden relative selection:bg-amber-500 selection:text-black" onWheel={handleWheel} onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
      
      {/* --- RESPONSIVE NAVBAR --- */}
      <AnimatePresence>
        <motion.nav initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="absolute top-0 w-full z-50 px-5 py-4 md:px-12 flex justify-between items-center mt-2 mix-blend-difference pointer-events-none">
          <div className="flex items-center gap-2 md:gap-3 cursor-pointer pointer-events-auto" onClick={() => goToSlide(0)}>
            <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-amber-500 hidden md:block shadow-[0_0_8px_rgba(245,158,11,0.8)]"></div>
            <div className="text-white font-bold text-base md:text-2xl tracking-widest uppercase font-anton drop-shadow-md">
              <WavyLine />
            </div>
          </div>
          <div className="hidden md:flex gap-8 items-center bg-white/5 px-8 py-3 rounded-full border border-white/10 backdrop-blur-md pointer-events-auto">
            {slides.map((slide, index) => {
              if (!slide.navTitle) return null;
              return (
                <button key={index} onClick={(e) => { e.stopPropagation(); goToSlide(index); }} className={`text-[10px] uppercase tracking-widest font-mono transition-all duration-300 ${currentSlide === index ? "text-amber-500 font-bold scale-110 drop-shadow-[0_0_5px_rgba(245,158,11,0.5)]" : "text-white/60 hover:text-white"}`}>
                  {slide.navTitle}
                </button>
              );
            })}
          </div>
          <button className="md:hidden text-white bg-white/10 p-2 rounded-full backdrop-blur-md border border-white/20 pointer-events-auto" onClick={(e) => { e.stopPropagation(); setIsMenuOpen(true); }}>
            <MenuIcon />
          </button>
        </motion.nav>
      </AnimatePresence>

      {/* --- MOBILE FULLSCREEN MENU --- */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div initial={{ opacity: 0, backdropFilter: "blur(0px)" }} animate={{ opacity: 1, backdropFilter: "blur(20px)" }} exit={{ opacity: 0, backdropFilter: "blur(0px)" }} className="fixed inset-0 z-[100] bg-black/90 flex flex-col items-center justify-center">
            <button onClick={() => setIsMenuOpen(false)} className="absolute top-6 right-6 text-white bg-white/10 p-2 rounded-full border border-white/20">
              <CloseIcon />
            </button>
            <div className="flex flex-col gap-8 text-center">
              {slides.map((slide, index) => {
                if (!slide.navTitle) return null;
                return (
                  <motion.button key={index} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1, transition: { delay: index * 0.05 } }} onClick={(e) => { e.stopPropagation(); goToSlide(index); }} className={`text-3xl font-anton tracking-widest uppercase ${currentSlide === index ? "text-amber-500" : "text-white hover:text-amber-500"}`}>
                    {slide.navTitle}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- MAIN SLIDES RENDERER (CLICKABLE) --- */}
      <div className="h-full w-full relative z-10 cursor-pointer" onClick={handleScreenClick}>
        {/* custom={direction} पास करने से framer motion को पता चलता है कि कौन सी दिशा में स्लाइड करनी है */}
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="h-full w-full absolute inset-0"
          >
            {slides[currentSlide].component}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}