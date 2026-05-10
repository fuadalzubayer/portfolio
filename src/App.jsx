import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["About", "Services", "Projects", "Skills", "Testimonials", "Contact"];

const SERVICES = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253" />
      </svg>
    ),
    title: "WordPress Development",
    desc: "Custom themes, plugins, and full-site builds engineered for performance. From landing pages to complex multi-site networks with clean, maintainable code.",
    tags: ["Custom Themes", "Plugin Dev", "Gutenberg", "ACF"],
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
      </svg>
    ),
    title: "WooCommerce Development",
    desc: "End-to-end eCommerce solutions — product setup, payment gateways, shipping logic, and performance-optimized storefronts that convert.",
    tags: ["WooCommerce", "Payment APIs", "Subscriptions", "Inventory"],
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
      </svg>
    ),
    title: "Landing Page Design",
    desc: "High-converting landing pages built with Elementor or custom code. Optimised for speed, aesthetics, and lead generation from day one.",
    tags: ["Elementor", "Figma", "A/B Testing", "CRO"],
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
      </svg>
    ),
    title: "Business Website Design",
    desc: "Polished, brand-aligned corporate websites that build trust and drive enquiries. Mobile-first, SEO-ready, and built for growth.",
    tags: ["Corporate", "Responsive", "SEO", "Brand Identity"],
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
      </svg>
    ),
    title: "Website Redesign",
    desc: "Transform outdated websites into modern, high-performance platforms. Full audits, UX improvements, and seamless migration with zero downtime.",
    tags: ["UX Audit", "Migration", "Performance", "Modernization"],
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349m-16.5 11.65V9.35m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016c.896 0 1.7-.393 2.25-1.016a3.001 3.001 0 003.75.614m-16.5 0a3.004 3.004 0 01-.621-4.72L4.318 3.44A1.5 1.5 0 015.378 3h13.243a1.5 1.5 0 011.06.44l1.19 1.189a3 3 0 01-.621 4.72m-13.5 8.65h3.75a.75.75 0 00.75-.75V13.5a.75.75 0 00-.75-.75H6.75a.75.75 0 00-.75.75v3.75c0 .415.336.75.75.75z" />
      </svg>
    ),
    title: "eCommerce Solutions",
    desc: "Complete online store builds on WooCommerce, Shopify, or Webflow. Custom product pages, checkout flows, and post-launch growth support.",
    tags: ["Shopify", "WooCommerce", "Webflow", "Checkout UX"],
  },
];

const PROJECTS = [
  {
    title: "LockBox AI",
    url: "https://lockboxai.com/",
    category: "AI · SaaS Platform",
    desc: "AI-powered secure storage and smart business platform with modern UI/UX. Features cutting-edge interface design, seamless onboarding flows, and enterprise-grade security architecture.",
    tech: ["WordPress", "Custom UI", "AI Integration", "Modern UX"],
    color: "#a78bfa",
    gradientFrom: "rgba(167,139,250,0.12)",
    gradientTo: "rgba(109,40,217,0.04)",
    borderColor: "rgba(167,139,250,0.2)",
    dotColor: "#a78bfa",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="1.3" className="w-9 h-9">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
      </svg>
    ),
  },
  {
    title: "RMS Corp BD",
    url: "https://rmscorpbd.com/",
    category: "Corporate · Business",
    desc: "Professional corporate business website with responsive modern design. Clean typography, structured information architecture, and optimised for business conversions and brand credibility.",
    tech: ["WordPress", "Elementor", "Custom Theme", "SEO"],
    color: "#34d399",
    gradientFrom: "rgba(52,211,153,0.12)",
    gradientTo: "rgba(5,150,105,0.04)",
    borderColor: "rgba(52,211,153,0.2)",
    dotColor: "#34d399",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="1.3" className="w-9 h-9">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
      </svg>
    ),
  },
  {
    title: "Ripplix",
    url: "https://www.ripplix.com/",
    category: "Creative Agency",
    desc: "Contributed to the development and design of this modern creative agency website as part of the team. Bold visual identity, smooth animations, and a memorable digital presence.",
    tech: ["Team Collaboration", "Web Design", "Animation", "Creative UI"],
    color: "#38bdf8",
    gradientFrom: "rgba(56,189,248,0.12)",
    gradientTo: "rgba(2,132,199,0.04)",
    borderColor: "rgba(56,189,248,0.2)",
    dotColor: "#38bdf8",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="1.3" className="w-9 h-9">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
      </svg>
    ),
  },
];

const UPCOMING = [
  { label: "SaaS Dashboard UI", tag: "In Progress" },
  { label: "Multi-vendor Marketplace", tag: "Coming Soon" },
  { label: "Real Estate Platform", tag: "Coming Soon" },
];

const SKILLS = [
  { name: "WordPress", level: 97, color: "#a78bfa" },
  { name: "WooCommerce", level: 94, color: "#34d399" },
  { name: "Elementor / Divi", level: 95, color: "#38bdf8" },
  { name: "PHP & MySQL", level: 85, color: "#fb923c" },
  { name: "JavaScript / React", level: 80, color: "#fbbf24" },
  { name: "Shopify / Webflow", level: 82, color: "#f472b6" },
  { name: "CSS / Tailwind", level: 90, color: "#a3e635" },
  { name: "Figma / UI Design", level: 83, color: "#c084fc" },
];

const TESTIMONIALS = [
  {
    name: "Sarah Mitchell",
    role: "Founder, LuxeThreads",
    avatar: "SM",
    text: "Fuad transformed our site into a blazing-fast WooCommerce powerhouse. Sales tripled in the first quarter. He's not just a developer — he's a strategic partner.",
    rating: 5,
    color: "#a78bfa",
  },
  {
    name: "James Kowalski",
    role: "CTO, MedCorp Australia",
    avatar: "JK",
    text: "Delivered on time, under budget, and with zero bugs at launch. Fuad's attention to detail and communication throughout the project was exceptional.",
    rating: 5,
    color: "#34d399",
  },
  {
    name: "Priya Nair",
    role: "CEO, SoftX Agency",
    avatar: "PN",
    text: "We brought Fuad in as our lead WordPress developer and he exceeded every expectation. His ability to translate complex designs into clean code is remarkable.",
    rating: 5,
    color: "#fb923c",
  },
  {
    name: "Tom Bergmann",
    role: "Marketing Director, EcoCart",
    avatar: "TB",
    text: "Our multi-vendor marketplace was a complex project. Fuad handled it with calm professionalism, built exactly what we envisioned, and trained our team post-launch.",
    rating: 5,
    color: "#38bdf8",
  },
];

