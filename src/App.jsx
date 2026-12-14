import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  MapPin,
  GraduationCap,
  Code2,
  Smartphone,
  Server,
  Wrench,
  BrainCircuit,
  BarChart3,
  Award,
  ArrowUpRight,
  ArrowRight,
  Sun,
  Moon,
  Menu,
  X,
  Globe,
  ShoppingBag,
} from 'lucide-react'

// ================================================================
//  DATA — EDIT DI SINI untuk memperbarui konten portofolio
// ================================================================
const DATA = {
  name: 'Ilham Khoiri',
  photo: '/profile-ilham.jpg',
  role: 'Front-End Web & Mobile UI Developer',
  availability: 'Terbuka untuk Magang & Kolaborasi',
  desc: 'Mahasiswa Teknik Informatika di Universitas Duta Bangsa Surakarta yang berfokus membangun antarmuka web dan aplikasi mobile yang bersih, fungsional, serta responsif menggunakan ekosistem React, Next.js, Tailwind CSS, dan Flutter.',
  location: 'Surakarta, Jawa Tengah',
  university: 'Universitas Duta Bangsa Surakarta',
  program: 'S1 Teknik Informatika · Semester 6',

  github: 'https://github.com/ilhamkhoiri',
  githubHandle: 'github.com/ilhamkhoiri',
  linkedin: 'https://www.linkedin.com/in/ilham-khoiri-code',
  linkedinHandle: 'linkedin.com/in/ilham-khoiri-code',
  email: 'ilhmkoiir@gmail.com',
  emailKampus: '230103063@mhs.udb.ac.id',

  stats: [
    { val: '3.44', label: 'IPK Kumulatif' },
    { val: '6', label: 'Semester Aktif' },
    { val: '7+', label: 'Proyek Selesai' },
    { val: '2', label: 'Sertifikasi' },
  ],

  education: [
    {
      period: '2023 — Sekarang',
      school: 'Universitas Duta Bangsa Surakarta',
      degree: 'S1 Teknik Informatika · IPK 3.44 / 4.00',
      current: true,
    },
    {
      period: '2020 — 2023',
      school: 'MA Al-Islam Jamsaren',
      degree: 'Pendidikan Menengah Atas · Surakarta',
      current: false,
    },
  ],

  // ── Skill Groups ──
  skills: [
    {
      cat: 'Front-End Web',
      icon: Code2,
      tags: ['React', 'Next.js', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3'],
    },
    {
      cat: 'Mobile Development',
      icon: Smartphone,
      tags: ['Flutter', 'Dart', 'Supabase'],
    },
    {
      cat: 'Back-End & Data',
      icon: Server,
      tags: ['Python', 'Flask', 'FastAPI', 'Node.js', 'PHP'],
    },
    {
      cat: 'Tools & Database',
      icon: Wrench,
      tags: ['Git', 'GitHub', 'MySQL', 'Figma', 'VS Code'],
    },
  ],

  // ── Projects — tambah objek baru di sini untuk proyek berikutnya ──
  projects: [
    {
      featured: true,
      badge: 'Proyek Terbaru',
      icon: BrainCircuit,
      category: 'Web Application · Machine Learning',
      title: 'Klasifikasi Kesiapan Karir VINIX7',
      desc: 'Aplikasi Web Admin untuk PT Vinix Seven Aurum (VINIX7) berbasis metodologi Knowledge Discovery in Databases (KDD) dan algoritma Hybrid Naive Bayes Classifier untuk mengklasifikasikan tingkat kesiapan karir peserta asesmen. Dilengkapi dashboard analitik, unggah batch & validasi berkas Excel, visualisasi Confusion Matrix, autentikasi JWT, serta ekspor laporan.',
      tech: ['React', 'Tailwind CSS', 'Flask', 'Python', 'Naive Bayes', 'MySQL'],
      link: 'https://github.com/ilhamkhoiri/klasifikasi-kesiapan-karir-vinix7',
      demo: 'https://klasifikasi-kesiapan-karir-vinix7.vercel.app',
      metrics: [
        { label: 'Akurasi Model', value: '95,29%' },
        { label: 'Weighted F1-Score', value: '95,39%' },
        { label: 'Dataset Asesmen', value: '2.975 Peserta' },
        { label: 'Metodologi', value: 'KDD · Hybrid NB' },
      ],
    },
    {
      featured: false,
      icon: ShoppingBag,
      category: 'Web Marketplace',
      role: 'Peran: Front-End Web Developer',
      title: 'FIKOM Preloved',
      desc: 'Website marketplace barang preloved mahasiswa FIKOM. Membangun halaman detail produk serta menghubungkan fitur lanjut chat langsung ke WhatsApp dengan pesan otomatis yang menanyakan ketersediaan produk, nama produk, dan harga.',
      tech: ['HTML/CSS', 'JavaScript', 'WhatsApp API', 'Responsive UI'],
      link: 'https://github.com/ilhamkhoiri',
    },
    {
      featured: false,
      icon: BarChart3,
      category: 'Data Analytics · SENATIB 2026',
      role: 'Peran: Web Developer & Researcher',
      title: 'Sistem Klasterisasi K-Means',
      desc: 'Aplikasi web visualisasi klasterisasi produk retail menggunakan algoritma K-Means++, normalisasi Z-Score, dan evaluasi Silhouette Method dengan React & Vite. Artikel ilmiah dipublikasikan dalam format IEEE pada SENATIB 2026.',
      tech: ['React', 'Vite', 'JavaScript', 'K-Means'],
      link: 'https://github.com/ilhamkhoiri',
    },
    {
      featured: false,
      icon: Smartphone,
      category: 'Mobile Application',
      role: 'Peran: Front-End Mobile Developer',
      title: 'Artakula',
      desc: 'Aplikasi mobile kolaboratif yang dibangun menggunakan Flutter dan Supabase. Berperan merancang antarmuka pengguna yang responsif serta menghubungkan tampilan dengan data real-time dari Supabase.',
      tech: ['Flutter', 'Dart', 'Supabase'],
      link: 'https://github.com/ilhamkhoiri',
    },
  ],

  // ── Certifications ──
  certs: [
    {
      name: 'Belajar Dasar Pemrograman Web',
      issuer: 'Dicoding Indonesia · Mei 2024',
      badge: 'Aktif s/d Mei 2027',
      active: true,
    },
    {
      name: 'Intro to Software Engineering',
      issuer: 'RevoU · Fundamental Course',
      badge: 'Selesai',
      active: false,
    },
  ],
}

// ================================================================
//  NAVIGATION ITEMS
// ================================================================
const NAV_ITEMS = [
  { id: 'about', label: 'Tentang' },
  { id: 'skills', label: 'Keahlian' },
  { id: 'projects', label: 'Proyek' },
  { id: 'certs', label: 'Sertifikasi' },
  { id: 'contact', label: 'Kontak' },
]

// ================================================================
//  HOOKS
// ================================================================
function useSectionActive() {
  const [active, setActive] = useState('')

  useEffect(() => {
    const updateActive = () => {
      if (window.scrollY < 220) {
        setActive('')
        return
      }
      const probe = window.scrollY + window.innerHeight * 0.35
      let current = ''
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id)
        if (el && el.offsetTop <= probe) {
          current = item.id
        }
      }
      setActive(current)
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive)
    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [])

  return active
}

