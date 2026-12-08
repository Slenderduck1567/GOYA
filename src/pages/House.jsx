import React from "react";
import { Link } from "react-router-dom";
import { SITE } from "../site.js";
import { Footer } from "../Chrome.jsx";
import { PageHero, MapEmbed } from "../shared.jsx";
import { SmartImage } from "../components/SmartImage.jsx";
export default function House() {
  return (
    <>
      <PageHero
        photo="/assets/photos/goya-banner-team.jpg"
        position="center 58%"
        eyebrow="Our home in South Brisbane"
        title="The Steki."
      />
      <section className="container section editorial-split">
        <div className="editorial-copy">
          <span className="eyebrow">GOYA House</span>
          <h2>
            Make yourself
            <br />
            at home.
          </h2>
          <p className="lead">
            A familiar face. Music from the next room. A place to come back to.
          </p>
          <p>
            GOYA House — known to everyone as the Steki — is our home base on
            Browning Street. It’s where Friday nights happen, where the dance
            group rehearses, and where parea comes together.
          </p>
          <Link className="text-link" to="/events">
            See upcoming gatherings ↗
          </Link>
        </div>
        <div className="facts-panel">
          <dl>
            <div>
              <dt>Find us</dt>
              <dd>{SITE.address}</dd>
            </div>
            <div>
              <dt>Before your visit</dt>
              <dd>Check the announced date and time for each gathering.</dd>
            </div>
            <div>
              <dt>Monthly Steki</dt>
              <dd>
                The last Friday of the month, from 7:30pm: music, food and
                parea. In 2027: 29 Jan, 26 Feb, 26 Mar, 7 May, 25 Jun, 30 Jul,
                27 Aug, 24 Sep and 26 Nov, with a November date to come. No
                Steki in late May (Paniyiri) or December.
              </dd>
            </div>
            <div>
              <dt>Who’s welcome</dt>
              <dd>Members and guests. No membership needed to come along.</dd>
            </div>
          </dl>
        </div>
      </section>
      <section className="container section steki-nights" aria-labelledby="steki-nights-heading">
        <div className="section-top">
          <div>
            <span className="eyebrow">A night at the Steki</span>
            <h2 id="steki-nights-heading">Food, music, parea.</h2>
          </div>
          <Link className="text-link" to="/gallery">
            More photos ↗
          </Link>
        </div>
        <div className="steki-strip">
          {[
            ["steki-mc", "The room gathered around the MC at a Steki night"],
            ["steki-table", "Food being served at the Steki"],
            ["steki-verandah-pair", "Two friends on the verandah under the lights"],
            ["steki-zeibekiko-1", "A zeibekiko in the middle of the room with the crowd around"],
          ].map(([file, alt]) => (
            <SmartImage key={file} src={`/assets/photos/${file}.jpg`} alt={alt} loading="lazy" sizes="(min-width: 760px) 25vw, 50vw" />
          ))}
        </div>
      </section>
      <section className="sand-section">
        <div className="container section editorial-split">
          <div>
            <span className="eyebrow">A space to celebrate</span>
            <h2>
              Your people.
              <br />
              Our place.
            </h2>
            <p className="lead">
              Birthdays, christenings, name days and functions. The Steki is
              available to hire.
            </p>
            <p>
              Tell us your preferred date, occasion and approximate guest count.
              We’ll discuss availability and the details with you.
            </p>
            <Link className="button" to="/contact?enquiry=hire">
              Enquire about venue hire ↗
            </Link>
          </div>
          <MapEmbed query={SITE.mapQuery} />
        </div>
      </section>
      <section className="container section venue-guide"><span className="eyebrow">Plan your occasion</span><h2>A good gathering starts here.</h2><div className="venue-steps"><article><span>01</span><h3>Tell us your plans</h3><p>Your date, type of occasion and approximate guest count help us understand what you need.</p></article><article><span>02</span><h3>Talk through the space</h3><p>Ask about capacity, seating, kitchen facilities, sound, accessibility and what is included.</p></article><article><span>03</span><h3>Confirm the details</h3><p>Availability, hire costs and conditions are confirmed with the committee before a booking is agreed.</p></article></div><div className="faq-list"><details><summary>How many people can the venue hold?</summary><p>Contact the committee with your guest count and intended layout so they can confirm the appropriate capacity.</p></details><details><summary>What facilities are included?</summary><p>Ask the committee to confirm the equipment, catering arrangements and access requirements for your occasion. We’ll discuss these with your enquiry.</p></details><details><summary>Can I see the space before booking?</summary><p>Ask to arrange a visit through the venue enquiry form. A visit and booking are subject to committee confirmation.</p></details></div><Link className="button" to="/contact?enquiry=hire">Start a venue enquiry ↗</Link></section>
      <Footer />
    </>
  );
}