const SOCIAL_LINKS = [
  {
    name: "Email",
    href: "mailto:fuadalzubayer4550@gmail.com",
    display: "fuadalzubayer4550@gmail.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/fuad-al-zubayer/",
    display: "/in/fuad-al-zubayer",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/fuad.al.zubayer/",
    display: "/fuad.al.zubayer",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    name: "Upwork",
    href: "https://www.upwork.com/",
    display: "Hire on Upwork",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.546-1.405 0-2.543-1.14-2.543-2.546V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3-2.439-5.438-5.439-5.438z" />
      </svg>
    ),
  },
];

function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function SkillBar({ name, level, color, delay }) {
  const [ref, inView] = useInView(0.1);
  return (
    <div ref={ref} className="mb-5">
      <div className="flex justify-between mb-2">
        <span style={{ color: "#94a3b8", fontSize: 14, fontWeight: 500 }}>{name}</span>
        <span style={{ color, fontSize: 13, fontWeight: 600 }}>{level}%</span>
      </div>
      <div style={{ height: 5, background: "rgba(255,255,255,0.06)", borderRadius: 99, overflow: "hidden" }}>
        <div style={{
          height: "100%", borderRadius: 99,
          width: inView ? `${level}%` : "0%",
          background: `linear-gradient(90deg, ${color}55, ${color})`,
          boxShadow: inView ? `0 0 8px ${color}44` : "none",
          transition: `width 1s cubic-bezier(.4,0,.2,1) ${delay}ms`,
        }} />
      </div>
    </div>
  );
}

function FadeIn({ children, className = "", delay = 0 }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} className={className} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(22px)",
      transition: `opacity 0.65s cubic-bezier(.4,0,.2,1) ${delay}ms, transform 0.65s cubic-bezier(.4,0,.2,1) ${delay}ms`,
    }}>
      {children}
    </div>
  );
}

