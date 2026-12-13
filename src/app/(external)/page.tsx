import Image from 'next/image';
import Link from 'next/link';
import './home.css';

interface DropPreview {
  id: string;
  imagePath: string;
  altText: string;
  header: string;
  verse: string;
  href: string;
  size: 'wide' | 'tall';
}

// Keep the homepage to three featured designs: one wide and two tall.
const drops: [DropPreview, DropPreview, DropPreview] = [
  {
    id: 'heirs',
    imagePath: '/images/home/heirs/heirs-cover.webp',
    altText: 'HEIRS zip-up release cover',
    header: 'HEIRS',
    verse: 'Heirs with Christ',
    href: '/designs/heirs',
    size: 'wide',
  },
  {
    id: 'born-again',
    imagePath: '/images/designs/born-again-1.jpg',
    altText: 'Born Again burgundy hoodies, front and back, on a staircase',
    header: 'Born Again',
    verse: 'John 3:3',
    href: '/designs/born-again',
    size: 'tall',
  },
  {
    id: 'god-is-love',
    imagePath: '/images/designs/god-is-love-4.jpg',
    altText: 'God is Love drop',
    header: 'God is Love',
    verse: '1 John 4:8',
    href: '/designs/god-is-love',
    size: 'tall',
  },
];

export default function Page() {
  const featuredDrop = drops[0];
  return (
    <div className="home-page">
      {/* Hero */}
      <section className="home-hero">
        <Image
          src={featuredDrop.imagePath}
          alt={featuredDrop.altText}
          fill
          priority
          sizes="100vw"
          style={{ objectFit: 'cover', objectPosition: 'center' }}
        />
        <div className="home-hero-overlay" />
        <div className="home-hero-content">
          <h1 className="home-hero-title">{featuredDrop.header}</h1>
          <p className="home-hero-verse">{featuredDrop.verse}</p>
          <Link href={featuredDrop.href} className="home-hero-cta">
            Explore the Design
          </Link>
        </div>
        <div className="home-hero-scroll-cue" aria-hidden>
          <span>Scroll</span>
          <div className="home-hero-scroll-line" />
        </div>
      </section>

      {/* Mission strip */}
      <section className="home-mission">
        <p className="eyebrow">Our Mission</p>
        <p className="home-mission-body">
          Spero is a gospel-centered apparel project — clothing made to spark
          conversations about hope, grace, and the love of Christ. Every design
          carries scripture.
        </p>
        <Link href="/about-us" className="home-mission-link">
          Read the story
        </Link>
      </section>

      {/* Drops collage */}
      <section className="home-drops">
        <div className="home-drops-grid">
          {drops.map((drop) => (
            <Link
              key={drop.id}
              href={drop.href}
              className={`home-drop home-drop--${drop.size}`}
            >
              <div className="home-drop-image-wrap">
                <Image
                  src={drop.imagePath}
                  alt={drop.altText}
                  fill
                  className="home-drop-image"
                  sizes={
                    drop.size === 'wide'
                      ? '100vw'
                      : '(max-width: 639px) 100vw, 50vw'
                  }
                />
              </div>
              <div className="home-drop-caption">
                <p className="home-drop-verse">{drop.verse}</p>
                <h3 className="home-drop-name">{drop.header}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Designs CTA strip */}
      <section className="home-explore">
        <p className="eyebrow">The Collection</p>
        <h2 className="home-explore-title">Explore every design.</h2>
        <Link href="/designs" className="cta-link">
          View Designs
        </Link>
      </section>
    </div>
  );
}
