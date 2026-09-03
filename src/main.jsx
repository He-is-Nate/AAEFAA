import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './react.css';

const pages = {
  '/': { key: 'home', title: "AAHEFA | Financing Africa's future", css: '/Home/css/main.css' },
  '/home': { key: 'home', title: "AAHEFA | Financing Africa's future", css: '/Home/css/main.css' },
  '/about-us': { key: 'about', title: 'About Us | AAHEFA', css: '/About Us/css/main.css' },
  '/programs': { key: 'programs', title: 'Programs | AAHEFA', css: '/Programs/css/main.css' },
  '/membership': { key: 'membership', title: 'Membership | AAHEFA', css: '/Membership/css/main.css' },
  '/news': { key: 'news', title: 'News | AAHEFA', css: '/News/css/main.css' },
  '/gallery': { key: 'gallery', title: 'Gallery | AAHEFA', css: '/Gallery/css/main.css' },
  '/resources': { key: 'resources', title: 'Resources | AAHEFA', css: '/Resources/css/main.css' },
  '/contact': { key: 'contact', title: 'Contact Us | AAHEFA', css: '/Contacts/css/main.css' },
};

const navItems = [
  ['About us', '/about-us'], ['Programs', '/programs'], ['Membership', '/membership'],
  ['News', '/news'], ['Gallery', '/gallery'], ['Resources', '/resources'], ['Contact', '/contact'],
];

const asset = (page, file) => `/${page}/images/${file}`;

function useReveal(pageKey) {
  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.05, rootMargin: '0px 0px 12% 0px' });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [pageKey]);
}

function useSiteEffects(page) {
  useEffect(() => {
    document.title = page.title;
    document.body.className = 'page-ready';
    const stylesheet = document.createElement('link');
    stylesheet.rel = 'stylesheet';
    stylesheet.href = page.css;
    stylesheet.dataset.reactPageStyles = 'true';
    document.querySelectorAll('link[data-react-page-styles]').forEach((link) => link.remove());
    document.head.appendChild(stylesheet);
    const header = document.querySelector('.site-header, .header');
    const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [page]);
}

function Header({ active }) {
  const navigate = (event, path) => { event.preventDefault(); window.history.pushState({}, '', path); window.dispatchEvent(new PopStateEvent('popstate')); };
  return <header className={active === 'home' ? 'site-header' : 'header'}>
    <a className={active === 'home' ? 'brand' : ''} href="/" onClick={(event) => navigate(event, '/')}><img src={asset(active === 'home' ? 'Home' : active === 'about' ? 'About Us' : active === 'programs' ? 'Programs' : active === 'membership' ? 'Membership' : active === 'news' ? 'News' : active === 'gallery' ? 'Gallery' : active === 'resources' ? 'Resources' : 'Contacts', 'v11203_654.png')} alt="AAHEFA" /></a>
    <nav aria-label="Main navigation" className={active === 'home' ? '' : 'nav'}>{navItems.map(([label, path]) => <a key={path} className={(active === 'about' && path === '/about-us') || active === path.slice(1) ? 'active' : ''} href={path} onClick={(event) => navigate(event, path)}>{label}</a>)}</nav>
  </header>;
}

function Footer({ page }) {
  const path = page === 'home' ? 'Home' : page === 'about' ? 'About Us' : page === 'programs' ? 'Programs' : page === 'membership' ? 'Membership' : page === 'news' ? 'News' : page === 'gallery' ? 'Gallery' : page === 'resources' ? 'Resources' : 'Contacts';
  return <footer className={page === 'home' ? 'site-footer' : 'footer'}><div className={page === 'home' ? 'footer-card' : 'footer-inner'}>
    <img src={asset(path, 'v11203_654.png')} alt="AAHEFA" /><div><h3 className={page === 'home' ? '' : undefined}>Address</h3><p>7th Floor, Derm Complex, Plot No. 11, Block 45A, Bagamoyo Road, Kijitonyama, Dar es salaam.</p><h3 className={page === 'home' ? '' : undefined}>Contact</h3><a href="tel:+255714809975">+255 714 809 975</a><br /><a href="mailto:info@aahefa.org">info@aahefa.org</a></div>
    <div className="footer-links">{[['Home', '/'], ...navItems].map(([label, href]) => <a key={href} href={href}>{label}</a>)}</div>
  </div><div className="footer-bottom"><span>© 2026 AAHEFA. All rights reserved</span><span><a href="#">Privacy policy</a><a href="#">Terms of service</a><a href="#">Cookies settings</a></span></div></footer>;
}

function Slideshow({ images, label, className = 'welcome-slideshow' }) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => { if (paused) return undefined; const timer = setInterval(() => setCurrent((value) => (value + 1) % images.length), 4500); return () => clearInterval(timer); }, [paused, images.length]);
  return <div className={className} aria-label={label} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}><div className="slides">{images.map((image, index) => <img key={image.src} className={`welcome-image ${index === current ? 'is-active' : ''}`} src={image.src} alt={image.alt} />)}</div><div className="slideshow-controls">{images.map((image, index) => <button key={image.src} type="button" className={index === current ? 'is-active' : ''} aria-label={`Show ${label} image ${index + 1}`} onClick={() => setCurrent(index)} />)}</div></div>;
}

