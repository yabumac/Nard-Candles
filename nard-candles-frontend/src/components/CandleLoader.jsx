import { useId } from 'react';
import PropTypes from 'prop-types';
import './CandleLoader.css';

/**
 * Optimized GPU-composited luxury candle + orbital spiral loader used across storefront routes.
 */
const CandleLoader = ({
  label = 'Warming the atelier...',
  size = 'md',
  compact = false,
}) => {
  const uid = useId().replace(/:/g, '');

  return (
    <div
      className={`candle-loader candle-loader--${size} ${compact ? 'candle-loader--compact' : ''}`}
      role="status"
      aria-live="polite"
    >
      <div className="candle-loader__stage" aria-hidden="true">
        <svg className="candle-loader__rings" viewBox="0 0 100 100" fill="none">
          <defs>
            <linearGradient id={`spiralOuter-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f3be6b" />
              <stop offset="55%" stopColor="#ac805d" />
              <stop offset="100%" stopColor="#8a5b3c" stopOpacity="0.12" />
            </linearGradient>
            <linearGradient id={`spiralInner-${uid}`} x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#8a5b3c" />
              <stop offset="100%" stopColor="#f1ae49" stopOpacity="0.08" />
            </linearGradient>
          </defs>

          <circle
            cx="50"
            cy="50"
            r="44"
            stroke="rgba(172, 128, 93, 0.16)"
            strokeWidth="2.5"
          />
          <circle
            className="candle-loader__spiral-outer"
            cx="50"
            cy="50"
            r="44"
            stroke={`url(#spiralOuter-${uid})`}
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="168 108"
          />
          <circle
            className="candle-loader__spiral-inner"
            cx="50"
            cy="50"
            r="36"
            stroke={`url(#spiralInner-${uid})`}
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="105 121"
          />
        </svg>

        <div className="candle-loader__candle">
          <span className="candle-loader__aura" />
          <span className="candle-loader__flame-wrap">
            <span className="candle-loader__flame-outer" />
            <span className="candle-loader__flame-core" />
          </span>
          <span className="candle-loader__wick" />
          <span className="candle-loader__wax-rim" />
          <span className="candle-loader__vessel">
            <span className="candle-loader__vessel-sheen" />
          </span>
        </div>
      </div>
      {label && <p className="candle-loader__label">{label}</p>}
    </div>
  );
};

CandleLoader.propTypes = {
  label: PropTypes.string,
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  compact: PropTypes.bool,
};

export default CandleLoader;
