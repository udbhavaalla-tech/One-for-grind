"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import CompassPlate, { type FieldDirection } from "@/components/home/CompassPlate";

const directions: FieldDirection[] = ["Learn", "Build", "Earn", "Invest"];

export default function Hero() {
  const [direction, setDirection] = useState<FieldDirection>("Learn");
  const index = directions.indexOf(direction);

  return (
    <section className="home-hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-dot" /> The student field guide</div>
        <h1 id="hero-title" className="hero-title">Learn. Build.<br /><em>Grow together.</em></h1>
        <p className="hero-description">
          A student hub for practical learning, project ideas, and opportunities to turn your skills into real progress.
        </p>
        <div className="hero-actions">
          <Link href="/learn" className="button-primary">Explore resources <ArrowRight size={17} /></Link>
          <Link href="/build" className="button-quiet">Browse projects <ArrowUpRight size={16} /></Link>
        </div>
      </div>
      <figure className="hero-figure">
        <div className="figure-top"><span>One for Grind / Field map</span><span>Plate 01</span></div>
        <CompassPlate direction={direction} />
        <div className="map-controls" role="group" aria-label="Highlight a field route">
          {directions.map(item => (
            <button type="button" key={item} aria-pressed={direction === item} onClick={() => setDirection(item)}>{item}</button>
          ))}
        </div>
        <figcaption className="figure-caption">
          <span aria-live="polite">Route 0{index + 1} / {direction}</span>
          <Link href={"/" + direction.toLowerCase()}>Open path <ArrowUpRight size={13} /></Link>
        </figcaption>
      </figure>
    </section>
  );
}

