import { useState } from 'react'
import { site } from './siteConfig.js'

const whatsappLink = site.whatsappNumber
  ? `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
      'Hi! I would like updates about Banasura Foothills – Coffee Farm Stay.',
    )}`
  : ''
const instagramLink = site.instagram ? `https://www.instagram.com/${site.instagram}/` : ''
const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(site.mapLocation)}&z=14&output=embed`
const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapLocation)}`

function Icon({ name }) {
  const paths = {
    whatsapp: (
      <path d="M20 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.2A8.5 8.5 0 1 1 20 11.5Zm-11-3c.3 2.6 2.4 4.8 5 5.3l1.2-1.2 2 .9-.4 1.6c-3.6.2-7.6-3.4-7.6-7.5l1.6-.5.9 2-1.2 1.2" />
    ),
    instagram: (
      <>
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="0.6" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3.5 6 8.5 7 8.5-7" />
      </>
    ),
    phone: (
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
    ),
    pin: (
      <>
        <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </>
    ),
    facebook: <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8Z" />,
    youtube: (
      <>
        <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
        <path d="m10 9 5 3-5 3V9Z" />
      </>
    ),
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="M6 6l12 12M18 6 6 18" />,
  }
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  )
}

const navItems = [
  ['about', 'The farm'],
  ['design', 'Our home'],
  ['gallery', 'Gallery'],
  ['nearby', 'Nearby'],
  ['contact', 'Contact'],
]

const highlights = [
  {
    title: 'A working coffee estate',
    text: 'One and a half acres of coffee plants, areca palms and green Wayanad hillside, right outside your door.',
  },
  {
    title: 'A natural pond',
    text: 'A quiet pond on the land, for slow mornings, evening walks and sitting by the water.',
  },
  {
    title: 'Paddy fields and mist',
    text: 'Paddy-field greenery below and clouds rolling over Banasura Hill above. Every morning looks different.',
  },
]

const nearby = [
  {
    title: 'Banasura Hill',
    text: 'One of the highest peaks in Wayanad, rising right behind the farm. A favourite with trekkers.',
  },
  {
    title: 'Banasura Sagar Dam',
    text: 'A huge earth dam with a reservoir full of small islands, and boating with hill views.',
  },
  {
    title: 'Meenmutty Falls',
    text: 'A tall, multi-step waterfall in the forest, reached by a short jungle walk.',
  },
]

