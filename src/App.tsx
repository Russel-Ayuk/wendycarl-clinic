import { useState, useEffect, useRef } from 'react'

const NAV_LINKS = ['Services', 'About', 'Team', 'Contact']

const SERVICES = [
  {
    icon: '⬡',
    title: 'General Medicine',
    desc: 'Comprehensive primary care for individuals and families — from routine check-ups to chronic condition management.',
  },
  {
    icon: '⬡',
    title: 'Preventive Health',
    desc: 'Personalised wellness programmes, health screenings, and vaccinations designed to keep you ahead of illness.',
  },
  {
    icon: '⬡',
    title: 'Specialist Referrals',
    desc: 'Seamless coordination with a trusted network of specialists across every major discipline.',
  },
  {
    icon: '⬡',
    title: 'Mental Wellbeing',
    desc: 'Compassionate support for mental health, with counselling services integrated into your care plan.',
  },
]

const TEAM = [
  {
    name: ' Dr. Charls Norman',
    role: 'Founder & Chief Physician',
    photo: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=480&h=560&fit=crop&auto=format',
    bio: 'Board-certified in internal medicine with 20+ years of patient-centred practice across three continents.',
  },
  {
    name: 'Dr. Amara Osei',
    role: 'Senior Physician',
    photo: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=480&h=560&fit=crop&auto=format',
    bio: 'Specialist in preventive medicine and chronic disease management, known for a warm and thorough approach.',
  },
  {
    name: 'Dr. Lena Hartmann',
    role: 'Mental Health Lead',
    photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=480&h=560&fit=crop&auto=format',
    bio: 'Clinical psychologist integrating evidence-based therapies with holistic wellbeing strategies.',
  },
]

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, visible }
}

function Splash({ onEnter }: { onEnter: () => void }) {
  const [leaving, setLeaving] = useState(false)

  const handleEnter = () => {
    setLeaving(true)
    setTimeout(onEnter, 800)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #1a3d2b 0%, #0e2419 50%, #1a3d2b 100%)',
        opacity: leaving ? 0 : 1,
        transform: leaving ? 'scale(1.04)' : 'scale(1)',
        transition: 'opacity 0.8s ease, transform 0.8s ease',
      }}
    >
      {/* Texture overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 80%, rgba(201,165,90,0.12) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(201,165,90,0.08) 0%, transparent 40%)`,
        }}
      />

      {/* Decorative ring */}
      <div
        className="absolute"
        style={{
          width: 600,
          height: 600,
          borderRadius: '50%',
          border: '1px solid rgba(201,165,90,0.18)',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      />
      <div
        className="absolute"
        style={{
          width: 800,
          height: 800,
          borderRadius: '50%',
          border: '1px solid rgba(201,165,90,0.08)',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-8">
        {/* Wordmark */}
        <div
          className="mb-3"
          style={{
            fontFamily: 'var(--font-display)',
            color: '#c9a55a',
            fontSize: '11px',
            letterSpacing: '0.35em',
            fontWeight: 400,
          }}
        >
          EST. 2008 · LONDON
        </div>

        <h1
          style={{
            fontFamily: 'var(--font-display)',
            color: '#f7f3ee',
            fontSize: 'clamp(3rem, 8vw, 6.5rem)',
            fontWeight: 300,
            lineHeight: 1.05,
            letterSpacing: '-0.01em',
            marginBottom: '0.2em',
          }}
        >
          Wendycarl
        </h1>
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            color: '#c9a55a',
            fontSize: 'clamp(3rem, 8vw, 6.5rem)',
            fontWeight: 300,
            fontStyle: 'italic',
            lineHeight: 1.05,
            marginBottom: '2rem',
          }}
        >
          Clinic
        </h1>

        <div
          style={{
            width: 48,
            height: 1,
            backgroundColor: 'rgba(201,165,90,0.6)',
            marginBottom: '2rem',
          }}
        />

        <p
          style={{
            color: 'rgba(247,243,238,0.65)',
            fontFamily: 'var(--font-body)',
            fontSize: '1.05rem',
            fontWeight: 300,
            letterSpacing: '0.04em',
            maxWidth: 420,
            lineHeight: 1.7,
            marginBottom: '3rem',
          }}
        >
          Where modern medicine meets compassionate care. Your health, in trusted hands.
        </p>

        <button
          onClick={handleEnter}
          style={{
            background: 'transparent',
            border: '1px solid rgba(201,165,90,0.7)',
            color: '#c9a55a',
            fontFamily: 'var(--font-body)',
            fontSize: '0.8rem',
            fontWeight: 500,
            letterSpacing: '0.2em',
            padding: '0.9rem 2.8rem',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            textTransform: 'uppercase',
          }}
          onMouseEnter={e => {
            const btn = e.currentTarget
            btn.style.background = 'rgba(201,165,90,0.12)'
            btn.style.borderColor = '#c9a55a'
          }}
          onMouseLeave={e => {
            const btn = e.currentTarget
            btn.style.background = 'transparent'
            btn.style.borderColor = 'rgba(201,165,90,0.7)'
          }}
        >
          Enter
        </button>
      </div>

      {/* Bottom line */}
      <div
        className="absolute bottom-8"
        style={{
          color: 'rgba(247,243,238,0.3)',
          fontFamily: 'var(--font-body)',
          fontSize: '0.72rem',
          letterSpacing: '0.15em',
        }}
      >
        WENDYCARL CLINIC · ALL RIGHTS RESERVED
      </div>
    </div>
  )
}

