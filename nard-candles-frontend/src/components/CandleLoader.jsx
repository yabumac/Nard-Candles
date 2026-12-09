import PropTypes from 'prop-types';
import './CandleLoader.css';

/**
 * Optimized GPU-composited luxury candle loading indicator used across storefront routes.
 */
const CandleLoader = ({
  label = 'Warming the atelier...',
  size = 'md',
  compact = false,
}) => {
  return (
    <div
      className={`candle-loader candle-loader--${size} ${compact ? 'candle-loader--compact' : ''}`}
      role="status"
      aria-live="polite"
    >
      <div className="candle-loader__stage" aria-hidden="true">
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
        <span className="candle-loader__base-shadow" />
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
