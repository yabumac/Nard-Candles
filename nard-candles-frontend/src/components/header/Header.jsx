import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHome, faBoxOpen, faClipboardList, faBlog, faPhone, faInfoCircle, faUser, faSignInAlt, faShoppingCart } from '@fortawesome/free-solid-svg-icons';
import { useAuth } from '../../context/AuthContext';
import LoginModal from '../auth/LoginModal';
import './header.css';
import logo from '../../assets/logo.png';
import { apiUrl, resolveMediaUrl } from '../../config/api';
import PropTypes from 'prop-types';

const Header = ({ cartProducts = [] }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [isLoadingCart, setIsLoadingCart] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  // Morph header from full-bleed transparent on hero into frosted pill on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  // Fetch cart count and keep synchronized on cart updates
  useEffect(() => {
    let isMounted = true;

    const fetchCartCount = async () => {
      if (!isAuthenticated) {
        if (isMounted) {
          setCartCount(0);
          setIsLoadingCart(false);
        }
        return;
      }

      if (isMounted) {
        setIsLoadingCart(true);
      }

      try {
        const token = localStorage.getItem('token');
        const response = await fetch(apiUrl('api/cart'), {
          headers: {
            'Accept': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        });

        if (response.ok && isMounted) {
          const cartItems = await response.json();
          const list = Array.isArray(cartItems) ? cartItems : [];
          const totalItems = list.reduce((total, item) => total + (Number(item.quantity) || 0), 0);
          setCartCount(totalItems);
        }
      } catch (error) {
        console.error("Error fetching cart count:", error);
      } finally {
        if (isMounted) {
          setIsLoadingCart(false);
        }
      }
    };

    fetchCartCount();
    window.addEventListener('cartUpdated', fetchCartCount);
    const interval = setInterval(fetchCartCount, 30000);

    return () => {
      isMounted = false;
      clearInterval(interval);
      window.removeEventListener('cartUpdated', fetchCartCount);
    };
  }, [isAuthenticated, user]);

  // Toggles the Hamburger Menu
  const toggleMenu = (e) => {
    e.stopPropagation();
    setIsMenuOpen(prev => !prev);
  };

  // Toggles the Profile Dropdown
  const toggleProfile = (e) => {
    e.stopPropagation();
    setIsProfileOpen(prev => !prev);
  };

  const handleLogout = () => {
    logout();
    setIsProfileOpen(false);
    navigate('/');
  };

  const handleCartClick = () => {
    setIsProfileOpen(false);
    navigate('/my-cart');
  };

  const handleProfileClick = () => {
    setIsProfileOpen(false);
    navigate('/profile');
  };

  const handleLoginClick = (e) => {
    e.preventDefault();
    setShowLoginModal(true);
  };

  // Close Menus if clicked outside
  const closeMenus = () => {
    setIsMenuOpen(false);
    setIsProfileOpen(false);
  };

  useEffect(() => {
    const closeOnClickOutside = (e) => {
      if (!e.target.closest('.nav') && !e.target.closest('.hamburger') && !e.target.closest('.profile-section')) {
        closeMenus();
      }
    };

    if (isMenuOpen || isProfileOpen) {
      document.addEventListener('click', closeOnClickOutside);
    } else {
      document.removeEventListener('click', closeOnClickOutside);
    }

    return () => document.removeEventListener('click', closeOnClickOutside);
  }, [isMenuOpen, isProfileOpen]);

  const headerModeClass = isScrolled
    ? 'header--scrolled'
    : isHomePage
    ? 'header--transparent'
    : 'header--inner';

  return (
    <header className={`header ${headerModeClass}`}>
      <div className="container">
        <div className="main-nav">
          <Link to="/" className="logo-container" onClick={closeMenus}>
            <img src={logo} alt="Nard Candles Logo" className="logo" />
            <h1 className="logo-text">Nard Candles</h1>
          </Link>

          {/* Hamburger Menu */}
          <div className="hamburger" onClick={toggleMenu}>
            <span></span>
            <span></span>
            <span></span>
          </div>

          {/* Navigation Links */}
          <nav className={`nav ${isMenuOpen ? 'open' : ''}`} onClick={(e) => e.stopPropagation()}>
            <ul className="nav-links">
              <li><Link to="/" onClick={toggleMenu}><FontAwesomeIcon icon={faHome} /> Home</Link></li>
              <li><Link to="/products" onClick={toggleMenu}><FontAwesomeIcon icon={faBoxOpen} /> Products</Link></li>
              <li><Link to="/custom-orders" onClick={toggleMenu}><FontAwesomeIcon icon={faClipboardList} /> Custom Order</Link></li>
              <li><Link to="/blog" onClick={toggleMenu}><FontAwesomeIcon icon={faBlog} /> Posts</Link></li>
              <li><Link to="/contact" onClick={toggleMenu}><FontAwesomeIcon icon={faPhone} /> Contact Us</Link></li>
              <li><Link to="/about" onClick={toggleMenu}><FontAwesomeIcon icon={faInfoCircle} /> About Us</Link></li>
              <li className="nav-item">
                <Link to="/my-cart" className="nav-link cart-nav-link" onClick={toggleMenu}>
                  <FontAwesomeIcon
                    icon={faShoppingCart}
                    className={isLoadingCart && cartCount === 0 ? 'cart-icon-loading' : ''}
                  />
                  <span>Cart</span>
                  {isAuthenticated && cartCount > 0 && (
                    <span className="cart-badge">{cartCount}</span>
                  )}
                </Link>
              </li>
            </ul>
          </nav>

          {/* Cart Icon (visible on desktop) */}
          {/* <div className="cart-icon-container">
            <Link to="/my-cart" className="cart-icon-link">
              <FontAwesomeIcon icon={faShoppingCart} />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </Link>
          </div> */}

          {/* Profile Section - Show only when authenticated */}
          {isAuthenticated ? (
            <div className="profile-section" onClick={(e) => e.stopPropagation()}>
              <div className="profile-icon" onClick={toggleProfile}>
                {user.avatar ? (
                  <img src={resolveMediaUrl(user.avatar, logo)} alt="Profile" className="profile-img" />
                ) : (
                  <FontAwesomeIcon icon={faUser} />
                )}
              </div>

              {isProfileOpen && (
                <div className="profile-dropdown">
                  <div className="profile-info">
                    <img src={resolveMediaUrl(user.avatar, logo)} alt="Profile" className="profile-dropdown-img" />
                    <p>{user.first_name} {user.last_name}</p>
                  </div>
                  <ul className="profile-actions">
                    <li onClick={handleProfileClick}>Profile</li>
                    <li onClick={handleCartClick}>My Cart</li>
                    <li onClick={handleLogout}>Logout</li>
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <div className="login-section">
              <button className="login-btn" onClick={handleLoginClick}>
                <FontAwesomeIcon icon={faSignInAlt} /> Login
              </button>
            </div>
          )}
        </div>

        {/* Login Modal */}
        <LoginModal 
          isOpen={showLoginModal} 
          onClose={() => setShowLoginModal(false)}
        />
      </div>
    </header>
  );
};

Header.propTypes = {
  cartProducts: PropTypes.array,
};

export default Header;
