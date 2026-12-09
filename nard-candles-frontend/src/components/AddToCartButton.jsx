// src/components/AddToCartButton.jsx
import { useState, useCallback, memo } from 'react';
import PropTypes from 'prop-types';
import { useAuth } from '../context/AuthContext';
import './AddToCartButton.css';
import LoginModal from './auth/LoginModal';
import { apiUrl, normalizeBirrPrice, notifyCartUpdated } from '../config/api';

const AddToCartButton = memo(({ product }) => {
    const [isAdding, setIsAdding] = useState(false);
    const [justAdded, setJustAdded] = useState(false);
    const [message, setMessage] = useState(null);
    const [showLoginModal, setShowLoginModal] = useState(false);
    
    const { isAuthenticated } = useAuth();

    const handleAddToCart = useCallback(async (e) => {
        if (e) e.stopPropagation();

        if (!isAuthenticated) {
            setShowLoginModal(true);
            return;
        }
        
        setIsAdding(true);
        setMessage(null);
        
        try {
            const response = await fetch(apiUrl('api/cart/add'), {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`,
                },
                body: JSON.stringify({
                    product_id: product.id,
                    product_name: product.name,
                    price: normalizeBirrPrice(product.price),
                    quantity: 1
                })
            });

            if (!response.ok) {
                throw new Error('Failed to add to cart');
            }

            notifyCartUpdated();
            setJustAdded(true);
            setMessage({ type: 'success', text: 'Added to cart!' });
            setTimeout(() => setJustAdded(false), 1800);
            setTimeout(() => setMessage(null), 2400);
        } catch (error) {
            console.error('Error:', error);
            setMessage({ type: 'error', text: 'Failed to add to cart. Please try again.' });
        } finally {
            setIsAdding(false);
        }
    }, [isAuthenticated, product]);

    const handleLoginSuccess = useCallback(() => {
        setMessage({ type: 'success', text: 'Login successful! You can now add items to cart.' });
        setTimeout(() => setMessage(null), 3000);
    }, []);

    return (
        <div className="add-to-cart-container" onClick={(e) => e.stopPropagation()}>
            <button 
                type="button"
                className={`add-to-cart-button ${justAdded ? 'is-added' : ''}`}
                onClick={handleAddToCart}
                disabled={isAdding}
            >
                {isAdding ? 'Adding...' : justAdded ? 'Added' : 'Add to Cart'}
            </button>
            
            {message && (
                <div className={`cart-message ${message.type}`}>
                    {message.text}
                </div>
            )}
            
            <LoginModal 
                isOpen={showLoginModal}
                onClose={() => setShowLoginModal(false)}
                showMessage={handleLoginSuccess}
            />
        </div>
    );
});

AddToCartButton.propTypes = {
    product: PropTypes.shape({
        id: PropTypes.number,
        name: PropTypes.string.isRequired,
        price: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired
    }).isRequired
};

export default AddToCartButton;