function Home() { const images = [asset('Home', 'v11202_67263.png'), asset('Home', 'v11202_70531.png'), asset('Home', 'v11202_71609.png')].map((src, index) => ({ src, alt: ['AAHEFA member agencies gathered at a conference', 'AAHEFA team member at an AAHEFA event', 'AAHEFA members meeting together'][index] })); return <><main>
  <section className="hero"><div className="hero-inner"><h1>Financing Africa's future<br />through higher education</h1><p>AAHEFA unites national student loan boards across the continent to make<br className="wide" /> higher education accessible for every deserving student. We build sustainable<br className="wide" /> financing models that turn ambition into achievement.</p></div></section>
  <section className="welcome section-shell reveal"><div className="welcome-copy"><p className="eyebrow">Welcome</p><h2>A consortium built on shared purpose</h2><p>The Association of African Higher Education Financing Agencies brings together student financing institutions from Tanzania, Kenya, Uganda, Rwanda, Ghana, Zambia, and beyond. We share knowledge, pool resources, and advocate for policies that put education within reach.</p><img className="partners" src={asset('Home', 'v11217_634.png')} alt="AAHEFA member agencies" /></div><Slideshow images={images} label="AAHEFA member agencies" /></section>
  <section className="impact section-shell reveal"><div className="section-heading"><p className="eyebrow">Impact</p><h2>Our impact across the continent grows stronger each year</h2><p>Since our founding, member agencies have disbursed billions in loans and grants to students who would otherwise be left behind. Every number represents a lecture hall filled, a degree earned, and a community strengthened. The work continues.</p></div><div className="impact-grid"><img className="map" src={asset('Home', 'v11217_641.png')} alt="Map of Africa showing AAHEFA member countries" /><div className="stats"><div><strong>12+</strong><span>Member countries represented</span></div><div><strong>2M+</strong><span>Students funded since inception</span></div><div><strong>$4.5B+</strong><span>Total financing disbursed</span></div></div></div></section>
  <section className="vision section-shell reveal"><div><p className="eyebrow">Vision</p><h2>Every qualified African student can afford higher education</h2></div><div><p>We see a continent where financial circumstance never determines educational destiny. Our member agencies work to dismantle barriers and build pathways that connect talent with opportunity.</p><div className="vision-points"><div><h3>The horizon</h3><p>A continent where talent, not circumstance, charts the course of a life.</p></div><div><h3>The reality</h3><p>We dismantle the financial walls that stand between a student and their potential.</p></div></div></div></section>
  <Slideshow images={images} label="AAHEFA in action" className="vision-slideshow section-shell reveal" />
  <section className="mission reveal"><p className="eyebrow">Mission</p><h2>Strengthening agencies that fund Africa's brightest minds</h2><p>AAHEFA exists to build the capacity of national financing bodies through research, training, and cross-border collaboration. We turn isolated efforts into a unified movement for educational equity.</p></section>
  <section className="join section-shell reveal"><p className="eyebrow">Membership</p><h2>Join the movement for good</h2><p>National student financing agencies across Africa are invited to strengthen this growing network of shared purpose.</p><div><a className="button primary" href="/membership">Membership</a><a className="button" href="/about-us">About Us</a></div></section>
</main><Footer page="home" /></>; }

function StandardPage({ page, children }) { return <><main>{children}</main><Footer page={page} /></>; }
function About() { const people = ['John Doe', 'Jane Doe', 'Jane Doe', 'Kwame Asante', 'Grace Okafor', 'David Banda']; return <StandardPage page="about"><section className="intro reveal"><p className="eyebrow">Who Are We?</p><h1>The continent's voice for student financing</h1><p>We are a consortium of national agencies from Tanzania, Kenya, Uganda, Rwanda, Ghana, Zambia, and beyond. Our work opens the door to higher education for Africa's youth.</p></section><section className="band reveal"><p className="eyebrow">Vision</p><h2>To transform Africa through higher education financing</h2><p className="eyebrow">Mission.</p><h3>To be an association of excellence for higher education financing agencies in Africa through resource mobilization and capacity building</h3></section><section className="governance reveal"><div><h2>The board of directors sets our strategic course</h2><p>Chief executives from member agencies form the board. They convene annually to approve policy, elect the executive committee, and ensure the association stays true to its mandate.</p><h3>How we govern</h3><p>The board of directors sets our strategic course, convening annually to approve policy and elect the executive committee.</p><h3>Executive committee</h3><p>A smaller group of board members meets quarterly to guide operations and keep the association true to its mandate.</p></div><div className="governance-image" /></section><section className="team reveal"><p className="eyebrow">Secretariat</p><h2>Our team</h2><div className="team-grid">{people.map((name, index) => <article className="person" key={`${name}-${index}`}><img src={asset('About Us', 'v11202_70531.png')} alt={name} /><h3>{name}</h3><p>{['Executive secretary', 'Programs director', 'Policy analyst', 'Membership officer', 'Communications lead', 'Finance manager'][index]}</p><p>Our team brings experience in public finance and higher education policy to the association.</p></article>)}</div></section></StandardPage>; }