function Navbar({ visible }: { visible: boolean }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 40,
        padding: scrolled ? '1rem 2.5rem' : '1.6rem 2.5rem',
        background: scrolled ? 'rgba(247,243,238,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(26,61,43,0.12)' : 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        transition: 'all 0.35s ease',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(-12px)',
      }}
    >
      <a
        href="#top"
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.25rem',
          fontWeight: 400,
          color: scrolled ? '#1a3d2b' : '#f7f3ee',
          textDecoration: 'none',
          letterSpacing: '0.01em',
        }}
      >
        Wendycarl <em>Clinic</em>
      </a>

      {/* Desktop nav */}
      <div className="hidden md:flex items-center gap-8">
        {NAV_LINKS.map(link => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.78rem',
              fontWeight: 500,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: scrolled ? '#1a3d2b' : 'rgba(247,243,238,0.85)',
              textDecoration: 'none',
              transition: 'color 0.2s',
            }}
          >
            {link}
          </a>
        ))}
        <a
          href="#contact"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.75rem',
            fontWeight: 500,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: scrolled ? '#f7f3ee' : '#1a3d2b',
            background: scrolled ? '#1a3d2b' : '#c9a55a',
            padding: '0.6rem 1.5rem',
            textDecoration: 'none',
            transition: 'all 0.25s',
          }}
        >
          Book Now
        </a>
      </div>

      {/* Mobile hamburger */}
      <button
        className="md:hidden"
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: scrolled ? '#1a3d2b' : '#f7f3ee',
          fontSize: '1.4rem',
        }}
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            background: '#f7f3ee',
            padding: '1.5rem 2.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.2rem',
            borderBottom: '1px solid rgba(26,61,43,0.12)',
          }}
        >
          {NAV_LINKS.map(link => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.9rem',
                fontWeight: 500,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#1a3d2b',
                textDecoration: 'none',
              }}
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}

