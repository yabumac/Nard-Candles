import { useId } from 'react';
import PropTypes from 'prop-types';
import './CandleArt.css';

/**
 * Monotone editorial candle sculpture illustration (SVG + subtle animated flame)
 * used across artisanal showcase frames instead of raw shapes or emojis.
 */
const CandleArt = ({
  variant = 'ribbed-pillar',
  size = 'md',
  className = '',
  lit = true,
}) => {
  const uid = useId().replace(/:/g, '');
  if (variant === 'botanical-sprig') {
    return (
      <svg
        className={`candle-art candle-art--sprig candle-art--${size} ${className}`}
        viewBox="0 0 80 120"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M40 112 C38 82, 42 46, 40 12"
          stroke="#8A5B3C"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M40 34 C24 28, 16 18, 14 8 C28 10, 36 20, 40 34 Z"
          fill="rgba(172, 128, 93, 0.22)"
          stroke="#8A5B3C"
          strokeWidth="1.4"
        />
        <path
          d="M40 54 C56 48, 64 38, 66 28 C52 30, 44 40, 40 54 Z"
          fill="rgba(172, 128, 93, 0.22)"
          stroke="#8A5B3C"
          strokeWidth="1.4"
        />
        <path
          d="M40 76 C22 70, 14 60, 12 48 C26 52, 35 62, 40 76 Z"
          fill="rgba(172, 128, 93, 0.18)"
          stroke="#8A5B3C"
          strokeWidth="1.4"
        />
        <path
          d="M40 94 C55 89, 62 80, 64 70 C52 72, 45 81, 40 94 Z"
          fill="rgba(172, 128, 93, 0.18)"
          stroke="#8A5B3C"
          strokeWidth="1.4"
        />
      </svg>
    );
  }

  if (variant === 'amber-jar') {
    return (
      <div className={`candle-art candle-art--${size} ${className}`} aria-hidden="true">
        <svg viewBox="0 0 120 170" fill="none" className="candle-art-svg">
          <defs>
            <radialGradient id={`jarHalo-${uid}`} cx="50%" cy="22%" r="45%">
              <stop offset="0%" stopColor="#f3be6b" stopOpacity="0.65" />
              <stop offset="60%" stopColor="#ac805d" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#ac805d" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`amberGlass-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7a4c2d" />
              <stop offset="32%" stopColor="#b07a52" />
              <stop offset="68%" stopColor="#8a5b3c" />
              <stop offset="100%" stopColor="#4f301d" />
            </linearGradient>
            <linearGradient id={`waxRim-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f5ede2" />
              <stop offset="100%" stopColor="#dfd0be" />
            </linearGradient>
            <linearGradient id={`flameOuter-${uid}`} x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#fff7d6" />
              <stop offset="55%" stopColor="#f4b252" />
              <stop offset="100%" stopColor="#b86b2b" />
            </linearGradient>
          </defs>

          {lit && (
            <>
              <circle cx="60" cy="34" r="32" fill={`url(#jarHalo-${uid})`} className="candle-halo" />
              <g className="candle-flame">
                <path
                  d="M60 12 C67 24, 68 35, 60 40 C52 35, 53 24, 60 12 Z"
                  fill={`url(#flameOuter-${uid})`}
                />
                <path
                  d="M60 22 C63 29, 63.5 35, 60 38 C56.5 35, 57 29, 60 22 Z"
                  fill="#fffdf5"
                />
              </g>
            </>
          )}

          {/* Wick */}
          <line x1="60" y1="39" x2="60" y2="54" stroke="#221b16" strokeWidth="2.2" strokeLinecap="round" />

          {/* Jar Rim & Wax Pool */}
          <ellipse cx="60" cy="56" rx="40" ry="9" fill="#5e3a23" stroke="#d8ccc1" strokeWidth="1" />
          <ellipse cx="60" cy="57" rx="35" ry="6.5" fill={`url(#waxRim-${uid})`} />

          {/* Amber Glass Body */}
          <path
            d="M20 56 L22 146 C22 154, 98 154, 98 146 L100 56 C96 63, 24 63, 20 56 Z"
            fill={`url(#amberGlass-${uid})`}
            opacity="0.95"
          />

          {/* Glass Highlight */}
          <path d="M29 66 L30 140" stroke="rgba(255, 245, 232, 0.36)" strokeWidth="3" strokeLinecap="round" />

          {/* Atelier Minimalist Label Plaque */}
          <rect
            x="34"
            y="84"
            width="52"
            height="42"
            rx="2"
            fill="#f8f5f1"
            stroke="#c7b7a8"
            strokeWidth="0.9"
          />
          <line x1="42" y1="98" x2="78" y2="98" stroke="#8a5b3c" strokeWidth="1.2" />
          <line x1="47" y1="106" x2="73" y2="106" stroke="#221b16" strokeWidth="1.6" />
          <line x1="51" y1="114" x2="69" y2="114" stroke="#ac805d" strokeWidth="1" />
        </svg>
      </div>
    );
  }

  const isBronze = variant === 'bronze-pillar';
  const bodyColors = isBronze
    ? ['#c39570', '#9e6f4c', '#744c30']
    : ['#faf5ee', '#e8dbcc', '#cab8a3'];
  const topColor = isBronze ? '#dfb998' : '#ffffff';

  return (
    <div className={`candle-art candle-art--${size} ${className}`} aria-hidden="true">
      <svg viewBox="0 0 110 190" fill="none" className="candle-art-svg">
        <defs>
          <radialGradient id={`halo-${variant}-${uid}`} cx="50%" cy="20%" r="45%">
            <stop offset="0%" stopColor="#f5c678" stopOpacity="0.6" />
            <stop offset="65%" stopColor="#ac805d" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#ac805d" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`pillar-${variant}-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={bodyColors[0]} />
            <stop offset="55%" stopColor={bodyColors[1]} />
            <stop offset="100%" stopColor={bodyColors[2]} />
          </linearGradient>
          <linearGradient id={`flame-${variant}-${uid}`} x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#fff8de" />
            <stop offset="55%" stopColor="#f2ae4c" />
            <stop offset="100%" stopColor="#b56526" />
          </linearGradient>
        </defs>

        {lit && (
          <>
            <circle cx="55" cy="30" r="30" fill={`url(#halo-${variant}-${uid})`} className="candle-halo" />
            <g className="candle-flame">
              <path
                d="M55 8 C62 21, 63 32, 55 37 C47 32, 48 21, 55 8 Z"
                fill={`url(#flame-${variant}-${uid})`}
              />
              <path
                d="M55 18 C58 25, 58.5 31, 55 35 C51.5 31, 52 25, 55 18 Z"
                fill="#fffdf5"
              />
            </g>
          </>
        )}

        {/* Wick */}
        <line x1="55" y1="36" x2="55" y2="52" stroke="#221b16" strokeWidth="2.2" strokeLinecap="round" />

        {/* Pillar Body */}
        <rect
          x="22"
          y="50"
          width="66"
          height="124"
          rx="10"
          fill={`url(#pillar-${variant}-${uid})`}
        />

        {/* Subtle Sculpted Fluting / Ribs */}
        <line x1="34" y1="58" x2="34" y2="168" stroke="rgba(255,255,255,0.28)" strokeWidth="2" />
        <line x1="48" y1="58" x2="48" y2="168" stroke="rgba(34,27,22,0.06)" strokeWidth="2" />
        <line x1="62" y1="58" x2="62" y2="168" stroke="rgba(34,27,22,0.07)" strokeWidth="2" />
        <line x1="76" y1="58" x2="76" y2="168" stroke="rgba(34,27,22,0.12)" strokeWidth="2" />

        {/* Top Wax Dish */}
        <ellipse cx="55" cy="51" rx="33" ry="7.5" fill={topColor} />
        <ellipse
          cx="55"
          cy="51.5"
          rx="26"
          ry="4.8"
          fill={isBronze ? '#a87752' : '#efe3d4'}
        />

        {/* Base Shadow */}
        <ellipse cx="55" cy="176" rx="36" ry="5" fill="rgba(34, 27, 22, 0.16)" />
      </svg>
    </div>
  );
};

CandleArt.propTypes = {
  variant: PropTypes.oneOf(['ribbed-pillar', 'bronze-pillar', 'amber-jar', 'botanical-sprig']),
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  className: PropTypes.string,
  lit: PropTypes.bool,
};

export default CandleArt;
