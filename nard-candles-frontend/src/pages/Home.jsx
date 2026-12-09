import { useState, useEffect, useRef } from 'react';
import './Home.css';
// import mostSold1 from '../assets/mostSold1.jpg';
// import mostSold2 from '../assets/mostSold2.jpg';
// import mostSold3 from '../assets/mostSold3.jpg';
// import mostSold4 from '../assets/mostSold4.jpg';
// import mostSold5 from '../assets/mostSold5.jpg';
// import mostSold6 from '../assets/mostSold6.jpg';
// import mostLiked1 from '../assets/mostLiked1.jpg';
// import mostLiked2 from '../assets/mostLiked2.jpg';
// import mostLiked3 from '../assets/mostLiked3.jpg';
import { Link, useNavigate } from "react-router-dom";
import {
  FaFilm,
  FaPalette,
  FaSpa,
  FaGift,
  FaGem,
  FaLeaf,
  FaHeart,
  FaHome,
  FaRecycle,
} from 'react-icons/fa';
import CandleArt from '../components/CandleArt';
import heroFallback from '../assets/hero.png';
import placeholderImage from '../assets/placeholder.svg';
import axios from 'axios';
import { apiUrl, resolveMediaUrl } from '../config/api';

const Home = () => {
  const navigate = useNavigate();
  const [promotions, setPromotions] = useState([]);
  const [currentPromotion, setCurrentPromotion] = useState(0);
  const [featuredCandles, setFeaturedCandles] = useState([]);
  const [videos, setVideos] = useState([]);
  const observerRef = useRef(null);

  useEffect(() => {
    fetch(apiUrl('api/promotions'))
      .then((response) => response.json())
      .then((data) => setPromotions(Array.isArray(data) ? data : []))
      .catch((error) => console.error('Error fetching promotions:', error));
  }, []);

  useEffect(() => {
    if (promotions.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentPromotion((prevIndex) => (prevIndex + 1) % promotions.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [promotions]);

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        const response = await axios.get(apiUrl('api/featured_products'));

        if (Array.isArray(response.data) && response.data.length > 0) {
          const processedProducts = response.data.map(product => ({
            ...product,
            image: resolveMediaUrl(product.image, placeholderImage)
          }));
          setFeaturedCandles(processedProducts);
        }
      } catch (error) {
        console.error('Error fetching featured products:', error);
      }
    };

    fetchFeaturedProducts();
  }, []);

  const currentPromo = promotions[currentPromotion];

  useEffect(() => {
    const fetchYouTubeVideos = async () => {
      try {
        const response = await fetch(apiUrl('api/youtube-videos'));

        if (!response.ok) {
          throw new Error(`Failed to fetch videos: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        setVideos(data);
      } catch (error) {
        console.error('Error fetching videos:', error);
      }
    };

    fetchYouTubeVideos();
  }, []);

  // Helper function to extract YouTube video ID from different URL formats
  const extractVideoId = (url) => {
    if (!url) return null;
    
    // Handle if the URL is already just the ID
    if (url.length === 11 && /^[a-zA-Z0-9_-]{11}$/.test(url)) {
      return url;
    }
    
    let regExp = /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/;
    let match = url.match(regExp);
    
    if (match && match[7].length === 11) {
      return match[7];
    } else {
      console.warn('Could not extract video ID from URL:', url);
      return null;
    }
  };

  const styles = {
    video: {
        padding: '20px',
    },
    videoGallery: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '20px',
    },
    videoItem: {
        flex: '1 1 calc(30% - 20px)', // Responsive item width
    },
  };

  // Add this function at the top level of the component
  const handleImageError = (e, imagePath) => {
    console.log('Image failed to load:', imagePath);
    e.target.onerror = null; // Prevent infinite loop
    e.target.src = placeholderImage;
  };

  const handleProductClick = () => {
    navigate('/products');
  };

  useEffect(() => {
    // Enhanced scroll animation observer with both directions
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        // Remove animate class when element is not in view
        if (!entry.isIntersecting) {
          entry.target.classList.remove('animate');
          // Remove animation from children
          const children = entry.target.querySelectorAll('.stagger-item');
          children.forEach(child => {
            child.classList.remove('animate');
          });
        } else {
          // Add animation when element comes into view
          entry.target.classList.add('animate');
          // Add stagger effect for child elements
          const children = entry.target.querySelectorAll('.stagger-item');
          children.forEach((child, index) => {
            setTimeout(() => {
              child.classList.add('animate');
            }, index * 200);
          });
        }
      });
    }, {
      threshold: [0.1, 0.3], // Multiple thresholds for smoother triggering
      rootMargin: '0px 0px -100px 0px' // Slightly offset the trigger point
    });

    // Observe all animated elements
    document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right, .split-reveal, .slide-in, .gallery, .stagger-item').forEach((element) => {
      observerRef.current.observe(element);
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  return (
    <div className="home-container">
      {/* Hero Section - Frosted Luxury Atelier */}
      <section
        className="promotion-background split-reveal"
        style={{
          backgroundImage: `url(${
            currentPromo?.media
              ? resolveMediaUrl(currentPromo.media, heroFallback)
              : heroFallback
          })`,
        }}
      >
        <div className="hero">
          <div className="hero-content stagger-item">
            <div className="hero-eyebrow">
              <span className="hero-eyebrow-rule" />
              <span>Atelier No. 01 · Hand-Poured in Addis</span>
            </div>
            <h1 className="welcome-title">
              Sculpted Light
              <span className="welcome-title-accent">&amp; Quiet Rituals</span>
            </h1>
            <p className="welcome-description">
              {currentPromo?.description ||
                'Small-batch golden beeswax, raw botanicals, and unbleached cotton wicks—poured slowly by hand for serene evenings.'}
            </p>
            <div className="hero-meta-strip">
              <span>100% Natural Wax</span>
              <span>Small-Batch Poured</span>
              <span>45–60 Hr Burn</span>
            </div>
            <div className="hero-actions">
              <Link to="/products" className="cta-button">
                Explore Collection
              </Link>
              <Link to="/custom-orders" className="hero-secondary-link">
                Bespoke Atelier &rarr;
              </Link>
            </div>
          </div>

          {promotions.length > 1 && (
            <div className="hero-slide-controls" aria-label="Hero showcase slides">
              {promotions.map((promo, index) => (
                <button
                  key={promo.id || index}
                  type="button"
                  onClick={() => setCurrentPromotion(index)}
                  className={`hero-slide-dot ${index === currentPromotion ? 'active' : ''}`}
                  aria-label={`View featured story ${index + 1}`}
                >
                  <span>0{index + 1}</span>
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="hero-scroll-cue" aria-hidden="true">
          <span />
        </div>
      </section>

      {/* Featured Products with Cloud Transition */}
      <section className="gallery">
        <div className="gallery-content">
          <h2 className="stagger-item">Our Featured Candles</h2>
          <div className="featured-products-container">
        <div className="gallery-scroll">
          {featuredCandles.map((candle) => (
                <div 
                  key={candle.id} 
                  className="gallery-item stagger-item"
                  onClick={handleProductClick}
                >
                  <div className="product-image-container">
              <img 
                src={candle.image} 
                alt={candle.name}
                onError={(e) => handleImageError(e, candle.image)}
              />
                    <div className="product-overlay">
                      <span className="view-details">View Details</span>
                    </div>
                  </div>
                  <div className="product-details">
                    <h3>{candle.name}</h3>
                    {/* <p className="product-price">${parseFloat(candle.price).toFixed(2)}</p> */}
                  </div>
                </div>
              ))}
            </div>
            <div className="view-all-products">
              <Link to="/products" className="view-all-button">
                View All Products
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="discover-section split-reveal">
        <div className="section-container">
          <div className="discover-header stagger-item">
            <h2>Discover Nard Candles</h2>
            <p>Experience the art of candle making through our curated collection of videos</p>
          </div>
          
        {videos.length > 0 ? (
            <div className="discover-grid">
              {videos.map((video, index) => {
              let videoId;
              try {
                videoId = extractVideoId(video.link);
              } catch (error) {
                console.error('Error extracting video ID:', error, video);
                videoId = null;
              }
              
              return (
                  <div 
                    key={video.id} 
                    className={`discover-item stagger-item ${index % 2 === 0 ? 'fade-in-left' : 'fade-in-right'}`}
                  >
                    <div className="video-wrapper">
                      <div className="video-container">
                  {videoId ? (
                    <iframe
                      src={`https://www.youtube.com/embed/${videoId}`}
                            title={video.title || 'Nard Candles Video'}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                            loading="lazy"
                    ></iframe>
                  ) : (
                          <div className="video-placeholder">
                      <p>Video Unavailable</p>
                    </div>
                  )}
                      </div>
                    </div>
                    <div className="video-details">
                      <h3>{video.title || 'Nard Candles Creation'}</h3>
                  <p>{video.description}</p>
                    </div>
                </div>
              );
            })}
          </div>
        ) : (
            <div className="no-videos-message stagger-item">
              <div className="message-content">
                <span className="video-icon" aria-hidden="true">
                  <FaFilm />
                </span>
                <p>Behind-the-scenes studio pouring films &amp; scent notes arrive shortly.</p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Custom Order Section */}
      <section className="custom-order-section split-reveal">
        <div className="section-container">
          <div className="custom-order-content">
            <div className="custom-order-text stagger-item">
              <h2>Create Your Perfect Candle</h2>
              <p>Want something unique? Design your own custom candle with our personalized service.</p>
              <ul className="custom-features">
                <li className="stagger-item">
                  <span className="feature-icon" aria-hidden="true"><FaPalette /></span>
                  Choose Your Colors
                </li>
                <li className="stagger-item">
                  <span className="feature-icon" aria-hidden="true"><FaSpa /></span>
                  Select Your Scent
                </li>
                <li className="stagger-item">
                  <span className="feature-icon" aria-hidden="true"><FaGift /></span>
                  Custom Packaging
                </li>
                <li className="stagger-item">
                  <span className="feature-icon" aria-hidden="true"><FaGem /></span>
                  Add Special Decorations
                </li>
              </ul>
              <Link to="/custom-orders" className="custom-order-button stagger-item">
                Start Designing
                <span className="button-arrow">&rarr;</span>
              </Link>
            </div>
            <div className="custom-order-image stagger-item">
              <div className="image-container">
                <div className="floating-elements">
                  <div className="float-item float-sprig-top">
                    <CandleArt variant="botanical-sprig" size="sm" />
                  </div>
                  <div className="float-item float-candle-primary">
                    <CandleArt variant="ribbed-pillar" size="md" />
                  </div>
                  <div className="float-item float-candle-jar">
                    <CandleArt variant="amber-jar" size="md" />
                  </div>
                  <div className="float-item float-sprig-bottom">
                    <CandleArt variant="botanical-sprig" size="sm" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Statement Section */}
      <section className="mission-section split-reveal">
        <div className="section-container">
          <div className="mission-content">
            <div className="mission-text stagger-item">
        <h2>Our Mission</h2>
              <div className="decorative-line"></div>
        <p>
          At Nard Candles, we believe in creating a calming and serene environment in every home.
          Our mission is to provide high-quality, eco-friendly candles that elevate your space
          and enhance your well-being.
        </p>
              <div className="mission-values">
                <div className="value-item stagger-item">
                  <span className="value-icon" aria-hidden="true"><FaLeaf /></span>
                  <h3>Sustainability</h3>
                  <p>Eco-friendly materials and processes</p>
                </div>
                <div className="value-item stagger-item">
                  <span className="value-icon" aria-hidden="true"><FaHeart /></span>
                  <h3>Quality</h3>
                  <p>Premium ingredients and craftsmanship</p>
                </div>
                <div className="value-item stagger-item">
                  <span className="value-icon" aria-hidden="true"><FaHome /></span>
                  <h3>Comfort</h3>
                  <p>Creating peaceful home environments</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company History Section */}
      <section className="story-section slide-in">
        <div className="section-container">
          <div className="story-content">
            <div className="story-image stagger-item">
              <div className="image-frame">
                <div className="floating-elements">
                  <div className="float-item story-candle-left">
                    <CandleArt variant="bronze-pillar" size="lg" />
                  </div>
                  <div className="float-item story-candle-center">
                    <CandleArt variant="ribbed-pillar" size="md" />
                  </div>
                  <div className="float-item story-candle-right">
                    <CandleArt variant="amber-jar" size="sm" />
                  </div>
                </div>
              </div>
            </div>
            <div className="story-text stagger-item">
        <h2>Our Story</h2>
              <div className="decorative-line"></div>
              <div className="timeline">
                <div className="timeline-item stagger-item">
                  <span className="year">2020</span>
                  <p>Founded as a small passion project in a home kitchen</p>
                </div>
                <div className="timeline-item stagger-item">
                  <span className="year">2021</span>
                  <p>Expanded to our first workshop</p>
                </div>
                <div className="timeline-item stagger-item">
                  <span className="year">2022</span>
                  <p>Launched our eco-friendly product line</p>
                </div>
                <div className="timeline-item stagger-item">
                  <span className="year">2023</span>
                  <p>Grew into a beloved brand known for quality and sustainability</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* USP Section */}
      <section className="usp-section split-reveal">
        <div className="section-container">
          <h2 className="stagger-item">Why Choose Us?</h2>
          <div className="decorative-line"></div>
          <div className="usp-grid">
            <div className="usp-item stagger-item">
              <div className="usp-icon" aria-hidden="true">
                <FaLeaf />
              </div>
              <h3>100% Natural Ingredients</h3>
              <p>Pure, sustainable materials for a clean burn</p>
              <div className="hover-info">
                <ul>
                  <li>Soy and beeswax blend</li>
                  <li>Essential oil fragrances</li>
                  <li>Cotton wicks</li>
                </ul>
              </div>
            </div>
            <div className="usp-item stagger-item">
              <div className="usp-icon" aria-hidden="true">
                <FaPalette />
              </div>
              <h3>Handcrafted with Love</h3>
              <p>Each candle is uniquely made with care</p>
              <div className="hover-info">
                <ul>
                  <li>Small batch production</li>
                  <li>Artisanal techniques</li>
                  <li>Quality control</li>
                </ul>
              </div>
            </div>
            <div className="usp-item stagger-item">
              <div className="usp-icon" aria-hidden="true">
                <FaRecycle />
              </div>
              <h3>Eco-friendly Packaging</h3>
              <p>Sustainable and recyclable materials</p>
              <div className="hover-info">
                <ul>
                  <li>Recycled materials</li>
                  <li>Minimal waste</li>
                  <li>Reusable containers</li>
                </ul>
              </div>
            </div>
            <div className="usp-item stagger-item">
              <div className="usp-icon" aria-hidden="true">
                <FaSpa />
              </div>
              <h3>Wide Range of Scents</h3>
              <p>Something for every preference</p>
              <div className="hover-info">
                <ul>
                  <li>Seasonal collections</li>
                  <li>Classic fragrances</li>
                  <li>Custom blends</li>
        </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* <div className="section-container">
        <Link to="/register" className="register-link fade-in-up">
          <button className="register-button stagger-item">
      Register for Training
    </button>
  </Link>
      </div> */}
    </div>
  );
};

export default Home;