function HeroSection() {
  const { ref, visible } = useInView(0.05)
  return (
    <section
      id="top"
      ref={ref}
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        overflow: 'hidden',
      }}
    >
      {/* Left: text */}
      <div
        style={{
          background: '#1a3d2b',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 'clamp(6rem, 10vw, 9rem) clamp(2rem, 5vw, 5rem)',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateX(0)' : 'translateX(-30px)',
          transition: 'opacity 0.9s ease, transform 0.9s ease',
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-body)',
            color: '#c9a55a',
            fontSize: '0.72rem',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            marginBottom: '1.5rem',
          }}
        >
          Wendycarl Clinic
        </div>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            color: '#f7f3ee',
            fontSize: 'clamp(2.5rem, 4.5vw, 4.2rem)',
            fontWeight: 300,
            lineHeight: 1.1,
            marginBottom: '1.8rem',
          }}
        >
          Medicine that puts<br />
          <em style={{ color: '#c9a55a', fontWeight: 300 }}>people first</em>
        </h2>
        <p
          style={{
            fontFamily: 'var(--font-body)',
            color: 'rgba(247,243,238,0.65)',
            fontSize: '1.05rem',
            fontWeight: 300,
            lineHeight: 1.8,
            maxWidth: 420,
            marginBottom: '2.8rem',
          }}
        >
          For over 5 years, Wendycarl Clinic has delivered exceptional, patient-centred healthcare — combining the precision of modern medicine with the warmth of a trusted family practice.
        </p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <a
            href="#services"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.78rem',
              fontWeight: 500,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: '#1a3d2b',
              background: '#c9a55a',
              padding: '0.9rem 2rem',
              textDecoration: 'none',
              display: 'inline-block',
              transition: 'background 0.25s',
            }}
          >
            Our Services
          </a>
          <a
            href="#contact"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.78rem',
              fontWeight: 500,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: '#f7f3ee',
              background: 'transparent',
              border: '1px solid rgba(247,243,238,0.4)',
              padding: '0.9rem 2rem',
              textDecoration: 'none',
              display: 'inline-block',
              transition: 'border-color 0.25s',
            }}
          >
            Book Appointment
          </a>
        </div>

        {/* Stats */}
        <div
          style={{
            display: 'flex',
            gap: '2.5rem',
            marginTop: '4rem',
            paddingTop: '2.5rem',
            borderTop: '1px solid rgba(247,243,238,0.12)',
          }}
        >
          {[['15+', 'Years of care'], ['2,000+', 'Patients served'], ['5', 'Specialists']].map(([num, label]) => (
            <div key={label}>
              <div style={{ fontFamily: 'var(--font-display)', color: '#c9a55a', fontSize: '1.8rem', fontWeight: 300 }}>{num}</div>
              <div style={{ fontFamily: 'var(--font-body)', color: 'rgba(247,243,238,0.45)', fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginTop: '0.2rem' }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right: photo */}
      <div
        style={{
          position: 'relative',
          overflow: 'hidden',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateX(0)' : 'translateX(30px)',
          transition: 'opacity 1.1s ease 0.2s, transform 1.1s ease 0.2s',
          background: '#2a5c3f',
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=900&h=1100&fit=crop&auto=format"
          alt="Bright, welcoming clinic reception area"
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to right, rgba(26,61,43,0.3) 0%, transparent 40%)',
          }}
        />
      </div>

      {/* Responsive override for mobile */}
      <style>{`
        @media (max-width: 900px) {
          #top { grid-template-columns: 1fr !important; }
          #top > div:last-child { min-height: 280px; }
        }
      `}</style>
    </section>
  )
}

