import { useEffect, useState } from 'react'
import {
  ArrowUpRight, ArrowRight, Menu, X, ChevronDown, Search, UserRound,
  Globe2, Microscope, CalendarDays, MapPin, Facebook, Instagram,
  Youtube, Linkedin, Play, GraduationCap, BookOpen, Landmark
} from 'lucide-react'

const faculties = [
  ['AG', 'Faculty of Agriculture', 'Mapalana'],
  ['AHS', 'Faculty of Allied Health Sciences', 'Karapitiya'],
  ['ENG', 'Faculty of Engineering', 'Hapugala'],
  ['FMS', 'Faculty of Fisheries & Marine Sciences', 'Wellamadama'],
  ['GS', 'Faculty of Graduate Studies', 'Matara'],
  ['HSS', 'Faculty of Humanities & Social Sciences', 'Wellamadama'],
  ['MF', 'Faculty of Management & Finance', 'Wellamadama'],
  ['MED', 'Faculty of Medicine', 'Karapitiya'],
  ['SCI', 'Faculty of Science', 'Wellamadama'],
  ['TECH', 'Faculty of Technology', 'Kamburupitiya']
]

const stories = [
  {
    tag: 'UNIVERSITY NEWS', date: 'CAMPUS HIGHLIGHTS',
    title: 'A community built on knowledge and possibility',
    desc: 'Discover university milestones, academic initiatives and the people shaping our community.',
    image: '/images/campus-event.jpg'
  },
  {
    tag: 'CAMPUS LIFE', date: 'STUDENT EXPERIENCE',
    title: 'A vibrant university life beyond the lecture hall',
    desc: 'From performances to student-led activities, campus life is where lifelong memories begin.',
    image: '/images/campus-event.jpg'
  },
  {
    tag: 'OUR UNIVERSITY', date: 'WELLAMADAMA',
    title: 'A beautiful campus beside the southern coast',
    desc: 'Explore the places, people and learning environments that make Ruhuna distinctive.',
    image: '/images/1.jpeg'
  }
]

const services = [
  ['Student portal', 'Academic information and student resources'],
  ['Library', 'Explore learning resources and collections'],
  ['Research', 'Research centres, publications and collaboration'],
  ['Staff resources', 'Digital services and university information']
]

function useReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) {
      elements.forEach(el => el.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' })
    elements.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [query, setQuery] = useState('')
  useReveal()

  const filteredFaculties = faculties.filter(([code, name]) =>
    `${code} ${name}`.toLowerCase().includes(query.toLowerCase())
  )
  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <div className="browser-strip">
        <div className="browser-dots"><i/><i/><i/></div>
        <span>www.ruh.ac.lk</span>
        <span className="browser-caption">UNIVERSITY OF RUHUNA · OFFICIAL WEBSITE REDESIGN CONCEPT</span>
      </div>

      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="University of Ruhuna home">
          <img src="/images/ruhuna-logo.jpeg" alt="University of Ruhuna crest" />
          <span className="brand-name">Ruhuna<span>UNIVERSITY OF RUHUNA</span></span>
        </a>

        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X/> : <Menu/>}
        </button>

        <nav className={menuOpen ? 'main-nav open' : 'main-nav'}>
          <a href="#about" onClick={closeMenu}>ABOUT</a>
          <a href="#faculties" onClick={closeMenu}>FACULTIES <ChevronDown size={11}/></a>
          <a href="#research" onClick={closeMenu}>RESEARCH</a>
          <a href="#campus" onClick={closeMenu}>CAMPUS LIFE</a>
          <a href="#stories" onClick={closeMenu}>NEWS</a>
          <a href="#contact" onClick={closeMenu}>CONTACT</a>
        </nav>

        <div className="header-tools">
          <a href="#services" aria-label="Student services"><UserRound size={16}/></a>
          <a href="#contact" aria-label="Language"><Globe2 size={16}/></a>
          <a href="#faculties" className="explore-link">EXPLORE <ArrowUpRight size={13}/></a>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-image"/>
          <div className="hero-overlay"/>
          <div className="hero-watermark"><img src="/images/ruhuna-logo.jpeg" alt="" /></div>
          <div className="hero-content">
            <div className="hero-kicker"><span/> SOUTHERN SRI LANKA · EST. 1978 <span/></div>
            <div className="hero-crest reveal"><img src="/images/ruhuna-logo.jpeg" alt="University of Ruhuna crest"/></div>
            <h1 className="hero-title">University of<br/><em>Ruhuna</em></h1>
            <p className="hero-motto">Wisdom to mankind is a treasure.</p>
            <p className="hero-description">A place where knowledge grows, ideas take shape<br className="desktop-break"/> and tomorrow's leaders find their purpose.</p>
            <div className="hero-actions">
              <a className="button button-gold" href="#faculties">EXPLORE FACULTIES <ArrowRight size={15}/></a>
              <a className="button button-glass" href="#about"><Play size={12} fill="currentColor"/> DISCOVER RUHUNA</a>
            </div>
          </div>
          <div className="hero-bottom">
            <span>WELLAMADAMA · MATARA · SRI LANKA</span>
            <div className="hero-progress"><i/></div>
            <span>01 — 03</span>
          </div>
          <a className="scroll-cue" href="#about">SCROLL TO EXPLORE <span/></a>
          <div className="hero-corner">UOR <b>✦</b> 1978</div>
        </section>

        <section className="intro section" id="about">
          <div className="container intro-grid">
            <div className="intro-visual reveal">
              <div className="section-label"><span/> A LEGACY OF LEARNING</div>
              <div className="intro-photo">
                <img src="/images/ruhuna-campus1.jpg" alt="Aerial view of the University of Ruhuna campus"/>
                <div className="photo-tag">WELLAMADAMA · MATARA</div>
              </div>
              <div className="outline-number">1978</div>
            </div>
            <div className="intro-copy reveal">
              <div className="section-label"><span/> WELCOME TO RUHUNA</div>
              <h2>Knowledge with<br/><em>a purpose.</em></h2>
              <p className="intro-lead">Rooted in the Southern Province of Sri Lanka, the University of Ruhuna is a place for discovery, ambition and new perspectives.</p>
              <p>Across our faculties and campuses, we bring together passionate students, dedicated academics and a spirit of innovation. Our mission is to create knowledge and empower people to make a difference.</p>
              <a href="https://www.ruh.ac.lk/index.php/en/" className="inline-link">OUR UNIVERSITY <ArrowUpRight size={15}/></a>
              <div className="intro-stats">
                <div><strong>10</strong><span>FACULTIES</span></div>
                <div><strong>1978</strong><span>ESTABLISHED</span></div>
                <div><strong>01</strong><span>SHARED PURPOSE</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="faculty-section section" id="faculties">
          <div className="container">
            <div className="section-top reveal">
              <div><div className="section-label"><span/> FIND YOUR DIRECTION</div><h2>Discover your <em>possibilities.</em></h2></div>
              <p>Ten faculties, diverse disciplines and a world of opportunity waiting to be explored.</p>
            </div>
            <div className="faculty-tools">
              <span>OUR FACULTIES <b>— 10</b></span>
              <label><Search size={14}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search faculties"/></label>
            </div>
            <div className="faculty-grid">
              {filteredFaculties.map(([code, name, location], index) => (
                <a href="https://www.ruh.ac.lk/index.php/en/" className="faculty-card reveal" key={code} style={{'--delay': `${(index % 3) * 90}ms`}}>
                  <div className="faculty-card-top"><span>{String(index + 1).padStart(2, '0')}</span><ArrowUpRight size={17}/></div>
                  <div className="faculty-code">{code}</div>
                  <h3>{name}</h3>
                  <div className="faculty-location"><MapPin size={12}/>{location}<span>EXPLORE <ArrowRight size={12}/></span></div>
                </a>
              ))}
            </div>
            {filteredFaculties.length === 0 && <p className="no-results">No faculties found. Try another search.</p>}
            <div className="center"><a href="https://www.ruh.ac.lk/index.php/en/" className="button button-red">VIEW ALL ACADEMIC PROGRAMMES <ArrowUpRight size={15}/></a></div>
          </div>
        </section>

        <section className="research" id="research">
          <div className="research-image"/>
          <div className="research-shade"/>
          <div className="container research-inner reveal">
            <div className="section-label light"><span/> CURIOSITY INTO CONTRIBUTION</div>
            <h2>Ideas that shape<br/><em>our tomorrow.</em></h2>
            <p>From local challenges to global questions, our research community is driven to explore, collaborate and make a meaningful impact.</p>
            <a href="https://www.ruh.ac.lk/index.php/en/" className="button button-gold">DISCOVER OUR RESEARCH <ArrowUpRight size={15}/></a>
            <div className="research-seal"><Microscope size={26}/><span>RESEARCH<br/>& INNOVATION</span></div>
          </div>
        </section>

        <section className="tagore-section section">
          <div className="container tagore-grid">
            <div className="tagore-portrait reveal">
              <div className="portrait-frame"><img src="https://upload.wikimedia.org/wikipedia/commons/d/d1/Rabindranath_Tagore.jpg" alt="Portrait of Rabindranath Tagore"/></div>
              <span className="portrait-caption">RABINDRANATH TAGORE · 1861–1941</span>
            </div>
            <div className="tagore-copy reveal">
              <div className="section-label"><span/> A THOUGHT THAT INSPIRES</div>
              <div className="quote-mark">“</div>
              <blockquote>Where the mind is without fear and the head is held high...</blockquote>
              <p className="tagore-note">Rabindranath Tagore</p>
              <p className="tagore-context">A tribute to the enduring power of education, imagination and the freedom to think. The University experience is not only about what we learn, but also about the possibilities we dare to imagine.</p>
              <a href="#about" className="inline-link">EXPLORE THE SPIRIT OF LEARNING <ArrowUpRight size={15}/></a>
            </div>
          </div>
        </section>

        <section className="stories section" id="stories">
          <div className="container">
            <div className="section-top reveal">
              <div><div className="section-label"><span/> THE LATEST FROM RUHUNA</div><h2>News & <em>perspectives.</em></h2></div>
              <a href="https://www.ruh.ac.lk/index.php/en/" className="inline-link">ALL STORIES <ArrowUpRight size={15}/></a>
            </div>
            <div className="story-grid">
              {stories.map((story) => <article className="story-card reveal" key={story.title}>
                <a href="https://www.ruh.ac.lk/index.php/en/" className="story-image"><img src={story.image} alt="University story"/><span><ArrowUpRight size={19}/></span></a>
                <div className="story-meta"><b>{story.tag}</b><span><CalendarDays size={12}/>{story.date}</span></div>
                <h3>{story.title}</h3><p>{story.desc}</p>
                <a href="https://www.ruh.ac.lk/index.php/en/" className="story-read">READ MORE <ArrowRight size={13}/></a>
              </article>)}
            </div>
          </div>
        </section>

        <section className="campus" id="campus">
          <div className="campus-image"/>
          <div className="campus-shade"/>
          <div className="container campus-inner reveal">
            <div className="section-label light"><span/> LIFE BEYOND THE CLASSROOM</div>
            <h2>Make memories.<br/><em>Make a difference.</em></h2>
            <p>Find your community, explore new interests and make your university years unforgettable.</p>
            <a href="https://www.ruh.ac.lk/index.php/en/" className="button button-gold">EXPERIENCE CAMPUS LIFE <ArrowUpRight size={15}/></a>
          </div>
        </section>

        <section className="services section" id="services">
          <div className="container">
            <div className="section-top reveal">
              <div><div className="section-label"><span/> YOUR UNIVERSITY, CONNECTED</div><h2>Everything you need,<br/><em>closer to you.</em></h2></div>
              <p>Quick links to useful university information, resources and digital services.</p>
            </div>
            <div className="service-grid">
              {services.map(([title, desc], i) => <a className="service-card reveal" href="https://www.ruh.ac.lk/index.php/en/" key={title} style={{'--delay': `${i * 80}ms`}}>
                <span className="service-index">0{i + 1}</span><h3>{title}</h3><p>{desc}</p><ArrowUpRight size={18}/>
              </a>)}
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="container contact-inner reveal">
            <div><div className="section-label light"><span/> COME FIND YOUR PLACE</div><h2>Your next chapter<br/><em>starts here.</em></h2></div>
            <div className="contact-copy"><p>Explore what the University of Ruhuna has to offer. We look forward to welcoming students, researchers, partners and visitors.</p><a href="https://www.ruh.ac.lk/index.php/en/" className="button button-gold">GET IN TOUCH <ArrowUpRight size={15}/></a></div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-main">
            <a className="brand footer-brand" href="#home"><img src="/images/ruhuna-logo.jpeg" alt="University of Ruhuna crest"/><span className="brand-name">Ruhuna<span>UNIVERSITY OF RUHUNA</span></span></a>
            <p>Wisdom to mankind<br/>is a treasure.</p>
            <div className="socials"><a href="https://www.facebook.com/UniversityofRuhuna/" aria-label="Facebook"><Facebook/></a><a href="#" aria-label="Instagram"><Instagram/></a><a href="#" aria-label="YouTube"><Youtube/></a><a href="#" aria-label="LinkedIn"><Linkedin/></a></div>
          </div>
          <div className="footer-bottom"><span>© 2026 University of Ruhuna · Independent redesign concept</span><span>Matara, Sri Lanka</span></div>
        </div>
      </footer>
    </>
  )
}

export default App
