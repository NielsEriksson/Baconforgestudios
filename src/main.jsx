
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  NavLink,
  useParams,
  useLocation
} from 'react-router-dom';

import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Mail,
  Gamepad2,
  Hammer,
  Monitor,
  Code2,
  Lightbulb
} from 'lucide-react';

import './styles.css';

// --------------------------------------------------
// CONFIGURATION
// --------------------------------------------------

const studioEmail = 'baconforgestudios@gmail.com';

// Automatically uses the GitHub Pages project folder.
const asset = (path) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

const studioLogo = asset('images/baconforge-logo.webp');

// --------------------------------------------------
// GAME DATA
// --------------------------------------------------

const games = [
  {
    slug: 'last-orbit',
    title: 'Last Orbit',
    eyebrow: 'MOBILE GAME',
    genre: 'Mobile Space Shooter',
    year: 'Baconforge Studios',

    description:
      'Enter the ultimate space battle. Take control of your spaceship, battle endless waves of enemy ships, dodge incoming attacks, and fight to survive.',

    longDescription:
      'Last Orbit: Space Shooter is a fast-paced arcade space shooter where the galaxy needs a defender. Jump into exciting space battles, face endless waves of invading enemy ships, collect bonuses and power-ups, upgrade your weapons, and see how long you can survive. With simple, easy-to-learn controls and challenging survival gameplay, every run is another chance to beat your high score.',

    accent: 'ember',

    features: [
      'Fast-paced space shooter gameplay',
      'Endless waves of enemy spaceships',
      'Powerful weapon upgrades and bonuses',
      'Simple and easy-to-learn controls',
      'Challenging survival and high-score gameplay'
    ],

    platforms: ['Android'],
    status: 'Coming soon',

    artLabel: 'LAST ORBIT — KEY ART',

    cardImage: 'images/last-orbit-splash.webp',
    logo: 'images/last-orbit-logo.webp',

    gallery: [
      {
        src: 'images/last-orbit-splash.webp',
        alt: 'Last Orbit space shooter artwork',
        label: 'DEFEND THE GALAXY'
      }
    ],

    storeUrl:
      'https://play.google.com/store/apps/details?id=com.baconforgestudios.lastorbit'
  },

  {
    slug: 'bacon-queens',
    title: 'Bacon Queens',
    eyebrow: 'MOBILE GAME',
    genre: 'Mobile Logic Puzzle Game',
    year: 'Baconforge Studios',

    description:
      'A delicious twist on brain puzzles. Challenge your mind with clever Queens puzzles and a playful bacon-themed world.',

    longDescription:
      'Bacon Queens: Royal Puzzles is a fun and addictive logic puzzle game that brings a delicious bacon-themed twist to Queens puzzles. Analyze the board, plan your moves, and find the perfect solution to clever grid-based challenges. Easy to understand but challenging to master, Bacon Queens offers an entertaining way to exercise your concentration, logical thinking, and problem-solving skills.',

    accent: 'steel',

    features: [
      'Fun bacon-themed Queens puzzle gameplay',
      'Challenging logic and brain puzzles',
      'Grid-based strategic problem-solving',
      'Simple and intuitive gameplay',
      'A quirky twist on classic Queens puzzles'
    ],

    platforms: ['Android'],
    status: 'Coming soon',

    artLabel: 'BACON QUEENS — KEY ART',

    cardImage: 'images/bacon-queens-cover.webp',
    logo: 'images/bacon-queens-icon.webp',

    gallery: [
      {
        src: 'images/bacon-queens-title-screen.webp',
        alt: 'Bacon Queens title screen',
        label: 'WELCOME TO BACON QUEENS'
      },
      {
        src: 'images/bacon-queens-gameplay-feature.webp',
        alt: 'Bacon Queens puzzle gameplay',
        label: 'PUZZLE GAMEPLAY'
      },
      {
        src: 'images/bacon-queens-levels.webp',
        alt: 'Bacon Queens level selection',
        label: 'CHOOSE YOUR CHALLENGE'
      },
      {
        src: 'images/bacon-queens-level-complete.webp',
        alt: 'Bacon Queens completed puzzle',
        label: 'PUZZLE COMPLETE'
      }
    ],

    storeUrl:
      'https://play.google.com/store/apps/details?id=com.baconforgestudio.baconqueens'
  }
];