function ServicesSection() {
  const { ref, visible } = useInView()
  return (
    <section
      id="services"
      ref={ref}
      style={{
        background: '#f7f3ee',
        padding: 'clamp(5rem, 10vw, 9rem) clamp(2rem, 6vw, 7rem)',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(30px)',
        transition: 'opacity 0.8s ease, transform 0.8s ease',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '5rem', alignItems: 'start' }}>
          {/* Left label */}
          <div>
            <div
              style={{
                fontFamily: 'var(--font-body)',
                color: '#c9a55a',
                fontSize: '0.72rem',
                letterSpacing: '0.3em',
                textTransform: 'uppercase',
                marginBottom: '1rem',
              }}
            >
              What we offer
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                color: '#1a3d2b',
                fontSize: 'clamp(2rem, 3.5vw, 3rem)',
                fontWeight: 300,
                lineHeight: 1.15,
              }}
            >
              Care for every<br />
              <em>stage of life</em>
            </h2>
          </div>

          {/* Right grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2px' }}>
            {SERVICES.map((s, i) => (
              <div
                key={s.title}
                style={{
                  background: i % 2 === 0 ? '#1a3d2b' : '#2a5c3f',
                  padding: '2.5rem 2rem',
                  transition: 'background 0.25s',
                  cursor: 'default',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.background = '#c9a55a' }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.background = i % 2 === 0 ? '#1a3d2b' : '#2a5c3f' }}
              >
                <div style={{ fontFamily: 'var(--font-display)', color: 'rgba(247,243,238,0.3)', fontSize: '2rem', marginBottom: '1.2rem' }}>{s.icon}</div>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    color: '#f7f3ee',
                    fontSize: '1.25rem',
                    fontWeight: 400,
                    marginBottom: '0.8rem',
                  }}
                >
                  {s.title}
                </h3>
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: 'rgba(247,243,238,0.6)',
                    fontSize: '0.9rem',
                    lineHeight: 1.75,
                    fontWeight: 300,
                  }}
                >
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #services > div > div { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
          #services > div > div > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

function AboutSection() {
  const { ref, visible } = useInView()
  return (
    <section
      id="about"
      ref={ref}
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: '#ede8e0',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(30px)',
        transition: 'opacity 0.9s ease, transform 0.9s ease',
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          minHeight: 560,
        }}
      >
        {/* Photo */}
        <div style={{ position: 'relative', background: '#1a3d2b', minHeight: 400 }}>
          <img
            src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800&h=700&fit=crop&auto=format"
            alt="Doctor consulting with patient in a warm, modern examination room"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '40%',
              background: 'linear-gradient(to top, rgba(26,61,43,0.6), transparent)',
            }}
          />
        </div>

        {/* Text */}
        <div
          style={{
            padding: 'clamp(4rem, 7vw, 7rem) clamp(2rem, 5vw, 5rem)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-body)',
              color: '#c9a55a',
              fontSize: '0.72rem',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              marginBottom: '1rem',
            }}
          >
            Our story
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              color: '#1a3d2b',
              fontSize: 'clamp(2rem, 3.5vw, 3rem)',
              fontWeight: 300,
              lineHeight: 1.15,
              marginBottom: '1.8rem',
            }}
          >
            Founded on the belief that <em>patients deserve better</em>
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              color: '#5a5650',
              fontSize: '1rem',
              lineHeight: 1.85,
              fontWeight: 300,
              marginBottom: '1.2rem',
            }}
          >
            Wendycarl Clinic was founded in 2015 by Dr. Charls Norman after years of witnessing fragmented care in large hospital systems. He envisioned a practice where every patient is known by name, not number.
          </p>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              color: '#5a5650',
              fontSize: '1rem',
              lineHeight: 1.85,
              fontWeight: 300,
            }}
          >
            Today, our multidisciplinary team operates across two locations, delivering integrated primary and specialist care under one roof — with the intimacy of a neighbourhood practice and the capability of a modern clinic.
          </p>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              marginTop: '2.5rem',
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: '50%',
                background: '#1a3d2b',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#c9a55a',
                fontFamily: 'var(--font-display)',
                fontSize: '1.2rem',
                fontStyle: 'italic',
              }}
            >
              W
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', color: '#1a3d2b', fontSize: '1rem', fontWeight: 400 }}> Dr. Charls Norman</div>
              <div style={{ fontFamily: 'var(--font-body)', color: '#8a8278', fontSize: '0.8rem', letterSpacing: '0.05em' }}>Founder & Chief Physician</div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #about > div { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