function useTheme() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light'
    return localStorage.getItem('ik-theme') || 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('ik-theme', theme)
  }, [theme])

  const toggleTheme = () => setTheme(prev => (prev === 'light' ? 'dark' : 'light'))
  return { theme, toggleTheme }
}

// ================================================================
//  SHARED COMPONENTS
// ================================================================
function Section({ id, alt = false, children }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-70px' })

  return (
    <section id={id} ref={ref} className={`section ${alt ? 'section-alt' : ''}`}>
      <motion.div
        className="container"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </section>
  )
}

function SectionHeader({ eyebrow, title, subtitle, action }) {
  return (
    <div className="section-header">
      <div>
        <div className="section-eyebrow">{eyebrow}</div>
        <h2 className="section-title">{title}</h2>
        {subtitle && <p className="section-subtitle">{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  )
}

// ================================================================
//  NAVBAR
// ================================================================
function Navbar({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const active = useSectionActive()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = id => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className={`navbar ${scrolled || menuOpen ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a
          href="#"
          className="brand"
          onClick={e => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        >
          <span className="brand-mark">IK</span>
          <span>{DATA.name}</span>
        </a>

        <nav className="nav-links" aria-label="Navigasi utama">
          {NAV_ITEMS.map(item => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`nav-link ${active === item.id ? 'active' : ''}`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            onClick={onToggleTheme}
            className="icon-btn"
            aria-label={theme === 'light' ? 'Aktifkan mode gelap' : 'Aktifkan mode terang'}
            title={theme === 'light' ? 'Mode Gelap' : 'Mode Terang'}
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </button>

          <a
            href={DATA.github}
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary btn-sm"
          >
            <Github size={14} />
            <span className="navbar-action-label">GitHub</span>
            <ArrowUpRight size={13} />
          </a>

          <button
            type="button"
            className="icon-btn mobile-menu-toggle"
            onClick={() => setMenuOpen(prev => !prev)}
            aria-label="Menu navigasi"
          >
            {menuOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
          >
            {NAV_ITEMS.map(item => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`nav-link ${active === item.id ? 'active' : ''}`}
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

// ================================================================
//  HERO
// ================================================================
function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-grid">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="status-pill">
              <span className="status-dot" />
              <span>{DATA.availability}</span>
            </div>

            <h1 className="hero-title">{DATA.name}</h1>
            <p className="hero-role">{DATA.role}</p>
            <p className="hero-desc">{DATA.desc}</p>

            <div className="hero-cta">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() =>
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                <span>Lihat Portofolio</span>
                <ArrowRight size={15} />
              </button>

              <a
                href={DATA.github}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                <Github size={15} />
                <span>GitHub</span>
              </a>

              <a
                href={DATA.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                <Linkedin size={15} />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            className="hero-Visual"
            initial={{ opacity: 0, scale: 0.97, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="portrait-frame">
              <div className="portrait-img-box">
                <img
                  src={DATA.photo}
                  alt={`Foto profil ${DATA.name}`}
                  className="portrait-img"
                />
              </div>
              <div className="portrait-caption">
                <div className="portrait-caption-item">
                  <GraduationCap size={14} style={{ color: 'var(--accent-text)', flexShrink: 0 }} />
                  <span>UDB Surakarta · Informatika</span>
                </div>
                <div className="portrait-caption-item">
                  <MapPin size={13} style={{ color: 'var(--accent-text)', flexShrink: 0 }} />
                  <span>Surakarta</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="hero-stats-strip"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
        >
          {DATA.stats.map((stat, idx) => (
            <div key={idx} className="hero-stat-item">
              <div className="hero-stat-val">{stat.val}</div>
              <div className="hero-stat-label">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// ================================================================
//  ABOUT
// ================================================================
function About() {
  return (
    <Section id="about" alt>
      <SectionHeader
        eyebrow="Tentang Saya"
        title="Latar Belakang & Fokus Pengembangan"
      />

      <div className="about-grid">
        <div className="about-prose">
          <p>
            Saya <strong>{DATA.name}</strong>, mahasiswa S1 Teknik Informatika di{' '}
            <strong>{DATA.university}</strong> yang memiliki ketertarikan kuat pada rekayasa{' '}
            <strong>antarmuka web modern</strong> — menerjemahkan kebutuhan pengguna dan data
            kompleks menjadi tampilan yang intuitif, rapi, serta nyaman digunakan di berbagai
            perangkat.
          </p>
          <p>
            Selain membangun aplikasi web berbasis <strong>React</strong>,{' '}
            <strong>Next.js</strong>, dan <strong>Tailwind CSS</strong>, saya juga mengembangkan
            antarmuka aplikasi mobile lintas platform menggunakan <strong>Flutter</strong> serta
            mengintegrasikan layanan REST API berbasis Python (<strong>Flask</strong> /{' '}
            <strong>FastAPI</strong>) untuk solusi berbasis data dan <em>machine learning</em>.
          </p>
          <p>
            Saat ini saya aktif mengembangkan proyek-proyek aplikatif serta terbuka terhadap
            kesempatan <strong>magang (internship)</strong> maupun kolaborasi pengembangan produk
            digital di lingkungan industri.
          </p>
        </div>

        <div className="edu-card">
          <div className="edu-card-title">
            <GraduationCap size={18} style={{ color: 'var(--accent-text)' }} />
            <span>Riwayat Pendidikan</span>
          </div>

          <div className="edu-list">
            {DATA.education.map((edu, idx) => (
              <div key={idx} className={`edu-item ${edu.current ? 'current' : ''}`}>
                <div className="edu-period">{edu.period}</div>
                <div className="edu-school">{edu.school}</div>
                <div className="edu-degree">{edu.degree}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}

// ================================================================
//  SKILLS
// ================================================================
function Skills() {
  return (
    <Section id="skills">
      <SectionHeader
        eyebrow="Keahlian Teknis"
        title="Teknologi & Perangkat Kerja"
        subtitle="Perangkat dan teknologi utama yang saya gunakan dalam merancang, membangun, dan mengelola aplikasi."
      />

      <div className="skills-grid">
        {DATA.skills.map((group, idx) => {
          const Icon = group.icon
          return (
            <div key={idx} className="skill-card">
              <div className="skill-icon-wrap">
                <Icon size={18} />
              </div>
              <h3 className="skill-title">{group.cat}</h3>
              <div className="skill-tags">
                {group.tags.map((tag, j) => (
                  <span key={j} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </Section>
  )
}

// ================================================================
//  PROJECTS
// ================================================================
function Projects() {
  const featuredProjects = DATA.projects.filter(p => p.featured)
  const regularProjects = DATA.projects.filter(p => !p.featured)

  return (
    <Section id="projects" alt>
      <SectionHeader
        eyebrow="Portofolio"
        title="Proyek Pilihan"
        subtitle="Kumpulan proyek pengembangan aplikasi web, mobile, dan analitik data yang telah saya kerjakan."
        action={
          <a
            href={DATA.github}
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary btn-sm"
          >
            <Github size={14} />
            <span>Semua Repositori</span>
            <ArrowUpRight size={13} />
          </a>
        }
      />

      <div className="projects-stack">
        {featuredProjects.map((project, idx) => {
          const Icon = project.icon
          return (
            <article key={`featured-${idx}`} className="project-featured">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div className="project-top">
                  <div className="project-cat-group">
                    <span className="project-icon">
                      <Icon size={18} />
                    </span>
                    <span className="project-category">{project.category}</span>
                    {project.badge && <span className="badge-new">{project.badge}</span>}
                  </div>
                </div>

                <h3 className="project-title" style={{ fontSize: '1.35rem' }}>
                  {project.title}
                </h3>

                <p className="project-desc">{project.desc}</p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 2 }}>
                  {project.tech.map((t, j) => (
                    <span key={j} className="tag tag-accent">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="project-links" style={{ marginTop: 6 }}>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link primary"
                  >
                    <Github size={14} />
                    <span>Repositori GitHub</span>
                    <ArrowUpRight size={13} />
                  </a>

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                    >
                      <Globe size={14} />
                      <span>Live Demo</span>
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </div>

              {project.metrics && (
                <div className="project-featured-aside">
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 11,
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.07em',
                      color: 'var(--accent-text)',
                      marginBottom: 2,
                    }}
                  >
                    Sorotan Teknis
                  </div>
                  {project.metrics.map((m, mIdx) => (
                    <div key={mIdx} className="metric-row">
                      <span className="metric-label">{m.label}</span>
                      <span className="metric-value">{m.value}</span>
                    </div>
                  ))}
                </div>
              )}
            </article>
          )
        })}

        <div className="projects-grid">
          {regularProjects.map((project, idx) => {
            const Icon = project.icon
            return (
              <article key={`reg-${idx}`} className="project-card">
                <div className="project-top">
                  <div className="project-cat-group">
                    <span className="project-icon">
                      <Icon size={18} />
                    </span>
                    <span className="project-category">{project.category}</span>
                  </div>
                </div>

                <h3 className="project-title">{project.title}</h3>
                {project.role && <div className="project-role-line">{project.role}</div>}
                <p className="project-desc">{project.desc}</p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {project.tech.map((t, j) => (
                    <span key={j} className="tag">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="project-footer">
                  <div className="project-links">
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="project-link"
                      >
                        <Globe size={13} />
                        <span>Demo</span>
                      </a>
                    )}
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                    >
                      <Github size={13} />
                      <span>GitHub</span>
                      <ArrowUpRight size={12} />
                    </a>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </Section>
  )
}

// ================================================================
//  CERTIFICATIONS
// ================================================================
function Certifications() {
  return (
    <Section id="certs">
      <SectionHeader
        eyebrow="Kredensial"
        title="Sertifikasi & Pelatihan"
      />

      <div className="certs-grid">
        {DATA.certs.map((cert, idx) => (
          <div key={idx} className="cert-card">
            <div className="cert-left">
              <div className="cert-icon">
                <Award size={18} />
              </div>
              <div>
                <h3 className="cert-name">{cert.name}</h3>
                <div className="cert-issuer">{cert.issuer}</div>
              </div>
            </div>
            <span className={`cert-badge ${cert.active ? 'active' : 'done'}`}>
              {cert.badge}
            </span>
          </div>
        ))}
      </div>
    </Section>
  )
}

// ================================================================
//  CONTACT & FOOTER
// ================================================================
function Contact() {
  const channels = [
    {
      label: 'Email Personal',
      value: DATA.email,
      href: `mailto:${DATA.email}`,
      icon: Mail,
      external: false,
    },
    {
      label: 'Email Akademik',
      value: DATA.emailKampus,
      href: `mailto:${DATA.emailKampus}`,
      icon: Mail,
      external: false,
    },
    {
      label: 'GitHub Terbaru',
      value: DATA.githubHandle,
      href: DATA.github,
      icon: Github,
      external: true,
    },
    {
      label: 'LinkedIn',
      value: DATA.linkedinHandle,
      href: DATA.linkedin,
      icon: Linkedin,
      external: true,
    },
  ]

  return (
    <Section id="contact" alt>
      <div className="contact-card">
        <div>
          <div className="section-eyebrow">Kontak</div>
          <h2 className="section-title" style={{ marginBottom: 14 }}>
            Mari Terhubung & Berkolaborasi
          </h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: 24 }}>
            Terbuka untuk diskusi mengenai kesempatan magang Front-End Developer, kolaborasi
            pengembangan aplikasi web/mobile, maupun proyek teknologi lainnya.
          </p>
          <a href={`mailto:${DATA.email}`} className="btn btn-primary">
            <Mail size={15} />
            <span>Kirim Pesan Email</span>
          </a>
        </div>

        <div className="contact-channels">
          {channels.map((ch, idx) => {
            const Icon = ch.icon
            return (
              <a
                key={idx}
                href={ch.href}
                target={ch.external ? '_blank' : '_self'}
                rel={ch.external ? 'noreferrer' : undefined}
                className="channel-item"
              >
                <div className="channel-left">
                  <span className="channel-icon">
                    <Icon size={16} />
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div className="channel-label">{ch.label}</div>
                    <div className="channel-value">{ch.value}</div>
                  </div>
                </div>
                <ArrowUpRight size={15} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
              </a>
            )
          })}
        </div>
      </div>
    </Section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>© {new Date().getFullYear()} {DATA.name}. Seluruh hak cipta dilindungi.</div>
        <div className="footer-links">
          <a href={DATA.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={DATA.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={`mailto:${DATA.email}`}>Email</a>
        </div>
      </div>
    </footer>
  )
}

// ================================================================
//  APP ROOT
// ================================================================
export default function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