// --------------------------------------------------
// SCROLL TO TOP / ANCHOR HANDLING
// --------------------------------------------------

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  React.useEffect(() => {
    if (hash) {
      const elementId = hash.replace('#', '');

      requestAnimationFrame(() => {
        document.getElementById(elementId)?.scrollIntoView({
          behavior: 'auto'
        });
      });
    } else {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'auto'
      });
    }
  }, [pathname, hash]);

  return null;
}

// --------------------------------------------------
// HEADER
// --------------------------------------------------

function Header() {
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="nav-wrap">

        <Link to="/" className="brand" onClick={close}>
          <img src={studioLogo} alt="Baconforge Studios" />
          <span className="brand-wordmark">
            BACONFORGE<span>STUDIOS</span>
          </span>
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          {open ? <X /> : <Menu />}
        </button>

        <nav className={open ? 'main-nav open' : 'main-nav'}>

          <NavLink to="/" end onClick={close}>
            Home
          </NavLink>

          <Link to="/#games" onClick={close}>
            Games
          </Link>

          <Link to="/#studio" onClick={close}>
            Studio
          </Link>

          <NavLink to="/consulting" onClick={close}>
            Consulting
          </NavLink>

          <Link
            className="nav-contact"
            to="/consulting#contact"
            onClick={close}
          >
            Let's talk <ArrowUpRight size={15} />
          </Link>

        </nav>
      </div>
    </header>
  );
}

// --------------------------------------------------
// FOOTER
// --------------------------------------------------

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-top">
        <div>
          <div className="footer-brand">
            BACONFORGE<span> STUDIOS</span>
          </div>

          <p>Independent games. Forged with care.</p>
        </div>

        <div className="footer-links">
          <Link to="/#games">Games</Link>
          <Link to="/consulting">Consulting</Link>
          <a href={`mailto:${studioEmail}`}>Email</a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} Baconforge Studios
        </span>

        <span>GAMES WELL DONE.</span>
      </div>

    </footer>
  );
}

// --------------------------------------------------
// REUSABLE SECTION LABEL
// --------------------------------------------------

function SectionLabel({ children }) {
  return (
    <div className="section-label">
      <span></span>
      {children}
    </div>
  );
}

// --------------------------------------------------
// GAME CARD
// --------------------------------------------------

function GameCard({ game, index }) {
  return (
    <Link
      to={`/games/${game.slug}`}
      className={`game-card art-${game.accent}`}
    >

      <div className="game-art">

        {game.cardImage ? (
          <img
            className="game-card-image"
            src={asset(game.cardImage)}
            alt={`${game.title} artwork`}
          />
        ) : (
          <div className="game-art-placeholder">
            <span>{game.title}</span>
          </div>
        )}

        <span className="art-index">
          0{index + 1} / PROJECT
        </span>

        <span className="art-caption">
          {game.artLabel}
        </span>

        <span className="art-open">
          <ArrowUpRight size={22} />
        </span>

      </div>

      <div className="game-card-meta">

        <div>
          <span className="eyebrow">{game.eyebrow}</span>
          <h3>{game.title}</h3>
          <p>{game.genre}</p>
        </div>

        <ArrowUpRight className="card-arrow" />

      </div>

    </Link>
  );
}

// --------------------------------------------------
// HOMEPAGE
// --------------------------------------------------

