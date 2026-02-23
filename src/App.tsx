import { useState, useEffect } from "react";
import { Home, User, Briefcase, GraduationCap, Award, Mail, Linkedin, ExternalLink, Server, Monitor, HelpCircle, Network, Menu, X, Cpu, Radio, Settings } from "lucide-react";

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const scrollToSection = (id) => {
    setActiveTab(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  const navItems = [
    { id: "home", icon: Home, label: "Home" },
    { id: "about", icon: User, label: "About" },
    { id: "skills", icon: Settings, label: "Skills" },
    { id: "experience", icon: Briefcase, label: "Experience" },
    { id: "education", icon: GraduationCap, label: "Education" },
    { id: "contact", icon: Mail, label: "Contact" },
  ];

  const skillCategories = [
    {
      title: "IT Infrastructure & Operations",
      icon: Server,
      skills: [
        "IT Infrastructure Management",
        "Network Setup & Optimization",
        "Hardware & Software Deployment",
        "IT Asset Management",
        "Troubleshooting & Incident Handling"
      ]
    },
    {
      title: "Automation & Systems",
      icon: Cpu,
      skills: [
        "Workflow Automation (Lark & n8n)",
        "Process Digitization",
        "API & Webhook Integration",
        "No-code / Low-code System Building"
      ]
    },
    {
      title: "Live Streaming & Digital Operations",
      icon: Radio,
      skills: [
        "Multi-Platform Live Streaming Setup",
        "OBS & RTMP Configuration",
        "Real-time Stream Monitoring",
        "Audio & Video Technical Handling"
      ]
    },
    {
      title: "Operational Excellence",
      icon: Settings,
      skills: [
        "Process Improvement",
        "Cross-Functional Technical Support",
        "Technical Documentation & Training"
      ]
    }
  ];

  const certifications = [
    { name: "CCNA Security", org: "Cisco", year: "2018" },
    { name: "CCNA Routing & Switching", org: "Cisco", year: "2018" },
    { name: "Google IT Support Professional", org: "Google", year: "2019" },
    { name: "IT Essentials", org: "Cisco", year: "2017" }
  ];

  const experiences = [
    {
      title: "IT Operations & Automation",
      company: "Gotrade",
      period: "2023 - Present",
      highlights: [
        "Lead IT infrastructure and operations",
        "Implemented automation workflows",
        "Manage live streaming operations"
      ]
    },
    {
      title: "IT Support Specialist",
      company: "NusaTalent",
      period: "2021 - 2023",
      highlights: [
        "Provided technical support",
        "Managed IT systems",
        "Streamlined operations"
      ]
    },
    {
      title: "IT Technician",
      company: "PT Fokus Target Solusi",
      period: "2019 - 2021",
      highlights: [
        "Hardware and software maintenance",
        "Network troubleshooting",
        "User support"
      ]
    },
    {
      title: "IT Support",
      company: "PT Parsaoran Global",
      period: "2017 - 2019",
      highlights: [
        "Desktop support",
        "System administration",
        "Network setup"
      ]
    }
  ];

  const education = [
    {
      school: "Bina Nusantara University",
      degree: "Computer Science",
      period: "June 2021 - June 2023",
      gpa: "3.45"
    },
    {
      school: "IPB University",
      degree: "Computer Engineering",
      period: "August 2017 - July 2020",
      gpa: "3.22"
    },
    {
      school: "SMK Negeri 1 Cibinong",
      degree: "Computer and Network Engineering",
      period: "2014 - 2017",
      gpa: null
    }
  ];

  return (
    <div className="min-h-screen bg-zinc-800 text-white flex">
      {/* Animated background orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute w-[600px] h-[600px] rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/10 blur-[100px]"
          style={{
            left: `${mousePosition.x / 10 - 100}px`,
            top: `${mousePosition.y / 10 - 100}px`,
            transition: "all 0.5s ease-out"
          }}
        />
        <div
          className="absolute w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-cyan-500/15 to-blue-500/10 blur-[80px]"
          style={{
            right: `${mousePosition.x / 15 - 50}px`,
            bottom: `${mousePosition.y / 15 - 50}px`,
            transition: "all 0.7s ease-out"
          }}
        />
      </div>

      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-20 bg-zinc-900/80 backdrop-blur-xl border-r border-white/5 flex flex-col items-center py-8 z-50">
        {/* Logo */}
        <div className="mb-8">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center font-bold text-lg">
            AN
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 flex flex-col items-center gap-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group relative ${
                activeTab === item.id
                  ? "bg-white/10 text-white"
                  : "text-zinc-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <item.icon className="w-5 h-5" />
              {activeTab === item.id && (
                <div className="absolute left-0 w-1 h-6 bg-gradient-to-b from-blue-500 to-cyan-500 rounded-r-full" />
              )}
              <div className="absolute left-full ml-2 px-2 py-1 bg-zinc-800 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">
                {item.label}
              </div>
            </button>
          ))}
        </nav>

        {/* Social Links */}
        <div className="flex flex-col gap-3 mt-auto">
          <a
            href="mailto:ariipnr23@gmail.com"
            className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-zinc-400 hover:text-white transition-all"
          >
            <Mail className="w-4 h-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/ariip/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-zinc-400 hover:text-white transition-all"
          >
            <Linkedin className="w-4 h-4" />
          </a>
        </div>
      </aside>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="fixed top-4 left-4 z-50 md:hidden w-10 h-10 rounded-lg bg-zinc-900/80 backdrop-blur-xl flex items-center justify-center"
      >
        {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-zinc-900/95 backdrop-blur-xl z-40 md:hidden flex flex-col items-center justify-center gap-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="text-2xl font-medium text-zinc-300 hover:text-white transition-colors"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      {/* Main Content */}
      <main className="ml-20 flex-1 relative">
        {/* Hero Section */}
        <section id="home" className="min-h-screen flex items-center justify-center px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="mb-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 text-sm text-zinc-300">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                Available for opportunities
              </div>
            </div>

            <h1 className="text-6xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
              Arief Nurrachman
            </h1>

            <p className="text-xl md:text-2xl text-zinc-300 mb-6">
              IT Operations & Automation Specialist
            </p>

            <p className="text-zinc-400 mb-8 max-w-2xl mx-auto leading-relaxed">
              Passionate about building efficient IT systems, automating workflows, and delivering technical excellence in operations.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => scrollToSection("contact")}
                className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-medium hover:scale-105 transition-transform"
              >
                Get in Touch
              </button>
              <a
                href="https://www.linkedin.com/in/ariip/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 text-white font-medium hover:bg-white/10 transition-all flex items-center gap-2"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
                <ExternalLink className="w-3 h-3 text-zinc-400" />
              </a>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="min-h-screen flex items-center justify-center px-8 py-20">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 bg-gradient-to-r from-white to-zinc-300 bg-clip-text text-transparent">
              About Me
            </h2>

            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10">
              <p className="text-zinc-300 leading-relaxed text-lg">
                Self-motivated, result-oriented and willing to learn new things quickly. 
                Experienced in IT infrastructure management, network operations, and help desk support. 
                Strong technical background with expertise in Windows environments, system administration, 
                and operational excellence.
              </p>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="min-h-screen flex items-center justify-center px-8 py-20">
          <div className="max-w-5xl mx-auto w-full">
            <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-white to-zinc-300 bg-clip-text text-transparent">
              Skills & Certifications
            </h2>

            {/* Skill Categories */}
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              {skillCategories.map((category, index) => (
                <div key={index} className="bg-white/5 backdrop-blur-xl rounded-xl p-6 border border-white/10 hover:border-white/20 transition-all">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center">
                      <category.icon className="w-5 h-5 text-blue-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-white">{category.title}</h3>
                  </div>
                  <ul className="space-y-2">
                    {category.skills.map((skill, i) => (
                      <li key={i} className="text-zinc-300 text-sm flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 flex-shrink-0" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Certifications */}
            <h3 className="text-2xl font-semibold mb-6 text-center text-white">Certifications</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {certifications.map((cert, index) => (
                <div key={index} className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10 text-center hover:border-blue-500/50 transition-all">
                  <div className="w-12 h-12 mx-auto mb-3 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center">
                    <Award className="w-6 h-6 text-blue-400" />
                  </div>
                  <p className="font-medium text-white text-sm">{cert.name}</p>
                  <p className="text-zinc-400 text-xs mt-1">{cert.org} • {cert.year}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="min-h-screen flex items-center justify-center px-8 py-20">
          <div className="max-w-4xl mx-auto w-full">
            <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-white to-zinc-300 bg-clip-text text-transparent">
              Experience
            </h2>

            <div className="space-y-6">
              {experiences.map((exp, index) => (
                <div key={index} className="bg-white/5 backdrop-blur-xl rounded-xl p-6 border border-white/10 hover:border-white/20 transition-all">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-xl font-semibold text-white">{exp.title}</h3>
                      <p className="text-blue-400">{exp.company}</p>
                    </div>
                    <span className="text-zinc-400 text-sm">{exp.period}</span>
                  </div>
                  <ul className="space-y-2 mt-4">
                    {exp.highlights.map((highlight, i) => (
                      <li key={i} className="text-zinc-300 text-sm flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 flex-shrink-0" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="min-h-screen flex items-center justify-center px-8 py-20">
          <div className="max-w-4xl mx-auto w-full">
            <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-white to-zinc-300 bg-clip-text text-transparent">
              Education
            </h2>

            <div className="space-y-6">
              {education.map((edu, index) => (
                <div key={index} className="bg-white/5 backdrop-blur-xl rounded-xl p-6 border border-white/10 hover:border-white/20 transition-all">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-white mb-1">{edu.school}</h3>
                      <p className="text-blue-400 text-lg">{edu.degree}</p>
                      {edu.gpa && (
                        <p className="text-zinc-400 text-sm mt-2">
                          GPA: {edu.gpa}
                        </p>
                      )}
                    </div>
                    <span className="text-zinc-400 text-sm whitespace-nowrap ml-4">{edu.period}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="min-h-screen flex items-center justify-center px-8 py-20">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 bg-gradient-to-r from-white to-zinc-300 bg-clip-text text-transparent">
              Get in Touch
            </h2>

            <p className="text-zinc-300 mb-8">
              Interested in collaborating or have any questions? Feel free to reach out!
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="mailto:ariipnr23@gmail.com"
                className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-medium hover:scale-105 transition-transform flex items-center gap-2"
              >
                <Mail className="w-4 h-4" />
                ariipnr23@gmail.com
              </a>
              <a
                href="https://www.linkedin.com/in/ariip/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 text-white font-medium hover:bg-white/10 transition-all flex items-center gap-2"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
                <ExternalLink className="w-3 h-3 text-zinc-400" />
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 text-center border-t border-white/5">
          <p className="text-zinc-500 text-sm">© 2026 Arief Nurrachman. All rights reserved.</p>
        </footer>
      </main>
    </div>
  );
}
