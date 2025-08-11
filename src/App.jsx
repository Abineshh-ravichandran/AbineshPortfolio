import { useEffect, useRef, useState } from 'react'
import profilePic from '../Abinesh R.jpg'
import './App.css'

function App() {
  const sectionIds = ['about', 'projects', 'education', 'skills', 'achievements', 'contact']
  const [active, setActive] = useState('about')
  const [progress, setProgress] = useState(0)
  const observerRef = useRef(null)

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (observerRef.current) observerRef.current.disconnect()

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: [0.1, 0.25, 0.5, 0.75] }
    )

    sections.forEach((s) => observer.observe(s))
    observerRef.current = observer
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0
      setProgress(ratio)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} />
      <div className="bg-ornaments" aria-hidden="true">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
      </div>
      <div className="bg-grid" aria-hidden="true" />
      <div className="portfolio-container">
      <header>
        <img
          className="profile-pic"
          src={profilePic}
          alt="Profile"
        />
        <div>
          <h1>Abinesh R</h1>
          <p className="subtitle">Aspiring Data Scientist • Data Analyst</p>
          <div className="hero-cta">
            <a className="btn primary" href="/Resume.pdf" download>
              Download Resume
            </a>
            <a className="btn" href="mailto:abinesh.datascientist@gmail.com">
              Email Me
            </a>
            <a
              className="btn"
              href="https://github.com/abineshravichandran"
              target="_blank"
              rel="noreferrer noopener"
            >
              GitHub
            </a>
          </div>
        </div>
      </header>

      <nav aria-label="Primary">
        {sectionIds.map((id) => (
          <a key={id} href={`#${id}`} className={active === id ? 'active' : undefined}>
            {id.charAt(0).toUpperCase() + id.slice(1)}
          </a>
        ))}
      </nav>

      <main>
        <section id="about" className="card" aria-labelledby="about-title">
          <h2 id="about-title" className="section-title">About Me</h2>
          <p>
            Aspiring Data Scientist with hands-on experience in Python, machine learning
            (scikit-learn, TensorFlow), and data visualization (Matplotlib, Seaborn).
            Passionate about transforming raw data into actionable insights that drive
            business outcomes.
          </p>
        </section>

        <section id="projects" className="card" aria-labelledby="projects-title">
          <h2 id="projects-title" className="section-title">Projects</h2>
          <ul className="clean">
            <li>
              <strong>Smart Surveillance System for Unauthorized Access</strong> (May 2025)
              <br />
              Designed a real-time surveillance system using OpenCV and Python to detect
              unauthorized movement in restricted areas. Triggered alerts through motion
              detection algorithms and enabled practical deployment in security-sensitive zones.
              <br />
              <a href="#">GitHub: Smart Surveillance System</a>
            </li>
            <li>
              <strong>Multimodal Emotion Detection System</strong> (April 2025)
              <br />
              Built an emotion recognition system combining audio (MFCC features) and facial
              image data (CNN-based) for multimodal input classification. Achieved high accuracy
              using machine learning models, improving emotion detection reliability in real-world
              applications.
              <br />
              <a href="#">GitHub: Emotion Detection</a>
            </li>
            <li>
              <strong>Brain Tumor Classification using CNN &amp; Gradio</strong> (March 2025)
              <br />
              Built a deep learning model using Convolutional Neural Networks (CNN) to classify
              brain MRI images as tumor or non-tumor. Achieved high accuracy using TensorFlow and
              integrated the model with Gradio for real-time user interaction.
              <br />
              <a href="#">GitHub: Brain Tumor</a>
            </li>
          </ul>
        </section>

        <section id="education" className="card" aria-labelledby="education-title">
          <h2 id="education-title" className="section-title">Education</h2>
          <ul className="clean timeline">
            <li>
              <strong>Bachelor's in Computer Science and Engineering</strong> — University College of
              Engineering Nagercoil, Kanyakumari (2022–2026)
              <br />CGPA: 8.32
            </li>
            <li>
              <strong>HSC</strong> — Arunachala Matriculation Higher Secondary School, Kanyakumari (2022)
              <br />Score: 90%
            </li>
            <li>
              <strong>SSLC</strong> — Arunachala Matriculation Higher Secondary School, Kanyakumari (2020)
              <br />Score: 85%
            </li>
          </ul>
        </section>

        <section id="skills" className="card" aria-labelledby="skills-title">
          <h2 id="skills-title" className="section-title">Skills</h2>
          <h3 className="visually-hidden">Technical</h3>
          <ul className="pill-list">
            <li>Python</li>
            <li>Pandas</li>
            <li>NumPy</li>
            <li>scikit-learn</li>
            <li>TensorFlow</li>
            <li>Matplotlib</li>
            <li>Seaborn</li>
            <li>OpenCV</li>
            <li>SQL</li>
            <li>Data Cleaning</li>
            <li>Jupyter</li>
            <li>Git</li>
            <li>VS Code</li>
            <li>PyCharm</li>
          </ul>
          <h3 className="visually-hidden">Soft Skills</h3>
          <ul className="pill-list" style={{ marginTop: 12 }}>
            <li>Problem Solving</li>
            <li>Communication</li>
            <li>Critical Thinking</li>
            <li>Time Management</li>
            <li>Collaboration</li>
            <li>Adaptability</li>
          </ul>
          <h3 className="visually-hidden">Languages</h3>
          <ul className="pill-list" style={{ marginTop: 12 }}>
            <li>English</li>
            <li>Tamil</li>
            <li>Malayalam (Basic)</li>
          </ul>
        </section>

        <section id="achievements" className="card" aria-labelledby="achievements-title">
          <h2 id="achievements-title" className="section-title">Achievements &amp; Certifications</h2>
          <ul className="clean">
            <li>
              Completed 13 NPTEL courses, ranked among the top 1% of 7,596 candidates in one
              course, and was awarded the NPTEL Data Science Domain Certification. Invited to IIT
              Madras for the Star Certification felicitation ceremony.
            </li>
            <li>
              Secured First Place (Team Championship) and Second Place (Individual Excellence) at
              the Naan Mudhalvan – GUVI-HCL Hackathon 2025, and Third Place at the Cyber Security
              for Women Hackathon, ST Hindu College, Nagercoil, 2024.
            </li>
          </ul>
        </section>

        <section id="contact" className="card" aria-labelledby="contact-title">
          <h2 id="contact-title" className="section-title">Contact</h2>
          <p>
            Phone: <a href="tel:8754939207">8754939207</a>
          </p>
          <p>
            Email: <a href="mailto:abinesh.datascientist@gmail.com">abinesh.datascientist@gmail.com</a>
          </p>
          <p>
            GitHub: {' '}
            <a
              href="https://github.com/abineshravichandran"
              target="_blank"
              rel="noreferrer noopener"
            >
              abineshravichandran
            </a>
          </p>
        </section>
      </main>

      <a href="#top" className="btn primary back-to-top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
        ↑ Top
      </a>

      <footer>
        <a href="/Resume.pdf" download>
          Download Resume (PDF)
        </a>
      </footer>
      </div>
    </>
  )
}

export default App