function Home() {
  return (
    <>
      <main>

        <section className="hero">

          <div className="hero-grid"></div>

          <div className="hero-copy">

            <SectionLabel>
              INDEPENDENT GAME DEVELOPMENT
            </SectionLabel>

            <h1>
              BUILT TO PLAY.
              <br />
              <em>FORGED</em> TO LAST.
            </h1>

            <p className="hero-sub">
              We make games with a little more fire, a lot of craft,
              and a belief that great experiences are worth forging.
            </p>

            <div className="hero-actions">

              <a className="button button-primary" href="#games">
                Explore our games <ArrowDownRight size={18} />
              </a>

              <Link className="text-link" to="/consulting">
                Work with the studio <ArrowUpRight size={16} />
              </Link>

            </div>
          </div>

          <div className="hero-mark">
            <img src={studioLogo} alt="Baconforge Studios logo" />
          </div>

          <div className="hero-bottom">
            <span>GAMES WELL DONE.</span>
            <span>EST. — INDEPENDENT BY DESIGN</span>
            <span>SCROLL TO EXPLORE ↓</span>
          </div>

        </section>

        <section
          className="games-section section-pad"
          id="games"
        >

          <div className="section-heading">

            <div>
              <SectionLabel>THE PORTFOLIO</SectionLabel>

              <h2>
                MADE IN THE
                <br />
                <em>FORGE.</em>
              </h2>
            </div>

            <p>
              Every project starts with a spark. Explore the worlds,
              ideas, and experiments taking shape at Baconforge Studios.
            </p>

          </div>

          <div className="games-grid">
            {games.map((game, i) => (
              <GameCard
                key={game.slug}
                game={game}
                index={i}
              />
            ))}
          </div>

          <div className="section-footnote">
            <span>01 — 02</span>
            <span>MORE PROJECTS IN THE WORKS</span>
          </div>

        </section>

        <section className="manifesto" id="studio">

          <div className="manifesto-text">

            <SectionLabel>
              THE BACONFORGE APPROACH
            </SectionLabel>

            <h2>
              GOOD GAMES
              <br />
              AREN'T <em>ASSEMBLED.</em>
              <br />
              THEY'RE FORGED.
            </h2>

          </div>

          <div className="manifesto-detail">

            <div className="manifesto-icon">
              <Hammer size={30} />
            </div>

            <p>
              We believe the best games come from clear ideas,
              thoughtful craft, and the courage to make something
              with its own identity.
            </p>

            <p className="muted">
              Baconforge Studios is an independent game development
              studio focused on building memorable interactive experiences.
            </p>

            <Link className="text-link" to="/consulting">
              Get to know the studio <ArrowUpRight size={16} />
            </Link>

          </div>

        </section>

        <section className="consult-cta">

          <div className="cta-lines"></div>

          <SectionLabel>
            FOR TEAMS & PARTNERS
          </SectionLabel>

          <h2>
            HAVE A GOOD
            <br />
            <em>THING COOKING?</em>
          </h2>

          <p>
            Looking for a development partner, an outside perspective,
            or help bringing an idea to life? Let's talk.
          </p>

          <Link className="button button-light" to="/consulting">
            Explore consulting <ArrowUpRight size={18} />
          </Link>

        </section>

      </main>

      <Footer />
    </>
  );
}

// --------------------------------------------------
// GAME DETAIL PAGE
// --------------------------------------------------

