import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  FaGem,
  FaLeaf,
  FaLightbulb,
  FaSpa,
  FaPalette,
  FaSeedling,
  FaGift,
  FaRecycle,
  FaGlobeAfrica,
} from 'react-icons/fa';
import CandleArt from '../components/CandleArt';
import atelierPhoto from '../assets/about-atelier.jpg';
import './About.css';

const About = () => {
  const observerRef = useRef(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-on-scroll').forEach((element) => {
      observerRef.current.observe(element);
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  return (
    <div className="about-container">
      {/* Editorial Heritage Hero */}
      <section className="about-hero animate-on-scroll fade-down">
        <div className="section-content about-hero-grid">
          <div className="hero-content">
            <div className="about-eyebrow">
              <span className="about-eyebrow-rule" />
              <span>Our Heritage &amp; Atelier</span>
            </div>
            <h1>
              Crafted by Hand,
              <span className="about-title-accent">Poured for Serenity</span>
            </h1>
            <div className="hero-description">
              <p>
                Every Nard candle begins quietly at our workbench in Addis Ababa—balancing unrefined
                golden Ethiopian beeswax, cold-pressed botanicals, and unbleached cotton wicks poured
                by hand in numbered small batches so every evening feels unhurried and deeply restorative.
              </p>
              <span className="about-founder-note">&mdash; Nardos A., Founder &amp; Head Chandler</span>
            </div>
            <div className="about-hero-actions">
              <Link to="/products" className="about-cta-primary">
                Explore Collection
              </Link>
              <Link to="/custom-orders" className="about-cta-link">
                Commission Custom Pieces &rarr;
              </Link>
            </div>
          </div>

          <div className="about-hero-visual">
            <div className="about-editorial-frame">
              <img src={atelierPhoto} alt="Handcrafted marbled Nard Candles glowing in the atelier" />
              <div className="about-frame-caption">
                <span>Est. 2020</span>
                <p>Small-Batch Natural Pouring · Addis Ababa</p>
              </div>
            </div>
            <div className="about-floating-candle" aria-hidden="true">
              <CandleArt variant="amber-jar" size="md" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission-section animate-on-scroll slide-up">
        <div className="section-content">
          <h2>Our Mission</h2>
          <div className="decorative-line"></div>
          <p>
            At Nard Candles, we believe a thoughtfully crafted candle does far more than illuminate a room;
            it anchors quiet rituals, preserves cherished memories, and infuses everyday living with serene sophistication.
          </p>
          <div className="mission-values">
            <div className="value-card animate-on-scroll fade-in">
              <span className="value-icon" aria-hidden="true"><FaGem /></span>
              <h3>Quality</h3>
              <p>Refined natural materials and meticulous small-batch craftsmanship</p>
            </div>
            <div className="value-card animate-on-scroll fade-in">
              <span className="value-icon" aria-hidden="true"><FaLeaf /></span>
              <h3>Sustainability</h3>
              <p>Clean-burning plant and beeswax blends paired with mindful packaging</p>
            </div>
            <div className="value-card animate-on-scroll fade-in">
              <span className="value-icon" aria-hidden="true"><FaLightbulb /></span>
              <h3>Innovation</h3>
              <p>Contemporary sculptural forms paired with timeless aromatic notes</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section animate-on-scroll slide-up">
        <h2>What Sets Us Apart</h2>
        <div className="decorative-line"></div>
        <div className="features-grid">
          <div className="feature-card animate-on-scroll fade-in">
            <div className="feature-icon" aria-hidden="true"><FaSpa /></div>
            <h3>Premium Fragrances</h3>
            <p>Layered botanical blends balanced for an enduring, soothing scent throw.</p>
            <div className="hover-content">
              <ul>
                <li>Natural essential oils</li>
                <li>Long-lasting scent throw</li>
                <li>Signature atelier blends</li>
              </ul>
            </div>
          </div>
          <div className="feature-card animate-on-scroll fade-in">
            <div className="feature-icon" aria-hidden="true"><FaPalette /></div>
            <h3>Handcrafted Designs</h3>
            <p>Every taper, pillar, and stoneware vessel is finished by hand for singular character.</p>
            <div className="hover-content">
              <ul>
                <li>Sculptural silhouettes</li>
                <li>Bespoke palettes</li>
                <li>Artisanal finishing</li>
              </ul>
            </div>
          </div>
          <div className="feature-card animate-on-scroll fade-in">
            <div className="feature-icon" aria-hidden="true"><FaSeedling /></div>
            <h3>Natural Ingredients</h3>
            <p>Unbleached cotton wicks paired with pure soy wax and golden Ethiopian beeswax.</p>
            <div className="hover-content">
              <ul>
                <li>Soy &amp; beeswax blend</li>
                <li>Botanical pigments</li>
                <li>Soot-free clean burn</li>
              </ul>
            </div>
          </div>
          <div className="feature-card animate-on-scroll fade-in">
            <div className="feature-icon" aria-hidden="true"><FaGift /></div>
            <h3>Versatile Gifting</h3>
            <p>Tailored linen keepsake packaging suited for intimate gatherings and milestones.</p>
            <div className="hover-content">
              <ul>
                <li>Keepsake wrapping</li>
                <li>Wedding &amp; event sets</li>
                <li>Interior styling</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Journey Section */}
      <section className="journey-section animate-on-scroll slide-up">
        <h2>Our Journey</h2>
        <div className="decorative-line"></div>
        <div className="timeline">
          <div className="timeline-item animate-on-scroll fade-in">
            <span className="year">2020</span>
            <div className="timeline-content">
              <h3>The Beginning</h3>
              <p>Started as a quiet passion project perfecting clean natural wax formulas and essential oil ratios.</p>
            </div>
          </div>
          <div className="timeline-item animate-on-scroll fade-in">
            <span className="year">2021</span>
            <div className="timeline-content">
              <h3>Atelier Foundations</h3>
              <p>Expanded into our dedicated pouring studio and introduced custom artisanal pillar molds.</p>
            </div>
          </div>
          <div className="timeline-item animate-on-scroll fade-in">
            <span className="year">2022</span>
            <div className="timeline-content">
              <h3>Botanical Signature</h3>
              <p>Launched sustainable vessel refills and bespoke scent consultations for special occasions.</p>
            </div>
          </div>
          <div className="timeline-item animate-on-scroll fade-in">
            <span className="year">Today</span>
            <div className="timeline-content">
              <h3>Trusted Sanctuary</h3>
              <p>Celebrated across Addis Ababa and beyond for serene design, pure burn, and thoughtful gifting.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability Section */}
      <section className="sustainability-section animate-on-scroll slide-up">
        <div className="section-content">
          <h2>Commitment to Sustainability</h2>
          <div className="decorative-line"></div>
          <div className="sustainability-content">
            <div className="sustainability-text">
              <p>
                Responsible sourcing guides every decision in our workshop. From recyclable Kraft and linen
                wraps to locally sourced natural beeswax and reusable stoneware vessels, our process honors
                both craft and environment.
              </p>
            </div>
            <div className="eco-badges">
              <div className="eco-badge animate-on-scroll fade-in">
                <span className="badge-icon" aria-hidden="true"><FaRecycle /></span>
                <p>Recyclable Wraps</p>
              </div>
              <div className="eco-badge animate-on-scroll fade-in">
                <span className="badge-icon" aria-hidden="true"><FaSeedling /></span>
                <p>Botanical Wax</p>
              </div>
              <div className="eco-badge animate-on-scroll fade-in">
                <span className="badge-icon" aria-hidden="true"><FaGlobeAfrica /></span>
                <p>Mindful Craft</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