function Membership() { return <StandardPage page="membership"><section className="intro reveal"><h1>Membership</h1></section><section className="steps">{[['Submit your formal expression of interest', 'Your agency signals its intent to join the association.', '/contact', 'Apply'], ['Complete the membership application dossier', 'Provide your legal mandate, annual reports, and governance structure.', '/Remarks.pdf', 'Preview dossier'], ['Ratification by the AAHEFA general assembly', 'Member states vote to welcome your agency into the fold.', null, null]].map(([title, text, href, label], index) => <article className="step reveal" key={title}><div className="step-copy"><small>Step {index + 1}</small><h2>{title}</h2><p>{text}</p>{href && <a href={href} target={href.endsWith('.pdf') ? '_blank' : undefined} rel={href.endsWith('.pdf') ? 'noopener' : undefined}>{label} &rarr;</a>}</div><div className="step-image" /></article>)}</section></StandardPage>; }
function Placeholder({ page, title, text }) { return <StandardPage page={page}><section className="coming reveal"><h1>{title}</h1><p>{text}</p></section></StandardPage>; }
function Gallery() { const files = ['v11202_67909.png', 'v11202_67910.png', 'v11202_67912.png', 'v11202_67913.png', 'v11202_67914.png', 'v11202_67916.png', 'v11202_67917.png']; const [selected, setSelected] = useState(null); return <StandardPage page="gallery"><section className="gallery-head reveal"><h1>Gallery</h1><p>Workshops, conferences, and stories from across the continent</p></section><section className="gallery-grid">{files.map((file) => <img className="reveal" key={file} src={asset('Gallery', file)} alt="AAHEFA event" tabIndex="0" role="button" onClick={() => setSelected(asset('Gallery', file))} onKeyDown={(event) => (event.key === 'Enter' || event.key === ' ') && setSelected(asset('Gallery', file))} />)}</section>{selected && <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setSelected(null)}><button className="lightbox-close" type="button" aria-label="Close image" onClick={() => setSelected(null)}>&times;</button><figure><img src={selected} alt="AAHEFA event" /><figcaption>AAHEFA event</figcaption></figure></div>}</StandardPage>; }
function Contact() { const [sent, setSent] = useState(false); return <StandardPage page="contact"><section className="contact-hero reveal"><h1>Start the<br />conversation</h1></section><section className="contact-main reveal"><div><h2>Contact us</h2><div className="details"><div><h3>Email</h3><a href="mailto:info@aahefa.org">info@aahefa.org</a></div><div><h3>Phone</h3><a href="tel:+255714809975">+255 714 809 975</a></div><div><h3>Office</h3><p>7th Floor, Derm Complex, Plot No. 11, Block 45A, Bagamoyo Road, Kijitonyama, Dar es salaam.</p></div></div></div><form className="form" onSubmit={(event) => { event.preventDefault(); setSent(true); }}><label>First name<input type="text" required /></label><label>Last name<input type="text" required /></label><label>Email<input type="email" required /></label><label>Phone number<input type="tel" /></label><label className="wide">Which best describes you?<select><option>Select one</option><option>Student</option><option>Government official</option><option>Member agency</option><option>Media</option><option>Partner organization</option><option>Other</option></select></label><label className="wide">Message<textarea placeholder="Type your message..." required /></label><button className="button" type="submit" disabled={sent}>{sent ? 'Message sent' : 'Submit'}</button></form></section><section className="office-location reveal"><div className="location-heading"><p className="eyebrow">Find us</p><h2>Our office location</h2><p>Visit AAHEFA at Derm Complex on Bagamoyo Road, Kijitonyama, Dar es salaam.</p></div><div className="map-frame"><iframe title="Map showing the AAHEFA office area" src="https://www.openstreetmap.org/export/embed.html?bbox=39.226%2C-6.773%2C39.278%2C-6.744&layer=mapnik&marker=-6.758%2C39.252" /></div></section></StandardPage>; }

function App() { const [path, setPath] = useState(window.location.pathname.replace(/\/$/, '') || '/'); useEffect(() => { const onPop = () => setPath(window.location.pathname.replace(/\/$/, '') || '/'); window.addEventListener('popstate', onPop); return () => window.removeEventListener('popstate', onPop); }, []); const page = pages[path] || pages['/']; useSiteEffects(page); useReveal(page.key); return <><Header active={page.key} />{page.key === 'home' && <Home />}{page.key === 'about' && <About />}{page.key === 'membership' && <Membership />}{page.key === 'gallery' && <Gallery />}{page.key === 'contact' && <Contact />}{page.key === 'programs' && <Placeholder page="programs" title="Programs" text="New initiatives from AAHEFA are on the horizon. Stay tuned for updates." />}{page.key === 'news' && <Placeholder page="news" title="News" text="A dedicated space for AAHEFA news and updates will be unveiled soon." />}{page.key === 'resources' && <Placeholder page="resources" title="Resources" text="AAHEFA is curating resources to support financing agencies and institutions across Africa. Stay tuned." />}</>; }

createRoot(document.getElementById('root')).render(<App />);
