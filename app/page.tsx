"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function Portfolio() {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedProjects, setExpandedProjects] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);

  // Responsive menu handling
  useEffect(() => {
  const handleResize = () => {
  if (typeof window !== "undefined") {
    setIsDesktop(window.innerWidth >= 768);
  }
};
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  const mobileMenuVariants = {
    hidden: { opacity: 0, height: 0 },
    visible: { opacity: 1, height: "auto", transition: { duration: 0.3 } },
    exit: { opacity: 0, height: 0, transition: { duration: 0.2 } },
  };

  const sectionVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const skills = [
    "HTML", "CSS", "JavaScript", "React", "Node.js",
    "Express", "MongoDB", "Tailwind CSS", "Python",
    "Microsoft Office", "Google Workspace", "Problem Solving",
    "Project Management", "Team Collaboration", "Adaptability"
  ];
const projects = [
  {
    title: "Loan & Savings System",
    description:
      "Full-stack application built with React, Node.js, and MongoDB featuring authentication, dashboards, and financial tracking.",
    year: "2026",
    github: "https://github.com/humbleson675-arch/portfolio",
    demo: "#",
  },
  {
    title: "Portfolio Website",
    description:
      "Modern responsive portfolio built with Next.js and Framer Motion showcasing my work and skills.",
    year: "2026",
    github: "https://github.com/humbleson675-arch/portfolio",
    demo: "#",
  },
  {
    title: "Authentication System",
    description:
      "Secure backend authentication with JWT, email verification, and protected routes.",
    year: "2026",
    github: "https://github.com/humbleson675-arch/portfolio",
    demo: "#",
  },
];

  // Inline styles (can later move to CSS/Modules or Tailwind)
  const styles = {
    container: { fontFamily: "sans-serif", minHeight: "100vh", backgroundColor: "#f9fafb", color: "#111827" },
    navbar: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px", backgroundColor: "#fff", boxShadow: "0 2px 6px rgba(0,0,0,0.1)", position: "sticky", top: 0, zIndex: 50 },
    navTitle: { fontWeight: "bold", fontSize: "1.25rem", cursor: "pointer" },
    desktopMenu: { display: "flex", gap: "16px" },
    navButton: { cursor: "pointer", background: "none", border: "none", fontSize: "1rem", textTransform: "capitalize", color: "#111827" },
    mobileMenu: { backgroundColor: "#111827", color: "#fff", display: "flex", flexDirection: "column", alignItems: "center", gap: "16px", padding: "16px", overflow: "hidden" },
    section: { padding: "80px 24px", textAlign: "center" },
    homeSection: { padding: "80px 24px", textAlign: "center", backgroundColor: "#078a0e", color: "#fff", display: "flex", flexDirection: "column", alignItems: "center", gap: "32px" },
    heading: { fontSize: "2.5rem", fontWeight: "bold", marginBottom: "16px" },
    subText: { fontSize: "1.125rem", marginBottom: "24px" },
    btnGroup: { display: "flex", justifyContent: "center", gap: "16px", flexWrap: "wrap" },
    introButton: { border: "none", borderRadius: "8px", padding: "8px 16px", cursor: "pointer", fontWeight: "500" },
    introImage: { width: "250px", height: "250px", borderRadius: "50%", objectFit: "cover", border: "4px solid #078a0e" },
    aboutText: { maxWidth: "720px", margin: "0 auto", textAlign: "center", color: "#4B5563" },
    skillBadge: { padding: "6px 16px", backgroundColor: "#E5E7EB", borderRadius: "9999px", fontSize: "0.875rem" },
    projectsGrid: {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: "20px",
  width: "100%",
  maxWidth: "1000px",
  margin: "0 auto",
},
    projectCard: { borderRadius: "16px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", padding: "20px", width: "100%", maxWidth: "400px", transition: "all 0.3s", cursor: "pointer" },
   connectBtn: {
  border: "1px solid #078a0e",
  borderRadius: "8px",
  padding: "8px 16px",
  background: "none",
  cursor: "pointer",
  color: "#078a0e",
  transition: "all 0.3s"
},
    footer: { textAlign: "center", padding: "24px", fontSize: "0.875rem", height: "200px", backgroundColor: "#000", color: "#fff" },
  };

  return (
    <div style={styles.container}>
      {/* Navbar */}
      <nav style={styles.navbar}>
        <h1 style={styles.navTitle} onClick={() => handleScroll("home")}>Gatluak Gatkuoth</h1>

        {isDesktop ? (
          <div style={styles.desktopMenu}>
            {["home", "about", "projects", "connect", "contact"].map(section => (
              <button key={section} style={styles.navButton} onClick={() => handleScroll(section)}>{section}</button>
            ))}
          </div>
        ) : (
          <button onClick={() => setIsOpen(!isOpen)} style={{ background: "none", border: "none", cursor: "pointer" }}>
            <svg width="24" height="24" stroke="currentColor" fill="none" strokeWidth="2">
              {isOpen ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        )}
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && !isDesktop && (
          <motion.div initial="hidden" animate="visible" exit="exit" variants={mobileMenuVariants} style={styles.mobileMenu}>
            {["home", "about", "projects", "connect", "contact"].map(section => (
              <button key={section} style={{ ...styles.navButton, color: "#fff", fontSize: "1.125rem" }} onClick={() => handleScroll(section)}>
                {section}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Home Section */}
      <motion.section id="home" style={styles.homeSection} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionVariant}>
        <div style={{ display: "flex", flexDirection: "column-reverse", alignItems: "center", gap: "32px", width: "100%" }}>
          {/* Text */}
          <div style={{ flex: 1, textAlign: "center", maxWidth: "500px" }}>
            <motion.h1 style={styles.heading} initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
              Hi, I'm Gatluak Gatkuoth 
            </motion.h1>
            <p style={{ ...styles.subText, color: "#E0E7FF" }}>Computer Science Student | Full Stack Developer | Tech Enthusiast</p>
            <div style={styles.btnGroup}>
              <button style={{ ...styles.introButton, backgroundColor: "#078a0e", color: "#fff" }} onClick={() => handleScroll("projects")}>View Projects</button>
              <button style={{ ...styles.introButton, border: "1px solid #fff", color: "#fff", background: "transparent" }}>Download CV</button>
            </div>
          </div>

          {/* Image */}
        <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
  <Image
    src="/325.jpg"
    alt="Gatluak Gatkuoth"
    width={250}
    height={250}
    style={styles.introImage}
    priority
  />
</div>
        </div>
      </motion.section>

      {/* About Section */}
      <motion.section id="about" style={{ ...styles.section, backgroundColor: "#fff" }} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionVariant}>
        <h2 style={{ fontSize: "2rem", fontWeight: "600", marginBottom: "32px" }}>About Me</h2>
        <p style={styles.aboutText}>
          My name is <strong>Gatluak Gatkuoth</strong>, currently a Computer Science student at the University of the People (2026-2029). I am passionate about technology, web development, and creating solutions that impact my community.
        </p>
        <h3 style={{ fontSize: "1.5rem", fontWeight: "600", marginTop: "40px", marginBottom: "16px" }}>Education & Certifications</h3>
        <ul style={{ listStyle: "disc inside", padding: 0, margin: "0 auto", maxWidth: "640px", color: "#374151" }}>
          <li>KCSE Graduate, Kakuma Refugee Secondary School, 2024</li>
          <li>Basic ICT, Resilience Action International, 2025</li>
          <li>Full Stack Development, Action for Refugee Life, 2026</li>
          <li>Computer Science Student, University of the People, 2026-2029</li>
        </ul>
        <h3 style={{ fontSize: "1.5rem", fontWeight: "600", marginTop: "40px", marginBottom: "16px" }}>Skills</h3>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px" }}>
          {skills.map(skill => <span key={skill} style={styles.skillBadge}>{skill}</span>)}
        </div>
      </motion.section>

      {/* Projects Section */}
      <motion.section id="projects" style={styles.section} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionVariant}>
        <h2 style={{ fontSize: "2rem", fontWeight: "600", marginBottom: "24px" }}>Projects</h2>
        <div style={{ textAlign: "center", marginBottom: "16px" }}>
          <button style={styles.connectBtn} onClick={() => setExpandedProjects(!expandedProjects)}>
            {expandedProjects ? "Collapse Projects" : "Expand Projects"}
          </button>
        </div>
        <AnimatePresence>
          {expandedProjects && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={styles.projectsGrid}>
              {projects.map(project => (
                <div
  key={project.title}
  style={{
    ...styles.projectCard,
    backgroundColor: "#fff",
    textAlign: "left",
  }}
  onMouseEnter={(e) =>
    (e.currentTarget.style.transform = "translateY(-5px)")
  }
  onMouseLeave={(e) =>
    (e.currentTarget.style.transform = "translateY(0)")
  }
>
  <h3 style={{ fontSize: "1.25rem", fontWeight: "bold" }}>
    {project.title}
  </h3>

  <p style={{ color: "#4B5563", marginTop: "8px" }}>
    {project.description}
  </p>

  <p style={{ color: "#9CA3AF", fontSize: "0.8rem", marginTop: "8px" }}>
    {project.year}
  </p>

  {/*  Buttons */}
  <div style={{ marginTop: "12px", display: "flex", gap: "10px" }}>
    <button
      style={styles.connectBtn}
      onClick={() => window.open(project.github)}
    >
      GitHub
    </button>

    <button
      style={{
        ...styles.connectBtn,
        backgroundColor: "#078a0e",
        color: "#fff",
      }}
      onClick={() => window.open(project.demo)}
    >
      Live Demo
    </button>
  </div>
</div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.section>

      {/* Connect Section */}
      <motion.section id="connect" style={{ ...styles.section, backgroundColor: "#fff" }} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionVariant}>
        <h2 style={{ fontSize: "2rem", fontWeight: "600", marginBottom: "24px" }}>Connect With Me</h2>
        <p style={{ color: "#4B5563", marginBottom: "24px" }}>Feel free to reach out via email or phone. Open to collaboration, mentorship, and tech projects!</p>
        <div style={styles.btnGroup}>
          {/* <button style={styles.connectBtn} onClick={() => window.open("https://mail.google.com/mail/u/0/#inbox")}>Email</button> */}
          <button style={styles.connectBtn} onClick={() => window.open("tel:+254112590503")}>Call</button>
          <button style={styles.connectBtn} onClick={() => window.open("https://github.com/humbleson675-arch/portfolio")}>GitHub</button>
          <button style={styles.connectBtn} onClick={() => window.open("https://linkedin.com/in/gatluak-gatkuoth-611bba3b6")}>LinkedIn</button>
        </div>
      </motion.section>

      {/* Contact Section */}
      <motion.section id="contact" style={{ ...styles.section, backgroundColor: "#f9fafb" }} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionVariant}>
        <h2 style={{ fontSize: "2rem", fontWeight: "600", marginBottom: "16px" }}>Contact Me</h2>
        <p style={{ color: "#4B5563", marginBottom: "24px" }}>Email: gatluakgatkuoth2@gmail.com | Phone: +254112590503</p>
        <div><button style={{ ...styles.connectBtn, border: "none", backgroundColor: "#078a0e", color: "#fff" }}>Send Message</button></div>
      </motion.section>

      {/* Footer */}
      <footer style={styles.footer}>
        © {new Date().getFullYear()} Gatluak Gatkuoth. All rights reserved.
      </footer>
    </div>
  );
}