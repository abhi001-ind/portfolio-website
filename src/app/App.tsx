import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Menu,
  X,
  ArrowRight,
  Code2,
  Cpu,
  Globe,
  Database,
  Layers,
  Github,
  Linkedin,
  Twitter,
  ExternalLink,
  ChevronRight,
  Terminal,
  Server,
  Cloud,
  Instagram,
  Phone,
  Mail,
  Braces,
} from "lucide-react";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import { projectId, publicAnonKey } from "../../utils/supabase/info";
import { toast, Toaster } from "sonner";
const userPhoto = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=800&q=80";
const projectImage =
  "https://images.unsplash.com/photo-1765009433753-c7462637d21f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwY2xvdGhpbmclMjBzdG9yZSUyMGludGVyaW9yJTIwbWluaW1hbHxlbnwxfHx8fDE3NzA5OTcxMTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () =>
      setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Skills", href: "#expertise" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
        ? "bg-black/80 backdrop-blur-md py-4 border-b border-white/10"
        : "bg-transparent py-6"
        }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a
          href="#home"
          className="text-2xl font-bold tracking-tighter flex items-center gap-2"
        >
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white text-xs">A</span>
          </div>
          <span>ABHISHEK</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-white/70 hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            className="bg-white text-black px-5 py-2 rounded-full text-sm font-semibold hover:bg-blue-600 hover:text-white transition-all"
          >
            Contact Me
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X size={24} />
          ) : (
            <Menu size={24} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-black border-b border-white/10 py-6 px-6 md:hidden flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-lg font-medium text-white/70"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              className="bg-blue-600 text-white px-5 py-3 rounded-xl text-center font-semibold"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact Me
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section
      id="home"
      className="pt-32 pb-20 md:pt-48 md:pb-32 relative overflow-hidden"
    >
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-600/5 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-blue-500/5 blur-[100px] rounded-full -z-10" />

      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600/10 border border-blue-500/20 text-blue-400 text-xs font-semibold mb-6">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              OPEN TO OPPORTUNITIES
            </div>
            <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] mb-6 tracking-tight">
              Crafting{" "}
              <span className="text-blue-500">Robust</span>{" "}
              Digital Solutions.
            </h1>
            <p className="text-lg md:text-xl text-white/60 mb-8 max-w-lg leading-relaxed">
              Hi, I'm{" "}
              <span className="text-white font-bold">
                Abhishek
              </span>
              . An aspiring Software Engineer passionate about
              DSA, OOPS, and Full-Stack development.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#projects"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all"
              >
                My Projects <ArrowRight size={20} />
              </a>
              <a
                href="#contact"
                className="border border-white/10 hover:bg-white/5 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all"
              >
                Get in Touch
              </a>
            </div>

            <div className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full border-2 border-black bg-zinc-800 overflow-hidden"
                  >
                    <ImageWithFallback
                      src={`https://i.pravatar.cc/150?u=${i + 10}`}
                      alt="avatar"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <p className="text-sm text-white/50">
                <span className="text-white font-bold">
                  Fresh
                </span>{" "}
                Talent, Modern Engineering
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden border border-white/10 aspect-square md:aspect-[4/5] bg-zinc-900 shadow-2xl">
              <ImageWithFallback
                src={userPhoto}
                alt="Abhishek's Portrait"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating elements */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{
                repeat: Infinity,
                duration: 4,
                ease: "easeInOut",
              }}
              className="absolute -top-6 -right-6 bg-zinc-900 border border-white/10 p-4 rounded-2xl shadow-xl z-20 backdrop-blur-xl"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-500/20 text-green-500 rounded-lg flex items-center justify-center">
                  <Terminal size={20} />
                </div>
                <div>
                  <div className="text-[10px] text-white/40 font-bold uppercase tracking-wider">
                    Status
                  </div>
                  <div className="text-sm font-bold text-white tracking-tight">
                    Active Learner
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{
                repeat: Infinity,
                duration: 5,
                ease: "easeInOut",
                delay: 1,
              }}
              className="absolute -bottom-10 -left-10 bg-zinc-900 border border-white/10 p-5 rounded-2xl shadow-xl z-20 backdrop-blur-xl hidden md:block"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-500/20 text-blue-500 rounded-lg flex items-center justify-center">
                  <Braces size={24} />
                </div>
                <div>
                  <div className="text-xs text-white/40 font-bold uppercase">
                    Engineering
                  </div>
                  <div className="text-xl font-bold text-white tracking-tight">
                    Fresher
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Expertise = () => {
  const skills = [
    {
      title: "Java OOPS",
      desc: "Strong foundation in Object-Oriented Programming concepts, focusing on scalability and reuse.",
      icon: <Code2 className="text-blue-500" size={32} />,
      tags: ["Inheritance", "Polymorphism", "Encapsulation"],
    },
    {
      title: "DSA in C/C++",
      desc: "Problem-solving through efficient data structures and algorithms using C and C++.",
      icon: <Cpu className="text-blue-500" size={32} />,
      tags: ["Arrays", "Linked Lists", "Graphs", "Trees"],
    },
    {
      title: "Full Stack Web",
      desc: "Building modern, end-to-end web applications with professional frontend and backend tools.",
      icon: <Globe className="text-blue-500" size={32} />,
      tags: ["React", "Node.js", "Express", "Tailwind"],
    },
    {
      title: "Core Fundamentals",
      desc: "Comprehensive understanding of programming logic and computer science essentials.",
      icon: <Layers className="text-blue-500" size={32} />,
      tags: ["C", "C++", "Java", "Python"],
    },
  ];

  return (
    <section id="expertise" className="py-24 bg-zinc-950/50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="text-blue-500 font-bold text-sm tracking-widest uppercase mb-4">
              My Core Skills
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold tracking-tight">
              Foundation built on solid engineering principles.
            </h3>
          </div>
          <p className="text-white/50 max-w-sm mb-2">
            I specialize in algorithm efficiency and full-stack
            architecture, bringing a logic-first approach to
            every project.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-zinc-900 border border-white/5 hover:border-blue-500/30 transition-all group"
            >
              <div className="mb-6 transform transition-transform group-hover:scale-110 group-hover:-rotate-3 duration-300">
                {skill.icon}
              </div>
              <h4 className="text-xl font-bold mb-4">
                {skill.title}
              </h4>
              <p className="text-white/50 text-sm mb-6 leading-relaxed">
                {skill.desc}
              </p>
              <div className="flex flex-wrap gap-2">
                {skill.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] px-2 py-1 rounded bg-white/5 text-white/40 font-bold uppercase tracking-wider"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  const projects = [
    {
      title: "UR NEEDS",
      category: "E-Commerce • Clothing Brand",
      image: projectImage,
      link: "https://ur-needs-8183.myshopify.com/",
      desc: "A premium clothing brand offering modern styles and high-quality fashion essentials. Built on Shopify for a seamless shopping experience.",
      highlight: true,
    },
    {
      title: "Fintech Core Engine",
      category: "Fintech • Backend",
      image:
        "https://images.unsplash.com/photo-1575388902449-6bca946ad549?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwc29mdHdhcmUlMjBjb2RlJTIwaW50ZXJmYWNlJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc3MDk5NDcxN3ww",
      desc: "Architected a high-throughput ledger system processing over 10k transactions per second.",
      link: "#",
    },
  ];

  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between mb-16">
          <h3 className="text-4xl md:text-5xl font-bold tracking-tight">
            Featured Work
          </h3>
          <button className="hidden md:flex items-center gap-2 text-white/60 hover:text-white font-bold transition-all">
            See All Work <ChevronRight size={20} />
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
              onClick={() =>
                project.link !== "#" &&
                window.open(project.link, "_blank")
              }
            >
              <div className="relative overflow-hidden rounded-[2rem] aspect-[16/10] bg-zinc-900 border border-white/5 mb-8">
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-10">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-black">
                    <ExternalLink size={20} />
                  </div>
                </div>
              </div>
              <div>
                <span className="text-blue-500 font-bold text-xs uppercase tracking-widest block mb-2">
                  {project.category}
                </span>
                <h4
                  className={`${project.highlight ? "text-4xl md:text-6xl" : "text-2xl md:text-3xl"} font-black mb-4 group-hover:text-blue-500 transition-colors tracking-tighter`}
                >
                  {project.title}
                </h4>
                <p className="text-white/50 max-w-lg leading-relaxed">
                  {project.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/abhishekrudragoudra@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(formData),
        },
      );

      const result = await response.json();

      if (response.ok) {
        toast.success("Message sent successfully! I will get back to you soon.");
        setFormData({ name: "", email: "", message: "" });
      } else {
        toast.error("Failed to send message. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error("An error occurred. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-24 bg-zinc-950 relative overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(#fff 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto bg-zinc-900/50 border border-white/5 p-8 md:p-16 rounded-[3rem] backdrop-blur-sm">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Let's build something{" "}
              <span className="text-blue-500 italic">
                together
              </span>
              .
            </h2>
            <p className="text-white/50 text-lg max-w-xl mx-auto">
              I'm always open to discussing new projects,
              creative ideas or opportunities to be part of your
              visions.
            </p>
          </div>

          <form
            className="grid md:grid-cols-2 gap-6"
            onSubmit={handleSubmit}
          >
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-white/40 uppercase tracking-widest mb-2 px-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      name: e.target.value,
                    })
                  }
                  required
                  placeholder="Abhishek R"
                  className="w-full bg-black/50 border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-white/40 uppercase tracking-widest mb-2 px-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      email: e.target.value,
                    })
                  }
                  required
                  placeholder="abhishekrudragoudra@gmail.com"
                  className="w-full bg-black/50 border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-white/40 uppercase tracking-widest mb-2 px-1">
                Message
              </label>
              <textarea
                rows={5}
                value={formData.message}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    message: e.target.value,
                  })
                }
                required
                placeholder="Tell me about your project or role..."
                className="w-full bg-black/50 border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-blue-500 transition-colors h-full"
              />
            </div>
            <div className="md:col-span-2 mt-4">
              <button
                disabled={loading}
                className="w-full bg-white text-black font-bold py-5 rounded-2xl hover:bg-blue-600 hover:text-white transition-all transform hover:scale-[1.01] disabled:opacity-50"
              >
                {loading ? "Sending..." : "Send Message"}
              </button>
            </div>
          </form>

          <div className="mt-16 pt-12 border-t border-white/5 flex flex-wrap justify-center gap-8 md:gap-16">
            <div className="text-center">
              <div className="text-white/40 text-xs font-bold uppercase tracking-widest mb-2">
                Email
              </div>
              <a
                href="mailto:abhishekrudragoudra@gmail.com"
                className="text-lg font-bold hover:text-blue-500 transition-colors"
              >
                abhishekrudragoudra@gmail.com
              </a>
            </div>
            <div className="text-center">
              <div className="text-white/40 text-xs font-bold uppercase tracking-widest mb-2">
                Phone
              </div>
              <a
                href="tel:7338383885"
                className="text-lg font-bold hover:text-blue-500 transition-colors"
              >
                +91 7338383885
              </a>
            </div>
            <div className="text-center">
              <div className="text-white/40 text-xs font-bold uppercase tracking-widest mb-2">
                Social
              </div>
              <div className="flex gap-4">
                <a
                  href="https://instagram.com/abbhi.911"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/40 hover:text-white transition-colors flex items-center gap-2"
                >
                  <Instagram size={20} />{" "}
                  <span className="text-sm font-bold">
                    abbhi.911
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/5">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-blue-600 rounded-md flex items-center justify-center">
            <span className="text-white text-[10px]">A</span>
          </div>
          <span className="text-sm font-bold tracking-tighter uppercase">
            Abhishek Portfolio © 2026
          </span>
        </div>
        <div className="flex gap-8 text-sm text-white/40">
          <a
            href="#"
            className="hover:text-white transition-colors"
          >
            Privacy Policy
          </a>
          <a
            href="#"
            className="hover:text-white transition-colors"
          >
            Terms of Service
          </a>
          <a
            href="https://instagram.com/abbhi.911"
            className="hover:text-white transition-colors"
          >
            Follow Me
          </a>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  useEffect(() => {
    document.title = "Abhishek | Fullstack Developer Portfolio";
  }, []);

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-blue-500/30 selection:text-blue-200 scroll-smooth">
      <Toaster position="top-right" richColors theme="dark" />
      <Navbar />
      <main>
        <Hero />

        {/* Trusted By / Skills Cloud */}
        <section className="py-12 border-y border-white/5 bg-zinc-950/30">
          <div className="container mx-auto px-6">
            <p className="text-center text-xs font-bold text-white/20 uppercase tracking-[0.3em] mb-8">
              Expertise in
            </p>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-30 grayscale transition-all hover:grayscale-0">
              <div className="text-2xl font-black italic tracking-tighter">
                JAVA OOPS
              </div>
              <div className="text-2xl font-black italic tracking-tighter">
                C++ DSA
              </div>
              <div className="text-2xl font-black italic tracking-tighter">
                FULL STACK
              </div>
              <div className="text-2xl font-black italic tracking-tighter">
                NODE.JS
              </div>
              <div className="text-2xl font-black italic tracking-tighter">
                REACT
              </div>
            </div>
          </div>
        </section>

        <Expertise />
        <Projects />

        <Contact />
      </main>
      <Footer />
    </div>
  );
}