export default function Portfolio() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeT, setActiveT] = useState(0);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [formState, setFormState] = useState("idle");
  const [heroVisible, setHeroVisible] = useState(false);
  const [mouse, setMouse] = useState({ x: -999, y: -999 });

  useEffect(() => { setTimeout(() => setHeroVisible(true), 80); }, []);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  useEffect(() => {
    const fn = (e) => setMouse({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", fn);
    return () => window.removeEventListener("mousemove", fn);
  }, []);
  useEffect(() => {
    const t = setInterval(() => setActiveT(p => (p + 1) % TESTIMONIALS.length), 5200);
    return () => clearInterval(t);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const handleSend = () => {
    if (!form.name || !form.email || !form.subject || !form.message) return;
    setFormState("sending");
    setTimeout(() => {
      setFormState("sent");
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setFormState("idle"), 5000);
    }, 1600);
  };

  const ha = (delay = 0) => ({
    opacity: heroVisible ? 1 : 0,
    transform: heroVisible ? "translateY(0)" : "translateY(18px)",
    transition: `opacity 0.7s cubic-bezier(.4,0,.2,1) ${delay}ms, transform 0.7s cubic-bezier(.4,0,.2,1) ${delay}ms`,
  });

  const S = {
    bg: "#07090f",
    glass: { background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", backdropFilter: "blur(16px)" },
    purple: "#7c3aed",
    purpleLight: "#a78bfa",
    inputBg: { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)", color: "#e2e8f0", borderRadius: 12, padding: "12px 16px", fontSize: 14, width: "100%", outline: "none" },
  };

  return (
    <div style={{ background: S.bg, fontFamily: "'DM Sans', system-ui, sans-serif", color: "#e2e8f0", minHeight: "100vh", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800&family=Syne:wght@600;700;800&display=swap');
        .syne { font-family: 'Syne', sans-serif !important; }
        .g-text { background: linear-gradient(120deg,#a78bfa 0%,#60a5fa 50%,#34d399 100%); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; }
        .g-text-p { background: linear-gradient(90deg,#a78bfa,#818cf8); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; }
        .orb { position:absolute; border-radius:50%; filter:blur(90px); pointer-events:none; }
        .grid-bg { background-image: linear-gradient(rgba(124,58,237,.04) 1px,transparent 1px), linear-gradient(90deg,rgba(124,58,237,.04) 1px,transparent 1px); background-size:70px 70px; }
        .btn-pri { background:linear-gradient(135deg,#7c3aed,#6d28d9); box-shadow:0 0 0 1px rgba(139,92,246,.3),0 4px 20px rgba(124,58,237,.35); transition:all .25s; }
        .btn-pri:hover { box-shadow:0 0 0 1px rgba(139,92,246,.5),0 8px 28px rgba(124,58,237,.5); transform:translateY(-1px); }
        .btn-sec { border:1px solid rgba(255,255,255,.1); background:rgba(255,255,255,.04); transition:all .25s; }
        .btn-sec:hover { border-color:rgba(167,139,250,.4); background:rgba(167,139,250,.08); transform:translateY(-1px); }
        .nav-lnk { position:relative; transition:color .2s; }
        .nav-lnk::after { content:''; position:absolute; bottom:-3px; left:0; width:0; height:1px; background:#a78bfa; transition:width .25s; }
        .nav-lnk:hover::after { width:100%; }
        .nav-lnk:hover { color:#c4b5fd; }
        .card-hover { transition:all .3s cubic-bezier(.4,0,.2,1); }
        .card-hover:hover { background:rgba(255,255,255,.05); border-color:rgba(167,139,250,.25) !important; transform:translateY(-3px); }
        .proj-card { transition:all .35s cubic-bezier(.4,0,.2,1); }
        .proj-card:hover { transform:translateY(-5px); border-color:rgba(255,255,255,.13) !important; }
        .proj-card:hover .arrow-icon { opacity:1; transform:translateX(0); }
        .arrow-icon { opacity:0; transform:translateX(-5px); transition:all .25s; }
        .pulse { animation:pls 2s cubic-bezier(.4,0,.6,1) infinite; }
        @keyframes pls { 0%,100%{opacity:1} 50%{opacity:.25} }
        .tag { font-size:11px; font-weight:500; letter-spacing:.03em; padding:3px 10px; border-radius:99px; background:rgba(167,139,250,.1); border:1px solid rgba(167,139,250,.2); color:#c4b5fd; display:inline-block; }
        input:focus, textarea:focus, select:focus { border-color:#7c3aed !important; box-shadow:0 0 0 3px rgba(124,58,237,.15) !important; outline:none; }
        ::-webkit-scrollbar { width:3px; }
        ::-webkit-scrollbar-track { background:#07090f; }
        ::-webkit-scrollbar-thumb { background:rgba(167,139,250,.25); border-radius:4px; }
        select option { background:#0f1117; }
      `}</style>

      {/* Cursor glow */}
      <div style={{ position:"fixed", left:mouse.x-160, top:mouse.y-160, width:320, height:320, borderRadius:"50%", background:"radial-gradient(circle,rgba(124,58,237,.07) 0%,transparent 70%)", pointerEvents:"none", zIndex:9999, transition:"left .08s,top .08s" }} />

      {/* ── NAV */}
      <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:40, transition:"all .5s",
        background: scrolled ? "rgba(7,9,15,.9)" : "transparent",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,.06)" : "1px solid transparent",
        backdropFilter: scrolled ? "blur(24px)" : "none",
      }}>
        <div style={{ maxWidth:1280, margin:"0 auto", padding:"14px 24px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div style={{ display:"flex", alignItems:"center", gap:10, cursor:"pointer" }} onClick={() => scrollTo("hero")}>
            <div className="btn-pri syne" style={{ width:32, height:32, borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontWeight:700, fontSize:15 }}>F</div>
            <span className="syne" style={{ fontSize:17, fontWeight:700, color:"#fff" }}>Fuad<span style={{ color:"#a78bfa" }}>.</span></span>
          </div>

          <div style={{ display:"flex", alignItems:"center", gap:32 }} className="hidden-mobile">
            {NAV_LINKS.map(l => (
              <button key={l} onClick={() => scrollTo(l.toLowerCase())} className="nav-lnk" style={{ fontSize:14, color:"#94a3b8", fontWeight:500, background:"none", border:"none", cursor:"pointer" }}>{l}</button>
            ))}
          </div>

          <div className="hidden-mobile">
            <a href="mailto:fuadalzubayer4550@gmail.com" className="btn-pri" style={{ color:"#fff", fontSize:14, fontWeight:600, padding:"10px 22px", borderRadius:12, textDecoration:"none", display:"inline-block" }}>
              Hire Me
            </a>
          </div>

          <button onClick={() => setMenuOpen(!menuOpen)} className="show-mobile" style={{ background:"none", border:"none", cursor:"pointer", padding:8, color:"#94a3b8", position:"relative", width:32, height:32 }}>
            <span style={{ position:"absolute", left:6, top:8, width:20, height:2, background:"currentColor", borderRadius:2, transition:"all .2s", transform: menuOpen ? "rotate(45deg) translate(3px,5px)" : "none" }} />
            <span style={{ position:"absolute", left:6, top:15, width:20, height:2, background:"currentColor", borderRadius:2, transition:"all .2s", opacity: menuOpen ? 0 : 1 }} />
            <span style={{ position:"absolute", left:6, top:22, width:20, height:2, background:"currentColor", borderRadius:2, transition:"all .2s", transform: menuOpen ? "rotate(-45deg) translate(3px,-5px)" : "none" }} />
          </button>
        </div>

        <style>{`
          @media(min-width:768px){ .hidden-mobile{display:flex!important} .show-mobile{display:none!important} }
          @media(max-width:767px){ .hidden-mobile{display:none!important} .show-mobile{display:block!important} .mobile-menu{display:${menuOpen?"flex":"none"}!important} }
        `}</style>

        <div className="mobile-menu" style={{ flexDirection:"column", gap:16, padding:"20px 24px", background:"rgba(7,9,15,.97)", borderTop:"1px solid rgba(255,255,255,.06)", display:"none" }}>
          {NAV_LINKS.map(l => (
            <button key={l} onClick={() => scrollTo(l.toLowerCase())} style={{ textAlign:"left", color:"#cbd5e1", fontWeight:500, background:"none", border:"none", cursor:"pointer", fontSize:15, padding:"4px 0" }}>{l}</button>
          ))}
          <a href="mailto:fuadalzubayer4550@gmail.com" className="btn-pri" style={{ color:"#fff", fontSize:14, fontWeight:600, padding:"12px 22px", borderRadius:12, textDecoration:"none", textAlign:"center", marginTop:4 }}>Hire Me</a>
        </div>
      </nav>

      {/* ── HERO */}
      <section id="hero" className="grid-bg" style={{ position:"relative", minHeight:"100vh", display:"flex", alignItems:"center", overflow:"hidden" }}>
        <div className="orb" style={{ width:500, height:500, top:-100, right:-100, background:"rgba(124,58,237,.12)" }} />
        <div className="orb" style={{ width:360, height:360, bottom:0, left:-80, background:"rgba(52,211,153,.07)" }} />
        <div className="orb" style={{ width:260, height:260, top:"40%", left:"35%", background:"rgba(56,189,248,.05)" }} />

        <div style={{ maxWidth:1280, margin:"0 auto", padding:"130px 24px 96px", position:"relative", zIndex:10, width:"100%" }}>
          <div style={{ maxWidth:780 }}>
            <div style={{ ...ha(0), display:"inline-flex", alignItems:"center", gap:10, ...S.glass, borderRadius:99, padding:"8px 16px", marginBottom:32 }}>
              <span className="pulse" style={{ width:8, height:8, borderRadius:"50%", background:"#34d399", flexShrink:0, display:"inline-block" }} />
              <span style={{ fontSize:13, color:"#cbd5e1", fontWeight:500 }}>Available for freelance · Melbourne, AU 🇦🇺</span>
            </div>

            <h1 className="syne" style={{ ...ha(80), fontSize:"clamp(2.8rem,6.5vw,5rem)", fontWeight:800, lineHeight:1.05, marginBottom:24, color:"#fff" }}>
              WordPress &<br />
              <span className="g-text">eCommerce</span><br />
              Developer
            </h1>

            <p style={{ ...ha(160), color:"#94a3b8", fontSize:"clamp(1rem,2vw,1.15rem)", maxWidth:520, lineHeight:1.7, marginBottom:40 }}>
              Hi, I'm <strong style={{ color:"#fff" }}>Fuad Al Zubayer</strong> — a Melbourne-based IT student and web developer with <strong className="g-text-p">4+ years</strong> of experience building fast, beautiful websites and WooCommerce stores for clients worldwide.
            </p>

            <div style={{ ...ha(240), display:"flex", flexWrap:"wrap", gap:12 }}>
              <button onClick={() => scrollTo("projects")} className="btn-pri" style={{ color:"#fff", fontWeight:600, padding:"14px 28px", borderRadius:12, display:"inline-flex", alignItems:"center", gap:8, fontSize:15 }}>
                View Projects
                <svg viewBox="0 0 20 20" fill="currentColor" style={{ width:16, height:16 }}><path fillRule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clipRule="evenodd" /></svg>
              </button>
              <button onClick={() => scrollTo("contact")} className="btn-sec" style={{ color:"#fff", fontWeight:600, padding:"14px 28px", borderRadius:12, fontSize:15 }}>
                Get in Touch
              </button>
            </div>

            <div style={{ ...ha(340), display:"flex", flexWrap:"wrap", gap:40, marginTop:56, paddingTop:40, borderTop:"1px solid rgba(255,255,255,.06)" }}>
              {[["4+","Years Experience"],["60+","Projects Done"],["98%","Client Satisfaction"],["15+","Happy Clients"]].map(([n,l]) => (
                <div key={l}>
                  <div className="syne g-text" style={{ fontSize:30, fontWeight:700 }}>{n}</div>
                  <div style={{ fontSize:12, color:"#475569", marginTop:2 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ position:"absolute", bottom:32, left:"50%", transform:"translateX(-50%)", display:"flex", flexDirection:"column", alignItems:"center", gap:8, opacity:.3 }}>
          <span style={{ fontSize:10, letterSpacing:"0.18em", textTransform:"uppercase", color:"#64748b" }}>Scroll</span>
          <div style={{ width:1, height:32, background:"linear-gradient(to bottom,#64748b,transparent)" }} />
        </div>
      </section>

      {/* ── ABOUT */}
      <section id="about" style={{ padding:"112px 0", position:"relative" }}>
        <div className="orb" style={{ width:380, height:380, top:0, right:0, background:"rgba(56,189,248,.06)" }} />
        <div style={{ maxWidth:1280, margin:"0 auto", padding:"0 24px" }}>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:64, alignItems:"center" }}>

            <FadeIn>
              <div style={{ maxWidth:420, position:"relative" }}>
                <div className="grid-bg" style={{ ...S.glass, borderRadius:28, aspectRatio:"1/1", position:"relative", display:"flex", alignItems:"center", justifyContent:"center", overflow:"hidden" }}>
                  <div style={{ textAlign:"center", position:"relative", zIndex:1, padding:32 }}>
                    <div style={{ width:112, height:112, borderRadius:20, margin:"0 auto 24px", display:"flex", alignItems:"center", justifyContent:"center", fontSize:48, ...S.glass, border:"1px solid rgba(167,139,250,.25)", boxShadow:"0 0 40px rgba(124,58,237,.15)" }}>👨‍💻</div>
                    <div className="syne" style={{ fontSize:22, fontWeight:700, color:"#fff", marginBottom:4 }}>Fuad Al Zubayer</div>
                    <div style={{ fontSize:13, fontWeight:600, color:"#a78bfa", marginBottom:4 }}>WordPress & eCommerce Developer</div>
                    <div style={{ fontSize:12, color:"#475569" }}>📍 Melbourne, Victoria, Australia</div>
                  </div>
                  <div style={{ position:"absolute", top:16, right:16, ...S.glass, borderRadius:12, padding:"8px 14px" }}>
                    <div style={{ fontSize:10, color:"#475569", textTransform:"uppercase", letterSpacing:"0.1em" }}>Studying</div>
                    <div style={{ fontSize:12, fontWeight:600, color:"#fff", marginTop:2 }}>BSc Information Technology</div>
                  </div>
                  <div style={{ position:"absolute", bottom:16, left:16, ...S.glass, borderRadius:12, padding:"8px 14px", display:"flex", alignItems:"center", gap:8 }}>
                    <span className="pulse" style={{ width:7, height:7, borderRadius:"50%", background:"#34d399", display:"inline-block" }} />
                    <span style={{ fontSize:12, fontWeight:500, color:"#34d399" }}>Open to new projects</span>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={120}>
              <div>
                <div style={{ display:"inline-flex", alignItems:"center", gap:8, fontSize:11, fontWeight:700, letterSpacing:"0.15em", textTransform:"uppercase", color:"#a78bfa", marginBottom:20 }}>
                  <div style={{ width:24, height:1, background:"#a78bfa" }} />
                  About Me
                </div>
                <h2 className="syne" style={{ fontSize:"clamp(2rem,4vw,3rem)", fontWeight:800, color:"#fff", lineHeight:1.15, marginBottom:20 }}>
                  Building the web,<br /><span className="g-text">one pixel at a time</span>
                </h2>
                <p style={{ color:"#94a3b8", lineHeight:1.75, marginBottom:16, fontSize:15 }}>
                  I'm a passionate WordPress and WooCommerce developer based in Melbourne, Australia, currently pursuing my IT degree while running a boutique development practice. With <strong style={{ color:"#fff" }}>4+ years of hands-on experience</strong>, I've delivered projects for startups, agencies, and brands across Australia and internationally.
                </p>
                <p style={{ color:"#94a3b8", lineHeight:1.75, marginBottom:32, fontSize:15 }}>
                  As a <strong style={{ color:"#fff" }}>co-founder of SoftX Agency</strong>, I've sharpened my skills in delivering under tight deadlines and building scalable, maintainable codebases. I'm proficient in Elementor, Shopify, Webflow, React, and a wide ecosystem of modern web tools.
                </p>

                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:28 }}>
                  {[["🎓","IT Student","RMIT University, Melbourne"],["🏢","Co-founder","SoftX Agency"],["🌏","Global Reach","AU, UK, USA & beyond"],["⚡","Fast Delivery","Avg. 2-week turnaround"]].map(([icon,t,s]) => (
                    <div key={t} className="card-hover" style={{ ...S.glass, borderRadius:16, padding:16, cursor:"default" }}>
                      <div style={{ fontSize:20, marginBottom:8 }}>{icon}</div>
                      <div style={{ fontSize:13, fontWeight:600, color:"#fff" }}>{t}</div>
                      <div style={{ fontSize:11, color:"#475569", marginTop:2 }}>{s}</div>
                    </div>
                  ))}
                </div>

                <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginBottom:28 }}>
                  {["WordPress","WooCommerce","Elementor","Shopify","Webflow","React","PHP","Figma"].map(t => <span key={t} className="tag">{t}</span>)}
                </div>

                <button onClick={() => scrollTo("contact")} className="btn-pri" style={{ color:"#fff", fontWeight:600, padding:"13px 28px", borderRadius:12, fontSize:15 }}>
                  Work With Me →
                </button>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── SERVICES */}
      <section id="services" style={{ padding:"112px 0", position:"relative", background:"rgba(255,255,255,.012)" }}>
        <div className="orb" style={{ width:440, height:440, top:-80, right:-60, background:"rgba(124,58,237,.07)" }} />
        <div style={{ maxWidth:1280, margin:"0 auto", padding:"0 24px" }}>
          <FadeIn className="" style={{ textAlign:"center", marginBottom:64 }}>
            <div style={{ display:"inline-flex", alignItems:"center", gap:8, fontSize:11, fontWeight:700, letterSpacing:"0.15em", textTransform:"uppercase", color:"#a78bfa", marginBottom:16 }}>
              <div style={{ width:20, height:1, background:"#a78bfa" }} />Services<div style={{ width:20, height:1, background:"#a78bfa" }} />
            </div>
            <h2 className="syne" style={{ fontSize:"clamp(2rem,4vw,3rem)", fontWeight:800, color:"#fff", marginBottom:16 }}>
              What I <span className="g-text">Build For You</span>
            </h2>
            <p style={{ color:"#94a3b8", fontSize:16, maxWidth:480, margin:"0 auto" }}>
              Full-spectrum WordPress and eCommerce expertise — design, development, and performance.
            </p>
          </FadeIn>

          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:18 }}>
            {SERVICES.map((s, i) => (
              <FadeIn key={s.title} delay={i * 65}>
                <div className="card-hover" style={{ ...S.glass, borderRadius:20, padding:28, height:"100%", cursor:"default" }}>
                  <div style={{ width:44, height:44, borderRadius:12, display:"flex", alignItems:"center", justifyContent:"center", background:"rgba(124,58,237,.12)", border:"1px solid rgba(124,58,237,.2)", color:"#a78bfa", marginBottom:20 }}>
                    {s.icon}
                  </div>
                  <div className="syne" style={{ fontSize:17, fontWeight:700, color:"#fff", marginBottom:10 }}>{s.title}</div>
                  <p style={{ color:"#94a3b8", fontSize:13.5, lineHeight:1.7, marginBottom:18 }}>{s.desc}</p>
                  <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
                    {s.tags.map(t => <span key={t} className="tag">{t}</span>)}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECTS */}
      <section id="projects" style={{ padding:"112px 0", position:"relative" }}>
        <div className="orb" style={{ width:380, height:380, bottom:0, left:0, background:"rgba(52,211,153,.06)" }} />
        <div style={{ maxWidth:1280, margin:"0 auto", padding:"0 24px" }}>
          <FadeIn>
            <div style={{ textAlign:"center", marginBottom:64 }}>
              <div style={{ display:"inline-flex", alignItems:"center", gap:8, fontSize:11, fontWeight:700, letterSpacing:"0.15em", textTransform:"uppercase", color:"#a78bfa", marginBottom:16 }}>
                <div style={{ width:20, height:1, background:"#a78bfa" }} />Portfolio<div style={{ width:20, height:1, background:"#a78bfa" }} />
              </div>
              <h2 className="syne" style={{ fontSize:"clamp(2rem,4vw,3rem)", fontWeight:800, color:"#fff", marginBottom:16 }}>
                Featured <span className="g-text">Projects</span>
              </h2>
              <p style={{ color:"#94a3b8", fontSize:16, maxWidth:480, margin:"0 auto" }}>
                Real-world work — live, shipped, and performing. Click any card to visit the site.
              </p>
            </div>
          </FadeIn>

          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:18, marginBottom:18 }}>
            {PROJECTS.map((p, i) => (
              <FadeIn key={p.title} delay={i * 90}>
                <a href={p.url} target="_blank" rel="noopener noreferrer" style={{ display:"block", height:"100%", textDecoration:"none" }}>
                  <div className="proj-card" style={{ ...S.glass, borderRadius:22, overflow:"hidden", height:"100%", border:`1px solid ${p.borderColor}` }}>
                    {/* Header */}
                    <div style={{ padding:28, background:`linear-gradient(135deg,${p.gradientFrom},${p.gradientTo})`, borderBottom:"1px solid rgba(255,255,255,.05)" }}>
                      <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:16 }}>
                        <div style={{ width:54, height:54, borderRadius:14, display:"flex", alignItems:"center", justifyContent:"center", ...S.glass }}>
                          {p.icon}
                        </div>
                        <span style={{ fontSize:10, fontWeight:700, letterSpacing:"0.1em", textTransform:"uppercase", padding:"4px 12px", borderRadius:99, background:`${p.color}18`, color:p.color, border:`1px solid ${p.color}30` }}>
                          {p.category}
                        </span>
                      </div>
                      <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                        <span style={{ width:6, height:6, borderRadius:"50%", background:p.dotColor, display:"inline-block" }} />
                        <span style={{ fontSize:11, color:"#64748b", fontWeight:500 }}>{p.url.replace("https://","").replace("www.","")}</span>
                      </div>
                    </div>

                    {/* Body */}
                    <div style={{ padding:28 }}>
                      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:10 }}>
                        <div className="syne" style={{ fontSize:17, fontWeight:700, color:"#fff" }}>{p.title}</div>
                        <span className="arrow-icon" style={{ color:"#64748b" }}>
                          <svg viewBox="0 0 20 20" fill="currentColor" style={{ width:16, height:16 }}>
                            <path fillRule="evenodd" d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z" clipRule="evenodd" />
                          </svg>
                        </span>
                      </div>
                      <p style={{ color:"#94a3b8", fontSize:13.5, lineHeight:1.7, marginBottom:18 }}>{p.desc}</p>
                      <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
                        {p.tech.map(t => (
                          <span key={t} style={{ fontSize:11, fontWeight:500, padding:"3px 10px", borderRadius:99, background:`${p.color}14`, color:p.color, border:`1px solid ${p.color}28` }}>{t}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </a>
              </FadeIn>
            ))}
          </div>

          {/* Upcoming */}
          <FadeIn delay={280}>
            <div style={{ ...S.glass, borderRadius:20, padding:24, border:"1px dashed rgba(255,255,255,.1)" }}>
              <div style={{ display:"flex", flexWrap:"wrap", alignItems:"center", justifyContent:"space-between", gap:16, marginBottom:20 }}>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, letterSpacing:"0.12em", textTransform:"uppercase", color:"#475569" }}>More Coming Soon</div>
                  <div className="syne" style={{ fontSize:17, fontWeight:700, color:"#fff", marginTop:4 }}>Upcoming Projects</div>
                </div>
                <span className="tag">In Development</span>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:10 }}>
                {UPCOMING.map(u => (
                  <div key={u.label} style={{ ...S.glass, borderRadius:12, padding:"12px 16px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                    <span style={{ fontSize:13, fontWeight:500, color:"#cbd5e1" }}>{u.label}</span>
                    <span style={{ fontSize:10, fontWeight:700, padding:"2px 8px", borderRadius:99,
                      background: u.tag === "In Progress" ? "rgba(167,139,250,.15)" : "rgba(255,255,255,.05)",
                      color: u.tag === "In Progress" ? "#c4b5fd" : "#475569",
                      border: `1px solid ${u.tag === "In Progress" ? "rgba(167,139,250,.25)" : "rgba(255,255,255,.07)"}` }}>
                      {u.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── SKILLS */}
      <section id="skills" style={{ padding:"112px 0", position:"relative", background:"rgba(255,255,255,.012)" }}>
        <div style={{ maxWidth:1280, margin:"0 auto", padding:"0 24px" }}>
          <FadeIn>
            <div style={{ textAlign:"center", marginBottom:64 }}>
              <div style={{ display:"inline-flex", alignItems:"center", gap:8, fontSize:11, fontWeight:700, letterSpacing:"0.15em", textTransform:"uppercase", color:"#a78bfa", marginBottom:16 }}>
                <div style={{ width:20, height:1, background:"#a78bfa" }} />Expertise<div style={{ width:20, height:1, background:"#a78bfa" }} />
              </div>
              <h2 className="syne" style={{ fontSize:"clamp(2rem,4vw,3rem)", fontWeight:800, color:"#fff" }}>
                Skills & <span className="g-text">Tech Stack</span>
              </h2>
            </div>
          </FadeIn>

          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:24 }}>
            <FadeIn>
              <div style={{ ...S.glass, borderRadius:22, padding:32 }}>
                <div className="syne" style={{ fontSize:17, fontWeight:700, color:"#fff", marginBottom:28 }}>Core Proficiencies</div>
                {SKILLS.map((s, i) => <SkillBar key={s.name} {...s} delay={i * 70} />)}
              </div>
            </FadeIn>

            <FadeIn delay={120}>
              <div style={{ display:"flex", flexDirection:"column", gap:18 }}>
                <div style={{ ...S.glass, borderRadius:22, padding:32 }}>
                  <div className="syne" style={{ fontSize:17, fontWeight:700, color:"#fff", marginBottom:20 }}>Tools & Platforms</div>
                  <div style={{ display:"flex", flexWrap:"wrap", gap:7 }}>
                    {["WordPress","WooCommerce","Elementor","Divi","Shopify","Webflow","ACF","WP Rocket","Yoast SEO","WPML","Gravity Forms","Stripe","Cloudflare","Git","Figma","React","Tailwind CSS"].map(t => (
                      <span key={t} className="tag">{t}</span>
                    ))}
                  </div>
                </div>

                <div style={{ ...S.glass, borderRadius:22, padding:32 }}>
                  <div className="syne" style={{ fontSize:17, fontWeight:700, color:"#fff", marginBottom:20 }}>My Approach</div>
                  <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
                    {[["⚡","Performance First","Sub-2s load times, optimised assets"],["🔐","Security Hardened","Every build locked down from day one"],["📱","Mobile-First","Designed for thumbs before cursors"],["🤝","Clear Communication","No jargon — just honest progress updates"]].map(([icon,t,s]) => (
                      <div key={t} style={{ display:"flex", alignItems:"flex-start", gap:14 }}>
                        <span style={{ fontSize:18, flexShrink:0, marginTop:2 }}>{icon}</span>
                        <div>
                          <div style={{ fontSize:13.5, fontWeight:600, color:"#fff" }}>{t}</div>
                          <div style={{ fontSize:12, color:"#475569", marginTop:2 }}>{s}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS */}
      <section id="testimonials" style={{ padding:"112px 0", position:"relative", overflow:"hidden" }}>
        <div className="orb" style={{ width:480, height:480, top:0, right:0, background:"rgba(124,58,237,.07)" }} />
        <div style={{ maxWidth:1280, margin:"0 auto", padding:"0 24px" }}>
          <FadeIn>
            <div style={{ textAlign:"center", marginBottom:56 }}>
              <div style={{ display:"inline-flex", alignItems:"center", gap:8, fontSize:11, fontWeight:700, letterSpacing:"0.15em", textTransform:"uppercase", color:"#a78bfa", marginBottom:16 }}>
                <div style={{ width:20, height:1, background:"#a78bfa" }} />Testimonials<div style={{ width:20, height:1, background:"#a78bfa" }} />
              </div>
              <h2 className="syne" style={{ fontSize:"clamp(2rem,4vw,3rem)", fontWeight:800, color:"#fff" }}>
                What Clients <span className="g-text">Say</span>
              </h2>
            </div>
          </FadeIn>

          <div style={{ maxWidth:680, margin:"0 auto" }}>
            <div style={{ position:"relative", minHeight:260 }}>
              {TESTIMONIALS.map((t, i) => (
                <div key={t.name} style={{ ...S.glass, borderRadius:28, padding:40, transition:"all .5s cubic-bezier(.4,0,.2,1)",
                  position: i === 0 ? "relative" : "absolute",
                  top:0, left:0, right:0,
                  opacity: activeT === i ? 1 : 0,
                  transform: activeT === i ? "translateY(0) scale(1)" : "translateY(10px) scale(0.98)",
                  pointerEvents: activeT === i ? "auto" : "none",
                  visibility: activeT === i ? "visible" : "hidden",
                }}>
                  <div style={{ display:"flex", gap:4, marginBottom:20 }}>
                    {[...Array(t.rating)].map((_,j) => <span key={j} style={{ color:"#f59e0b", fontSize:18 }}>★</span>)}
                  </div>
                  <p style={{ color:"#cbd5e1", fontSize:16, lineHeight:1.75, marginBottom:28, fontStyle:"italic" }}>"{t.text}"</p>
                  <div style={{ display:"flex", alignItems:"center", gap:14 }}>
                    <div className="syne" style={{ width:44, height:44, borderRadius:12, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontWeight:700, fontSize:13, flexShrink:0, background:`linear-gradient(135deg,${t.color},${t.color}77)` }}>
                      {t.avatar}
                    </div>
                    <div>
                      <div style={{ fontSize:14, fontWeight:600, color:"#fff" }}>{t.name}</div>
                      <div style={{ fontSize:12, color:"#475569", marginTop:2 }}>{t.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display:"flex", justifyContent:"center", gap:8, marginTop:28 }}>
              {TESTIMONIALS.map((_,i) => (
                <button key={i} onClick={() => setActiveT(i)} style={{ height:5, borderRadius:99, border:"none", cursor:"pointer", transition:"all .3s",
                  width: activeT === i ? 28 : 8,
                  background: activeT === i ? "#a78bfa" : "rgba(255,255,255,.15)" }} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER */}
      <div style={{ padding:"0 24px 16px" }}>
        <div style={{ maxWidth:1280, margin:"0 auto" }}>
          <div style={{ borderRadius:28, overflow:"hidden", position:"relative", padding:"64px 48px", background:"linear-gradient(135deg,#16063a 0%,#071020 50%,#061a0e 100%)", textAlign:"center" }}>
            <div className="orb" style={{ width:280, height:280, top:-40, right:-40, background:"rgba(124,58,237,.2)" }} />
            <div className="orb" style={{ width:220, height:220, bottom:-20, left:40, background:"rgba(52,211,153,.13)" }} />
            <FadeIn>
              <div style={{ position:"relative", zIndex:1 }}>
                <div style={{ fontSize:40, marginBottom:20 }}>🚀</div>
                <h2 className="syne" style={{ fontSize:"clamp(1.6rem,3.5vw,2.5rem)", fontWeight:800, color:"#fff", marginBottom:16 }}>
                  Have a project in mind?<br /><span className="g-text">Let's build it together.</span>
                </h2>
                <p style={{ color:"#94a3b8", marginBottom:32, maxWidth:440, margin:"0 auto 32px" }}>
                  From a landing page to a full eCommerce store — let's launch something you're proud of.
                </p>
                <div style={{ display:"flex", flexWrap:"wrap", gap:12, justifyContent:"center" }}>
                  <button onClick={() => scrollTo("contact")} className="btn-pri" style={{ color:"#fff", fontWeight:600, padding:"13px 28px", borderRadius:12, fontSize:15 }}>Start a Project</button>
                  <a href="mailto:fuadalzubayer4550@gmail.com" className="btn-sec" style={{ color:"#fff", fontWeight:600, padding:"13px 28px", borderRadius:12, fontSize:14, textDecoration:"none", display:"inline-block" }}>fuadalzubayer4550@gmail.com</a>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>

      {/* ── CONTACT */}
      <section id="contact" style={{ padding:"112px 0", position:"relative" }}>
        <div className="orb" style={{ width:360, height:360, top:0, left:0, background:"rgba(56,189,248,.06)" }} />
        <div style={{ maxWidth:1280, margin:"0 auto", padding:"0 24px" }}>
          <FadeIn>
            <div style={{ textAlign:"center", marginBottom:64 }}>
              <div style={{ display:"inline-flex", alignItems:"center", gap:8, fontSize:11, fontWeight:700, letterSpacing:"0.15em", textTransform:"uppercase", color:"#a78bfa", marginBottom:16 }}>
                <div style={{ width:20, height:1, background:"#a78bfa" }} />Contact<div style={{ width:20, height:1, background:"#a78bfa" }} />
              </div>
              <h2 className="syne" style={{ fontSize:"clamp(2rem,4vw,3rem)", fontWeight:800, color:"#fff", marginBottom:16 }}>
                Let's <span className="g-text">Work Together</span>
              </h2>
              <p style={{ color:"#94a3b8", fontSize:16, maxWidth:480, margin:"0 auto" }}>
                Ready to start? Fill out the form or reach out directly — I typically respond within 24 hours.
              </p>
            </div>
          </FadeIn>

          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:40, maxWidth:1100, margin:"0 auto" }}>
            {/* Info panel */}
            <FadeIn>
              <div>
                <div style={{ display:"flex", flexDirection:"column", gap:10, marginBottom:20 }}>
                  {SOCIAL_LINKS.map(s => (
                    <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" style={{ textDecoration:"none" }}>
                      <div className="card-hover" style={{ ...S.glass, borderRadius:14, padding:"14px 18px", display:"flex", alignItems:"center", gap:14 }}>
                        <div style={{ width:36, height:36, borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center", background:"rgba(124,58,237,.12)", border:"1px solid rgba(124,58,237,.2)", color:"#a78bfa", flexShrink:0 }}>
                          {s.icon}
                        </div>
                        <div style={{ minWidth:0 }}>
                          <div style={{ fontSize:10, color:"#475569", fontWeight:700, textTransform:"uppercase", letterSpacing:"0.1em" }}>{s.name}</div>
                          <div style={{ fontSize:13, color:"#cbd5e1", fontWeight:500, marginTop:2, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{s.display}</div>
                        </div>
                        <svg viewBox="0 0 20 20" fill="currentColor" style={{ width:14, height:14, color:"#334155", flexShrink:0, marginLeft:"auto" }}>
                          <path fillRule="evenodd" d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </a>
                  ))}
                </div>

                <div style={{ ...S.glass, borderRadius:14, padding:18 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:8 }}>
                    <span className="pulse" style={{ width:7, height:7, borderRadius:"50%", background:"#34d399", display:"inline-block" }} />
                    <span style={{ fontSize:12, fontWeight:600, color:"#34d399" }}>Currently Available</span>
                  </div>
                  <p style={{ fontSize:12, color:"#475569", lineHeight:1.6 }}>
                    Open for freelance projects, consulting, and long-term retainers. Based in Melbourne — working with clients globally.
                  </p>
                </div>
              </div>
            </FadeIn>

            {/* Form */}
            <FadeIn delay={120}>
              <div style={{ ...S.glass, borderRadius:22, padding:36 }}>
                {formState === "sent" ? (
                  <div style={{ textAlign:"center", padding:"56px 0" }}>
                    <div style={{ width:60, height:60, borderRadius:18, margin:"0 auto 20px", display:"flex", alignItems:"center", justifyContent:"center", background:"rgba(52,211,153,.12)", border:"1px solid rgba(52,211,153,.3)" }}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2" style={{ width:28, height:28 }}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                    </div>
                    <div className="syne" style={{ fontSize:22, fontWeight:700, color:"#fff", marginBottom:8 }}>Message Sent!</div>
                    <p style={{ color:"#94a3b8", fontSize:14 }}>Thanks for reaching out — I'll get back to you within 24 hours.</p>
                  </div>
                ) : (
                  <>
                    <div className="syne" style={{ fontSize:19, fontWeight:700, color:"#fff", marginBottom:24 }}>Send a Message</div>
                    <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
                      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
                        <div>
                          <div style={{ fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.1em", color:"#475569", marginBottom:8 }}>Name *</div>
                          <input type="text" placeholder="John Smith" value={form.name} onChange={e => setForm(p => ({...p, name:e.target.value}))} style={{ ...S.inputBg }} />
                        </div>
                        <div>
                          <div style={{ fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.1em", color:"#475569", marginBottom:8 }}>Email *</div>
                          <input type="email" placeholder="you@company.com" value={form.email} onChange={e => setForm(p => ({...p, email:e.target.value}))} style={{ ...S.inputBg }} />
                        </div>
                      </div>

                      <div>
                        <div style={{ fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.1em", color:"#475569", marginBottom:8 }}>Subject *</div>
                        <select value={form.subject} onChange={e => setForm(p => ({...p, subject:e.target.value}))} style={{ ...S.inputBg, colorScheme:"dark" }}>
                          <option value="">Select a service...</option>
                          <option>WordPress Development</option>
                          <option>WooCommerce Development</option>
                          <option>Landing Page Design</option>
                          <option>Business Website Design</option>
                          <option>Website Redesign</option>
                          <option>eCommerce Solutions</option>
                          <option>Other / General Enquiry</option>
                        </select>
                      </div>

                      <div>
                        <div style={{ fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.1em", color:"#475569", marginBottom:8 }}>Message *</div>
                        <textarea rows={5} placeholder="Tell me about your project — goals, timeline, budget..." value={form.message} onChange={e => setForm(p => ({...p, message:e.target.value}))} style={{ ...S.inputBg, resize:"none" }} />
                      </div>

                      <button onClick={handleSend} disabled={formState === "sending"} className="btn-pri" style={{ color:"#fff", fontWeight:600, padding:"14px", borderRadius:12, fontSize:15, display:"flex", alignItems:"center", justifyContent:"center", gap:8, opacity: formState === "sending" ? .6 : 1 }}>
                        {formState === "sending" ? (
                          <>
                            <svg style={{ width:16, height:16 }} className="spin" viewBox="0 0 24 24" fill="none">
                              <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,.25)" strokeWidth="4" />
                              <path fill="white" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                            </svg>
                            Sending...
                          </>
                        ) : (
                          <>
                            Send Message
                            <svg viewBox="0 0 20 20" fill="currentColor" style={{ width:15, height:15 }}>
                              <path d="M3.105 2.288a.75.75 0 00-.826.95l1.414 4.926A1.5 1.5 0 005.135 9.25h6.115a.75.75 0 010 1.5H5.135a1.5 1.5 0 00-1.442 1.086l-1.414 4.926a.75.75 0 00.826.95 28.897 28.897 0 0015.293-7.155.75.75 0 000-1.114A28.897 28.897 0 003.105 2.288z" />
                            </svg>
                          </>
                        )}
                      </button>
                      <p style={{ fontSize:12, color:"#334155", textAlign:"center" }}>Messages sent to fuadalzubayer4550@gmail.com · Response within 24h</p>
                    </div>
                  </>
                )}
              </div>
            </FadeIn>
          </div>
        </div>
        <style>{`.spin { animation: spin 1s linear infinite; } @keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </section>

      {/* ── FOOTER */}
      <footer style={{ borderTop:"1px solid rgba(255,255,255,.06)", paddingTop:56, paddingBottom:32 }}>
        <div style={{ maxWidth:1280, margin:"0 auto", padding:"0 24px" }}>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:40, marginBottom:48 }}>
            <div style={{ gridColumn:"span 2" }}>
              <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:16, cursor:"pointer" }} onClick={() => scrollTo("hero")}>
                <div className="btn-pri syne" style={{ width:32, height:32, borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontWeight:700, fontSize:15 }}>F</div>
                <span className="syne" style={{ fontSize:17, fontWeight:700, color:"#fff" }}>Fuad Al Zubayer<span style={{ color:"#a78bfa" }}>.</span></span>
              </div>
              <p style={{ color:"#475569", fontSize:13.5, lineHeight:1.7, maxWidth:280, marginBottom:20 }}>
                WordPress & eCommerce developer based in Melbourne, building fast, beautiful, and revenue-driving digital experiences.
              </p>
              <div style={{ display:"flex", gap:10 }}>
                {SOCIAL_LINKS.map(s => (
                  <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="card-hover" style={{ width:36, height:36, borderRadius:10, ...S.glass, display:"flex", alignItems:"center", justifyContent:"center", color:"#64748b", textDecoration:"none", transition:"color .2s" }}>
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.12em", color:"#334155", marginBottom:16 }}>Navigation</div>
              <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                {NAV_LINKS.map(l => (
                  <button key={l} onClick={() => scrollTo(l.toLowerCase())} style={{ textAlign:"left", fontSize:13.5, color:"#475569", fontWeight:500, background:"none", border:"none", cursor:"pointer", transition:"color .2s" }}
                    onMouseEnter={e => e.target.style.color="#a78bfa"} onMouseLeave={e => e.target.style.color="#475569"}>
                    {l}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.12em", color:"#334155", marginBottom:16 }}>Services</div>
              <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                {["WordPress Dev","WooCommerce","Landing Pages","Business Sites","Redesign","eCommerce"].map(s => (
                  <div key={s} style={{ fontSize:13.5, color:"#475569", fontWeight:500 }}>{s}</div>
                ))}
              </div>
            </div>
          </div>

          <div style={{ borderTop:"1px solid rgba(255,255,255,.05)", paddingTop:24, display:"flex", flexWrap:"wrap", alignItems:"center", justifyContent:"space-between", gap:12 }}>
            <p style={{ fontSize:12, color:"#334155" }}>© 2026 Fuad Al Zubayer. All Rights Reserved.</p>
            <div style={{ display:"flex", alignItems:"center", gap:8 }}>
              <span className="pulse" style={{ width:6, height:6, borderRadius:"50%", background:"#34d399", display:"inline-block" }} />
              <span style={{ fontSize:12, color:"#334155" }}>Available for new projects · Melbourne, AU</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
