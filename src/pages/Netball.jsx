import React from 'react';
import { Link } from 'react-router-dom';
import { Footer } from '../Chrome.jsx';
import { PageIntro } from '../shared.jsx';
import { SmartImage } from '../components/SmartImage.jsx';
// The Sport page. It lives at /netball because that address was shared while the netball
// team was recruiting; old links and QR codes keep working.
export default function Netball() {
  return <>
    <PageIntro eyebrow="Sport · GOYA Brisbane" title="Play with the parea.">
      Monday night touch, a netball grand final and a sideline that always turns up.
    </PageIntro>
    <section className="container section editorial-split">
      <div className="editorial-copy">
        <span className="eyebrow">Mixed social touch</span>
        <h2>Monday nights<br />at UQ.</h2>
        <p className="lead">Our mixed touch team is on the field for the summer season.</p>
        <p>
          The team for this season is locked in, but the sideline is open to everyone. Come down,
          bring a friend and cheer. Keen to play next season? Send us a message and we’ll let you
          know when sign-ups open.
        </p>
        <Link className="text-link" to="/contact">Ask about next season ↗</Link>
      </div>
      <div className="facts-panel">
        <dl>
          <div><dt>When</dt><dd>Monday nights, 24 November to 8 February. Break from 21 December to 3 January.</dd></div>
          <div><dt>Where</dt><dd>The University of Queensland (UQ)</dd></div>
          <div><dt>Who</dt><dd>Mixed team, ages 16 and over, all levels welcome.</dd></div>
          <div><dt>This season</dt><dd>Registrations closed on 10 November.</dd></div>
        </dl>
      </div>
    </section>
    <section className="sand-section">
      <div className="container section editorial-split">
        <div className="editorial-copy">
          <span className="eyebrow">GOYA Netball · 2026</span>
          <h2>Grand finalists<br />in season one.</h2>
          <p className="lead">A 32–2 win in their second game. A grand final by October.</p>
          <p>
            GOYA Netball played their first season at the UQ netball courts in 2026 and went all
            the way to the grand final on Monday 26 October, finishing runners-up. Proud of our
            girls. Netball has wrapped up for now.
          </p>
          <Link className="text-link" to="/stories#netball-runners-up-2026">Read the story ↗</Link>
        </div>
        <figure>
          <SmartImage src="/assets/photos/netball-team.jpg" alt="The GOYA Netball team with the Greek flag on the UQ courts" loading="lazy" />
          <figcaption>GOYA Netball at the UQ courts.</figcaption>
        </figure>
      </div>
    </section>
    <section className="container section archive-note">
      <span className="eyebrow">The parea keeps going</span>
      <h2>See what’s next.</h2>
      <p>Find our upcoming events and the next chance to get together.</p>
      <Link className="button" to="/events">Explore upcoming events ↗</Link>
    </section>
    <Footer />
  </>;
}