function TeamSection() {
  const { ref, visible } = useInView()
  return (
    <section
      id="team"
      ref={ref}
      style={{
        background: '#1a3d2b',
        padding: 'clamp(5rem, 10vw, 9rem) clamp(2rem, 6vw, 7rem)',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(30px)',
        transition: 'opacity 0.8s ease, transform 0.8s ease',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div
            style={{
              fontFamily: 'var(--font-body)',
              color: '#c9a55a',
              fontSize: '0.72rem',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              marginBottom: '1rem',
            }}
          >
            The people behind your care
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              color: '#f7f3ee',
              fontSize: 'clamp(2rem, 3.5vw, 3rem)',
              fontWeight: 300,
            }}
          >
            Meet our <em style={{ color: '#c9a55a' }}>team</em>
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '2px',
          }}
        >
          {TEAM.map(member => (
            <div
              key={member.name}
              style={{ position: 'relative', overflow: 'hidden', background: '#0e2419', cursor: 'default' }}
              className="team-card"
            >
              <img
                src={member.photo}
                alt={member.name}
                style={{ width: '100%', height: 380, objectFit: 'cover', display: 'block', transition: 'transform 0.5s ease' }}
                onMouseEnter={e => { (e.target as HTMLImageElement).style.transform = 'scale(1.04)' }}
                onMouseLeave={e => { (e.target as HTMLImageElement).style.transform = 'scale(1)' }}
              />
              <div
                style={{
                  padding: '1.8rem 1.6rem',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    color: '#f7f3ee',
                    fontSize: '1.2rem',
                    fontWeight: 400,
                    marginBottom: '0.3rem',
                  }}
                >
                  {member.name}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: '#c9a55a',
                    fontSize: '0.75rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    marginBottom: '0.9rem',
                  }}
                >
                  {member.role}
                </div>
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: 'rgba(247,243,238,0.5)',
                    fontSize: '0.88rem',
                    lineHeight: 1.75,
                    fontWeight: 300,
                  }}
                >
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #team > div > div:last-child { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 650px) {
          #team > div > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