const gallery = [
  { src: '/images/view-tall.webp', alt: 'Banasura Hill in the clouds behind areca palms and coffee plants on our land', caption: 'Banasura Hill from our land' },
  { src: '/images/coffee-land.webp', alt: 'Coffee plants growing on the farm with a small house among the trees', caption: 'Coffee growing on the farm' },
  { src: '/images/red-path.webp', alt: 'A red earth path running through coffee and palms', caption: 'The red earth path home' },
]

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const year = new Date().getFullYear()

  return (
    <>
      <div className="banner">
        <span className="dot" aria-hidden="true" /> {site.openingText} · Under construction now
      </div>

      <header className="nav">
        <a href="#top" className="brand" onClick={() => setMenuOpen(false)}>
          <img src="/images/logo-512.png" alt="" width="44" height="44" />
          <span>
            <strong>{site.name}</strong>
            <small>{site.tagline}</small>
          </span>
        </a>
        <button className="menu-btn" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
        <nav className={menuOpen ? 'links open' : 'links'} aria-label="Main">
          {navItems.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-inner">
            <p className="eyebrow">{site.place}</p>
            <h1>
              A coffee farm stay at the foot of <em>Banasura Hill</em>
            </h1>
            <p className="lead">
              Wake up to mist on the mountain, walk through rows of coffee, and slow down by the pond. Our home in Wayanad is being built right now.
            </p>
            <div className="actions">
              {whatsappLink && (
                <a className="btn primary" href={whatsappLink} target="_blank" rel="noreferrer">
                  <Icon name="whatsapp" /> Get opening updates
                </a>
              )}
              {instagramLink && (
                <a className={whatsappLink ? 'btn ghost' : 'btn primary'} href={instagramLink} target="_blank" rel="noreferrer">
                  <Icon name="instagram" /> Follow our build
                </a>
              )}
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="container">
            <p className="eyebrow">The farm</p>
            <h2>Coffee, a pond and the mountain, all on one piece of land</h2>
            <p className="intro">
              Banasura Foothills sits in Pulinjal, a quiet green corner of Wayanad close to Banasura Sagar Dam. It is a family-run homestay and coffee farm stay in Wayanad: real farm land, home-style hospitality and the kind of silence you only find in the hills.
            </p>
            <div className="cards">
              {highlights.map((h) => (
                <article className="card" key={h.title}>
                  <h3>{h.title}</h3>
                  <p>{h.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="design" className="section tinted">
          <div className="container split">
            <figure className="design-img">
              <img src="/images/planned-design.webp" alt="Artist's impression of the planned A-frame house with large glass windows, lit up at dusk" loading="lazy" />
              <figcaption>Artist's impression of our planned home</figcaption>
            </figure>
            <div>
              <p className="eyebrow">Our home</p>
              <h2>An A-frame house with big glass views</h2>
              <p>
                We are building a steep-roofed A-frame home with tall glass windows facing the hills, so the view of Banasura comes inside with you. Construction is going on now, and we share every step on Instagram.
              </p>
              {instagramLink && (
                <a className="text-link" href={instagramLink} target="_blank" rel="noreferrer">
                  See the construction updates →
                </a>
              )}
            </div>
          </div>
        </section>

        <section id="gallery" className="section">
          <div className="container">
            <p className="eyebrow">Gallery</p>
            <h2>The land as it looks today</h2>
            <div className="gallery">
              {gallery.map((g) => (
                <figure key={g.src}>
                  <img src={g.src} alt={g.alt} loading="lazy" />
                  <figcaption>{g.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="nearby" className="section tinted">
          <div className="container">
            <p className="eyebrow">Around you</p>
            <h2>Close to the best of north Wayanad</h2>
            <div className="cards">
              {nearby.map((n) => (
                <article className="card" key={n.title}>
                  <h3>{n.title}</h3>
                  <p>{n.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="container split contact">
            <div>
              <p className="eyebrow">Contact</p>
              <h2>Want to be among our first guests?</h2>
              <p>Send us a message and we will tell you as soon as bookings open.</p>
              <ul className="contact-list">
                {whatsappLink && (
                  <li>
                    <a href={whatsappLink} target="_blank" rel="noreferrer"><Icon name="whatsapp" /> WhatsApp us</a>
                  </li>
                )}
                {site.phoneDisplay && (
                  <li>
                    <a href={`tel:${site.phoneDisplay.replace(/[^+\d]/g, '')}`}><Icon name="phone" /> {site.phoneDisplay}</a>
                  </li>
                )}
                {site.email && (
                  <li>
                    <a href={`mailto:${site.email}`}><Icon name="mail" /> {site.email}</a>
                  </li>
                )}
                {instagramLink && (
                  <li>
                    <a href={instagramLink} target="_blank" rel="noreferrer"><Icon name="instagram" /> @{site.instagram}</a>
                  </li>
                )}
                {site.facebookUrl && (
                  <li>
                    <a href={site.facebookUrl} target="_blank" rel="noreferrer"><Icon name="facebook" /> Facebook</a>
                  </li>
                )}
                {site.youtubeUrl && (
                  <li>
                    <a href={site.youtubeUrl} target="_blank" rel="noreferrer"><Icon name="youtube" /> YouTube</a>
                  </li>
                )}
                <li>
                  <a href={mapLink} target="_blank" rel="noreferrer"><Icon name="pin" /> {site.place}</a>
                </li>
              </ul>
            </div>
            <div className="map">
              <iframe title={`Map of ${site.name}`} src={mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <img src="/images/logo-512.png" alt="" width="56" height="56" />
        <p>
          <strong>{site.name} – {site.tagline}</strong>
          <br />
          {site.place}
        </p>
        <p className="small">© {year} {site.name}</p>
      </footer>
    </>
  )
}