function GameDetail() {
  const { slug } = useParams();

  const game = games.find((g) => g.slug === slug);

  if (!game) {
    return (
      <main className="not-found">

        <SectionLabel>
          404 — NOT IN THE FORGE
        </SectionLabel>

        <h1>PROJECT NOT FOUND.</h1>

        <Link className="button button-primary" to="/">
          Back to the games <ArrowRight size={17} />
        </Link>

      </main>
    );
  }

  return (
    <>
      <main className="detail-page">

        <div className={`detail-hero art-${game.accent}`}>

          <div className="detail-hero-visual">

            {game.cardImage && (
              <img
                src={asset(game.cardImage)}
                alt={`${game.title} key artwork`}
              />
            )}

          </div>

          <div className="detail-hero-inner">

            <Link to="/#games" className="back-link">
              ← ALL PROJECTS
            </Link>

            {game.logo && (
              <img
                className="detail-game-logo"
                src={asset(game.logo)}
                alt={`${game.title} logo`}
              />
            )}

            <span className="eyebrow">{game.eyebrow}</span>

            <h1>{game.title}</h1>

            <p>
              {game.genre} <span>·</span> {game.year}
            </p>

          </div>

          <div className="detail-art-label">
            {game.artLabel}
          </div>

        </div>

        <section className="detail-content section-pad">

          <div className="detail-intro">

            <SectionLabel>THE PROJECT</SectionLabel>

            <h2>{game.description}</h2>

          </div>

          <div className="detail-body">

            <p>{game.longDescription}</p>

            <div className="detail-facts">

              <div>
                <span>STATUS</span>
                <strong>{game.status}</strong>
              </div>

              <div>
                <span>PLATFORMS</span>
                <strong>{game.platforms.join(', ')}</strong>
              </div>

              <div>
                <span>GENRE</span>
                <strong>{game.genre}</strong>
              </div>

            </div>

            <div className="store-links">
              <a
                className="button button-primary"
                href={game.storeUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                View on Google Play <ArrowUpRight size={17} />
              </a>
            </div>

          </div>

        </section>

        {game.gallery && game.gallery.length > 0 && (
          <section className="game-gallery section-pad">

            <SectionLabel>IN THE GAME</SectionLabel>

            <div className="gallery-heading">

              <h2>
                TAKE A
                <br />
                <em>CLOSER LOOK.</em>
              </h2>

              <p>Artwork and screens from the project.</p>

            </div>

            <div className={`gallery-grid gallery-${game.slug}`}>

              {game.gallery.map((item, i) => (
                <figure className="gallery-item" key={item.src}>

                  <img
                    src={asset(item.src)}
                    alt={item.alt}
                  />

                  <figcaption>
                    <span>0{i + 1}</span>
                    {item.label}
                  </figcaption>

                </figure>
              ))}

            </div>

          </section>
        )}

        <section className="feature-section">

          <SectionLabel>BUILT AROUND</SectionLabel>

          <h2>
            THE DETAILS
            <br />
            <em>MATTER.</em>
          </h2>

          <div className="feature-grid">

            {game.features.map((feature, i) => (
              <div className="feature" key={feature}>
                <span>0{i + 1}</span>
                <p>{feature}</p>
              </div>
            ))}

          </div>

        </section>

        <section className="detail-contact">

          <h2>
            WANT TO KNOW
            <br />
            <em>MORE?</em>
          </h2>

          <p>
            For press, publishing, or collaboration inquiries,
            get in touch.
          </p>

          <a
            className="button button-primary"
            href={`mailto:${studioEmail}?subject=${encodeURIComponent(
              `Inquiry about ${game.title}`
            )}`}
          >
            Contact the studio <ArrowUpRight size={17} />
          </a>

        </section>

      </main>

      <Footer />
    </>
  );
}

// --------------------------------------------------
// CONSULTING SERVICES
// --------------------------------------------------

const services = [
  {
    icon: <Lightbulb />,
    title: 'Development consulting',
    text: 'An experienced outside perspective on your game concept, design direction, or production challenges.'
  },
  {
    icon: <Code2 />,
    title: 'Technical problem-solving',
    text: 'Practical support with implementation questions, systems, workflows, and technical decisions.'
  },
  {
    icon: <Gamepad2 />,
    title: 'Prototyping & gameplay',
    text: 'Turn an early idea into something playable. Explore mechanics, test assumptions, and find the fun.'
  },
  {
    icon: <Monitor />,
    title: 'Production support',
    text: 'Focused collaboration to help teams move projects forward and make informed development decisions.'
  }
];

// --------------------------------------------------
// CONSULTING PAGE
// --------------------------------------------------

function Consulting() {
  const [sent, setSent] = useState(false);

  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    subject: 'Development consulting',
    message: ''
  });

  const update = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  function submit(e) {
    e.preventDefault();

    const body = [
      `Name: ${form.name}`,
      `Company: ${form.company}`,
      `Email: ${form.email}`,
      `Inquiry: ${form.subject}`,
      '',
      form.message
    ].join('\n');

    window.location.href =
      `mailto:${studioEmail}` +
      `?subject=${encodeURIComponent(
        `Studio inquiry: ${form.subject}`
      )}` +
      `&body=${encodeURIComponent(body)}`;

    setSent(true);
  }

  return (
    <>
      <main className="consult-page">

        <section className="consult-hero">

          <div className="consult-hero-copy">

            <SectionLabel>
              COLLABORATION & CONSULTING
            </SectionLabel>

            <h1>
              LET'S MAKE
              <br />
              GOOD THINGS
              <br />
              <em>HAPPEN.</em>
            </h1>

            <p>
              Good projects are built by good people. Bring us a
              challenge, an idea, or a project that needs a fresh perspective.
            </p>

            <a href="#contact" className="button button-primary">
              Start a conversation <ArrowDownRight size={18} />
            </a>

          </div>

          <div className="consult-stamp">
            <img
              src={studioLogo}
              alt="Baconforge Studios emblem"
            />
          </div>

        </section>

        <section className="services-section section-pad">

          <SectionLabel>HOW WE CAN HELP</SectionLabel>

          <div className="services-heading">

            <h2>
              EXPERTISE WITH
              <br />
              <em>EDGE.</em>
            </h2>

            <p>
              Flexible collaboration for studios, publishers,
              and teams who care about making excellent games.
            </p>

          </div>

          <div className="services-grid">

            {services.map((service, i) => (
              <article className="service-card" key={service.title}>

                <span className="service-number">
                  0{i + 1}
                </span>

                <div className="service-icon">
                  {service.icon}
                </div>

                <h3>{service.title}</h3>

                <p>{service.text}</p>

              </article>
            ))}

          </div>

        </section>

        <section
          className="contact-section section-pad"
          id="contact"
        >

          <div className="contact-copy">

            <SectionLabel>GET IN TOUCH</SectionLabel>

            <h2>
              WHAT ARE YOU
              <br />
              <em>BUILDING?</em>
            </h2>

            <p>
              Tell us a little about your project and what kind
              of support you're looking for. We'll take it from there.
            </p>

            <div className="contact-email">
              <Mail size={18} />

              <a href={`mailto:${studioEmail}`}>
                {studioEmail}
              </a>
            </div>

            <span className="response-note">
              Business inquiries go directly to the Baconforge Studios inbox.
            </span>

          </div>

          <form className="contact-form" onSubmit={submit}>

            <label>
              Your name

              <input
                name="name"
                value={form.name}
                onChange={update}
                placeholder="Name"
                required
              />
            </label>

            <label>
              Company <span className="optional">(optional)</span>

              <input
                name="company"
                value={form.company}
                onChange={update}
                placeholder="Company or studio"
              />
            </label>

            <label>
              Email address

              <input
                name="email"
                type="email"
                value={form.email}
                onChange={update}
                placeholder="you@company.com"
                required
              />
            </label>

            <label>
              What can we help with?

              <select
                name="subject"
                value={form.subject}
                onChange={update}
              >
                <option>Development consulting</option>
                <option>Technical problem-solving</option>
                <option>Prototyping & gameplay</option>
                <option>Production support</option>
                <option>Other collaboration</option>
              </select>
            </label>

            <label>
              Tell us about your project

              <textarea
                name="message"
                value={form.message}
                onChange={update}
                placeholder="A little context goes a long way..."
                rows="5"
                required
              />
            </label>

            <button
              className="button button-primary submit-button"
              type="submit"
            >
              Prepare inquiry <ArrowUpRight size={17} />
            </button>

            <p className="form-note">
              {sent
                ? 'Your email app should open with the inquiry pre-filled.'
                : 'This form opens your email app with the message prepared. A backend can be connected later for direct submissions.'}
            </p>

          </form>

        </section>

      </main>

      <Footer />
    </>
  );
}

// --------------------------------------------------
// MAIN APP
// --------------------------------------------------

function App() {
  // BASE_URL comes from vite.config.js.
  // Removing the final slash gives React Router its base path.
  const routerBase = import.meta.env.BASE_URL.replace(/\/$/, '');

  return (
    <BrowserRouter basename={routerBase}>

      <ScrollToTop />

      <Header />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/games/:slug"
          element={<GameDetail />}
        />

        <Route
          path="/consulting"
          element={<Consulting />}
        />

        <Route path="*" element={<Home />} />

      </Routes>

    </BrowserRouter>
  );
}

// --------------------------------------------------
// RENDER
// --------------------------------------------------

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