function ContactSection() {
  const { ref, visible } = useInView()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  const inputStyle = {
    width: '100%',
    background: 'rgba(247,243,238,0.07)',
    border: '1px solid rgba(247,243,238,0.2)',
    color: '#f7f3ee',
    fontFamily: 'var(--font-body)',
    fontSize: '0.95rem',
    fontWeight: 300,
    padding: '0.9rem 1rem',
    outline: 'none',
    transition: 'border-color 0.2s',
    borderRadius: 0,
  } as React.CSSProperties

  return (
    <section
      id="contact"
      ref={ref}
      style={{
        background: '#0e2419',
        padding: 'clamp(5rem, 10vw, 9rem) clamp(2rem, 6vw, 7rem)',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(30px)',
        transition: 'opacity 0.8s ease, transform 0.8s ease',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6rem', alignItems: 'start' }}>
        {/* Info */}
        <div>
          <div
            style={{
              fontFamily: 'var(--font-body)',
              color: '#c9a55a',
              fontSize: '0.72rem',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              marginBottom: '1rem',
            }}
          >
            Get in touch
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              color: '#f7f3ee',
              fontSize: 'clamp(2rem, 3.5vw, 3rem)',
              fontWeight: 300,
              lineHeight: 1.15,
              marginBottom: '2rem',
            }}
          >
            Book an appointment<br />
            <em style={{ color: '#c9a55a' }}>today</em>
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.8rem' }}>
            {[
              ['Location', '14 Harley Street, London W1G 9PQ'],
              ['Hours', 'Mon–Fri 8:00–18:00 · Sat 9:00–13:00'],
              ['Phone', '+44 (0)20 7946 0823'],
              ['Email', 'hello@wendycarlclinic.co.uk'],
            ].map(([label, value]) => (
              <div key={label}>
                <div
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: '#c9a55a',
                    fontSize: '0.7rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    marginBottom: '0.3rem',
                  }}
                >
                  {label}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: 'rgba(247,243,238,0.7)',
                    fontSize: '0.95rem',
                    fontWeight: 300,
                  }}
                >
                  {value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <div>
          {sent ? (
            <div
              style={{
                border: '1px solid rgba(201,165,90,0.4)',
                padding: '3rem 2rem',
                textAlign: 'center',
              }}
            >
              <div style={{ fontFamily: 'var(--font-display)', color: '#c9a55a', fontSize: '1.5rem', fontStyle: 'italic', marginBottom: '1rem' }}>Thank you</div>
              <p style={{ fontFamily: 'var(--font-body)', color: 'rgba(247,243,238,0.6)', fontSize: '0.95rem', lineHeight: 1.7 }}>
                We've received your message and will be in touch within one business day.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <input
                style={inputStyle}
                placeholder="Full name"
                value={form.name}
                required
                onChange={e => setForm({ ...form, name: e.target.value })}
                onFocus={e => { e.target.style.borderColor = 'rgba(201,165,90,0.8)' }}
                onBlur={e => { e.target.style.borderColor = 'rgba(247,243,238,0.2)' }}
              />
              <input
                style={inputStyle}
                type="email"
                placeholder="Email address"
                value={form.email}
                required
                onChange={e => setForm({ ...form, email: e.target.value })}
                onFocus={e => { e.target.style.borderColor = 'rgba(201,165,90,0.8)' }}
                onBlur={e => { e.target.style.borderColor = 'rgba(247,243,238,0.2)' }}
              />
              <textarea
                style={{ ...inputStyle, resize: 'vertical', minHeight: 140 }}
                placeholder="How can we help you?"
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                onFocus={e => { e.target.style.borderColor = 'rgba(201,165,90,0.8)' }}
                onBlur={e => { e.target.style.borderColor = 'rgba(247,243,238,0.2)' }}
              />
              <button
                type="submit"
                style={{
                  background: '#c9a55a',
                  color: '#1a3d2b',
                  border: 'none',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  padding: '1rem 2rem',
                  cursor: 'pointer',
                  transition: 'background 0.25s',
                  marginTop: '0.5rem',
                  alignSelf: 'flex-start',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = '#e4c98a' }}
                onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = '#c9a55a' }}
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #contact > div { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}</style>
    </section>
  )
}

function Footer() {
  return (
    <footer
      style={{
        background: '#0a1a10',
        padding: '2.5rem clamp(2rem, 6vw, 7rem)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem',
        borderTop: '1px solid rgba(201,165,90,0.15)',
      }}
    >
      <span
        style={{
          fontFamily: 'var(--font-display)',
          color: 'rgba(247,243,238,0.4)',
          fontSize: '0.9rem',
          fontStyle: 'italic',
        }}
      >
        Wendycarl Clinic
      </span>
      <span
        style={{
          fontFamily: 'var(--font-body)',
          color: 'rgba(247,243,238,0.25)',
          fontSize: '0.72rem',
          letterSpacing: '0.1em',
        }}
      >
        © 2026 Wendycarl Clinic Ltd · All rights reserved
      </span>
    </footer>
  )
}

export default function App() {
  const [splashDone, setSplashDone] = useState(false)
  const [navVisible, setNavVisible] = useState(false)

  const handleSplashExit = () => {
    setSplashDone(true)
    setTimeout(() => setNavVisible(true), 300)
  }

  return (
    <>
      {!splashDone && <Splash onEnter={handleSplashExit} />}
      <div style={{ opacity: splashDone ? 1 : 0, transition: 'opacity 0.6s ease 0.2s' }}>
        <Navbar visible={navVisible} />
        <HeroSection />
        <ServicesSection />
        <AboutSection />
        <TeamSection />
        <ContactSection />
        <Footer />
      </div>
    </>
  )
}
