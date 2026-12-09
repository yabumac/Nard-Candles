// src/pages/MyCart.jsx
import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import CandleLoader from '../components/CandleLoader';
import LoginModal from '../components/auth/LoginModal';
import { motion, AnimatePresence } from 'framer-motion';
import { apiUrl, formatBirr, normalizeBirrPrice, notifyCartUpdated, parseJsonResponse } from '../config/api';
import './MyCart.css';

const MyCart = () => {
    const [cartItems, setCartItems] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [total, setTotal] = useState(0);
    const [checkoutStatus, setCheckoutStatus] = useState('');
    const [showProfileWarning, setShowProfileWarning] = useState(false);
    const [debugPayload, setDebugPayload] = useState(null);
    const [gatewayUrl, setGatewayUrl] = useState(null);
    const [isSubmittingPayment, setIsSubmittingPayment] = useState(false);
    const [checkoutPhone, setCheckoutPhone] = useState('');
    const [showLoginModal, setShowLoginModal] = useState(false);
    const autoPayTriggeredRef = useRef(false);
    const phoneInputRef = useRef(null);
    
    const { isAuthenticated, user, login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { 
            opacity: 1, 
            y: 0,
            transition: { duration: 0.6, ease: "easeOut" }
        },
        exit: { 
            opacity: 0, 
            y: -20,
            transition: { duration: 0.4 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: { 
            opacity: 1, 
            x: 0,
            transition: { duration: 0.5, ease: "easeOut" }
        },
        exit: { 
            opacity: 0, 
            x: 20,
            transition: { duration: 0.3 }
        }
    };

    // Fetch cart items when authenticated; exit loading immediately for guests
    useEffect(() => {
        if (isAuthenticated) {
            fetchCartItems();
        } else {
            setCartItems([]);
            setIsLoading(false);
        }
    }, [isAuthenticated]);

    // Pre-fill valid Ethiopian mobile if saved on profile
    useEffect(() => {
        if (user?.phone_number) {
            const normalized = String(user.phone_number).replace(/[\s\-().]+/g, '');
            if (/^(\+?251|0)[79]\d{8}$/.test(normalized)) {
                setCheckoutPhone(user.phone_number);
            }
        }
    }, [user]);

    // Check if we should proceed to payment automatically (when coming from Buy Now)
    useEffect(() => {
        if (location.state?.proceedToPayment && cartItems.length > 0 && !isLoading && !autoPayTriggeredRef.current) {
            autoPayTriggeredRef.current = true;
            navigate(location.pathname, { replace: true, state: {} });
            initiatePayment();
        }
    }, [location.state, location.pathname, cartItems.length, isLoading]);

    // Calculate total whenever cart items change
    useEffect(() => {
        calculateTotal();
    }, [cartItems]);

    const fetchCartItems = async () => {
        setIsLoading(true);
        try {
            console.log('Fetching cart items');
            const token = localStorage.getItem('token');
            const response = await fetch(apiUrl('api/cart'), {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            if (!response.ok) {
                throw new Error('Failed to fetch cart items');
            }
            const data = await response.json();
            const normalized = Array.isArray(data)
                ? data.map((item) => ({
                    ...item,
                    raw_price: parseFloat(item.price),
                    price: normalizeBirrPrice(item.price),
                }))
                : [];
            setCartItems(normalized);
            setError(null);
        } catch (err) {
            setError('Error loading cart: ' + err.message);
            console.error('Error fetching cart:', err);
        } finally {
            setIsLoading(false);
        }
    };

    const calculateTotal = () => {
        const sum = cartItems.reduce((acc, item) => {
            return acc + (parseFloat(item.price) * item.quantity);
        }, 0);
        setTotal(sum);
    };

    const updateQuantity = async (itemId, newQuantity) => {
        if (newQuantity < 1) return;
        
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(apiUrl('api/cart/update'), {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    item_id: itemId,
                    quantity: newQuantity
                })
            });
            
            if (!response.ok) {
                throw new Error('Failed to update quantity');
            }
            
            setCartItems(prevItems =>
                prevItems.map(item =>
                item.id === itemId ? { ...item, quantity: newQuantity } : item
                )
            );
            notifyCartUpdated();
        } catch (err) {
            setError('Error updating quantity: ' + err.message);
            console.error('Error updating quantity:', err);
        }
    };

    const removeItem = async (itemId) => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(apiUrl('api/cart/remove'), {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    item_id: itemId
                })
            });
            
            if (!response.ok) {
                throw new Error('Failed to remove item');
            }
            
            setCartItems(prevItems => prevItems.filter(item => item.id !== itemId));
            notifyCartUpdated();
        } catch (err) {
            setError('Error removing item: ' + err.message);
            console.error('Error removing item:', err);
        }
    };

    const clearCart = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(apiUrl('api/cart/clear'), {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            
            if (!response.ok) {
                throw new Error('Failed to clear cart');
            }
            
            setCartItems([]);
            notifyCartUpdated();
        } catch (err) {
            setError('Error clearing cart: ' + err.message);
            console.error('Error clearing cart:', err);
        }
    };

    // Validate user profile before payment
    const validateUserProfile = () => {
        if (!user) return false;
        
        // Check for valid email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!user.email || !emailRegex.test(user.email)) {
            setCheckoutStatus('Your email address is missing or invalid. Please update your profile.');
            setShowProfileWarning(true);
            return false;
        }
        
        return true;
    };
    
    const goToProfile = () => {
        navigate('/profile');
    };
    
    const normalizeEthiopianPhone = (value) => {
        const clean = String(value || '').replace(/[\s\-().]+/g, '');
        if (clean.startsWith('+251')) return `0${clean.slice(4)}`;
        if (clean.startsWith('251') && clean.length === 12) return `0${clean.slice(3)}`;
        return clean;
    };

    const isValidEthiopianPhone = (value) => /^0[79]\d{8}$/.test(normalizeEthiopianPhone(value));

    const initiatePayment = async () => {
        if (cartItems.length === 0) {
            setCheckoutStatus('Your cart is empty');
            return;
        }
        
        // First validate user profile
        if (!validateUserProfile()) {
            return;
        }

        setCheckoutStatus('Preparing your order...');
        setGatewayUrl(null);
        setShowProfileWarning(false);
        setDebugPayload(null); // Reset any previous debug data
        setIsSubmittingPayment(true);
        
        try {
            const token = localStorage.getItem('token');
            logDebug('payment', { action: 'start', token_exists: !!token });

            // Upgrade any legacy <100 server cart items (e.g. 15.99 -> 1500) before initiating Chapa
            const legacyItems = cartItems.filter((item) => Number.isFinite(item.raw_price) && item.raw_price > 0 && item.raw_price < 100);
            if (legacyItems.length > 0) {
                for (const item of legacyItems) {
                    const updatedPrice = normalizeBirrPrice(item.raw_price);
                    await fetch(apiUrl('api/cart/remove'), {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${token}`
                        },
                        body: JSON.stringify({ item_id: item.id })
                    });
                    await fetch(apiUrl('api/cart/add'), {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${token}`
                        },
                        body: JSON.stringify({
                            product_id: item.product_id || item.id,
                            product_name: item.product_name,
                            price: updatedPrice,
                            quantity: item.quantity
                        })
                    });
                }
                notifyCartUpdated();
            }

            // If user entered an Ethiopian phone at checkout, save it on profile so Chapa always accepts it
            const normalizedCheckoutPhone = checkoutPhone.trim() ? normalizeEthiopianPhone(checkoutPhone) : '';
            if (isValidEthiopianPhone(normalizedCheckoutPhone) && normalizeEthiopianPhone(user?.phone_number) !== normalizedCheckoutPhone) {
                try {
                    const profRes = await fetch(apiUrl('api/user/update-profile'), {
                        method: 'POST',
                        headers: {
                            'Accept': 'application/json',
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${token}`
                        },
                        body: JSON.stringify({
                            first_name: user?.first_name || 'Nard',
                            last_name: user?.last_name || 'Customer',
                            email: user?.email,
                            phone_number: normalizedCheckoutPhone,
                        })
                    });
                    if (profRes.ok) {
                        const profData = await parseJsonResponse(profRes);
                        if (profData.user) {
                            login({ ...user, ...profData.user }, token);
                        }
                    }
                } catch (profErr) {
                    console.warn('Could not sync checkout phone to profile:', profErr);
                }
            }
            
            // Create request configuration to log
            const requestConfig = {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                }
            };
            
            // Save debug data to display
            const userInfo = {
                first_name: user?.first_name || 'Missing',
                last_name: user?.last_name || 'Missing',
                email: user?.email || 'Missing',
                phone_number: normalizedCheckoutPhone || user?.phone_number || 'Optional'
            };
            
            setDebugPayload({
                requestInfo: {
                    url: apiUrl('api/initiate-payment'),
                    ...requestConfig
                },
                userInfo
            });
            
            const response = await fetch(apiUrl('api/initiate-payment'), {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    ...(normalizedCheckoutPhone ? { phone_number: normalizedCheckoutPhone } : {})
                })
            });
            
            const data = await parseJsonResponse(response);
            logDebug('payment', { action: 'response', status: response.status, data });
            
            // Update debug data with server response
            setDebugPayload(prev => ({
                ...prev,
                serverResponse: data
            }));
            
            if (response.ok && data.success) {
                localStorage.setItem('last_payment_tx_ref', data.tx_ref);
                localStorage.setItem('current_tx_ref', data.tx_ref);

                if (data.demo_mode || !data.payment_url) {
                    setCheckoutStatus(data.message || 'Order confirmed! Redirecting to your order receipt...');
                    setCartItems([]);
                    notifyCartUpdated();
                    setTimeout(() => {
                        navigate('/my-orders');
                    }, 900);
                    return;
                }

                const paymentUrl = data.payment_url;
                setGatewayUrl(paymentUrl);
                if (data.cart_cleared) {
                    setCartItems([]);
                    notifyCartUpdated();
                }

                const paymentTab = window.open(paymentUrl, '_blank');
                if (!paymentTab || paymentTab.closed || typeof paymentTab.closed === 'undefined') {
                    setCheckoutStatus('Your checkout session is ready. Continue to the Chapa payment gateway below:');
                } else {
                    setCheckoutStatus('Chapa checkout opened in a new tab. You can also open it or check your order status below.');
                }
            } else {
                const detailMsg = typeof data?.details?.message === 'string' ? data.details.message : '';
                const combinedMsg = detailMsg || data.error || 'Payment initialization failed.';
                if (combinedMsg.toLowerCase().includes('phone')) {
                    setCheckoutStatus('Please enter a valid Ethiopian mobile number above (e.g. 0911223344) and click Proceed to Payment.');
                    phoneInputRef.current?.focus();
                } else {
                    setCheckoutStatus(`Payment failed: ${combinedMsg}`);
                }
                
                // If we need to redirect to profile, show warning
                if (data.redirect_to_profile) {
                    setShowProfileWarning(true);
                }
            }
        } catch (err) {
            logDebug('payment', { action: 'error', message: err.message });
            setCheckoutStatus(`Error: ${err.message}`);
        } finally {
            setIsSubmittingPayment(false);
        }
    };

    if (isLoading) {
        return (
            <motion.div 
                className="cart-container"
                initial="hidden"
                animate="visible"
                exit="exit"
                variants={containerVariants}
            >
                <CandleLoader label="Lighting your shopping bag..." />
            </motion.div>
        );
    }

    if (!isAuthenticated) {
        return (
            <motion.div
                className="cart-container"
                initial="hidden"
                animate="visible"
                exit="exit"
                variants={containerVariants}
            >
                <h1>My Shopping Cart</h1>
                <div className="empty-cart">
                    <p>Sign in to view your shopping bag and complete checkout.</p>
                    <button
                        type="button"
                        className="btn-primary"
                        onClick={() => setShowLoginModal(true)}
                    >
                        Sign In
                    </button>
                </div>
                <LoginModal
                    isOpen={showLoginModal}
                    onClose={() => setShowLoginModal(false)}
                />
            </motion.div>
        );
    }

    return (
        <motion.div 
            className="cart-container"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={containerVariants}
        >
            <h1>My Shopping Cart</h1>
            
            {error && (
                <motion.div 
                    className="error-message"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                >
                    {error}
                </motion.div>
            )}
            
            <AnimatePresence mode="wait">
            {cartItems.length === 0 ? (
                    <motion.div 
                        className="empty-cart"
                        key="empty"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                    >
                    <p>Your cart is empty</p>
                    <Link to="/products" className="btn btn-primary">Continue Shopping</Link>
                    </motion.div>
            ) : (
                    <motion.div
                        key="cart"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                    >
                    <div className="cart-items">
                            <AnimatePresence>
                        {cartItems.map((item) => (
                                    <motion.div 
                                        key={item.id} 
                                        className="cart-item"
                                        variants={itemVariants}
                                        initial="hidden"
                                        animate="visible"
                                        exit="exit"
                                        layout
                                    >
                                <div className="cart-item-details">
                                    <h3>{item.product_name}</h3>
                                    <p className="price">{formatBirr(item.price)}</p>
                                </div>
                                <div className="cart-item-actions">
                                    <div className="quantity-control">
                                        <button 
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                            disabled={item.quantity <= 1}
                                        >
                                            -
                                        </button>
                                        <span>{item.quantity}</span>
                                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                                            +
                                        </button>
                                    </div>
                                    <p className="item-total">
                                        {formatBirr(parseFloat(item.price) * item.quantity)}
                                    </p>
                                    <button 
                                        className="remove-btn"
                                        onClick={() => removeItem(item.id)}
                                    >
                                        Remove
                                    </button>
                                </div>
                                    </motion.div>
                        ))}
                            </AnimatePresence>
                    </div>
                    
                        <motion.div 
                            className="cart-summary"
                            variants={containerVariants}
                        >
                        <div className="cart-total">
                            <span>Total:</span>
                            <span>{formatBirr(total)}</span>
                        </div>
                        
                        <div className="cart-phone-field">
                            <label htmlFor="checkout-phone">Ethiopian Mobile / Telebirr (e.g. 0911223344)</label>
                            <input
                                ref={phoneInputRef}
                                id="checkout-phone"
                                type="tel"
                                value={checkoutPhone}
                                onChange={(e) => setCheckoutPhone(e.target.value)}
                                placeholder="09xxxxxxxx or 07xxxxxxxx"
                                className="cart-phone-input"
                            />
                        </div>

                        <div className="cart-actions">
                            <button className="clear-btn" onClick={clearCart} disabled={isSubmittingPayment}>
                                Clear Cart
                            </button>
                            <button className="checkout-btn" onClick={initiatePayment} disabled={isSubmittingPayment}>
                                {isSubmittingPayment ? 'Processing Payment...' : 'Proceed to Payment'}
                            </button>
                        </div>

                        {isSubmittingPayment && (
                            <CandleLoader size="sm" compact label="Connecting to Chapa gateway..." />
                        )}
                        
                            <AnimatePresence>
                        {checkoutStatus && (
                                    <motion.div 
                                        className="checkout-status"
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 10 }}
                                    >
                                <p className="checkout-status-text">{checkoutStatus}</p>
                                {gatewayUrl && (
                                    <div className="gateway-actions">
                                        <a
                                            href={gatewayUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="gateway-link-btn"
                                        >
                                            Open Payment Gateway
                                        </a>
                                        <a
                                            href={gatewayUrl}
                                            className="gateway-link-secondary"
                                        >
                                            Continue in This Tab
                                        </a>
                                    </div>
                                )}
                                {gatewayUrl && (
                                    <div className="order-link">
                                        <Link to="/my-orders">View My Orders</Link>
                                    </div>
                                )}
                                    </motion.div>
                        )}
                        
                        {showProfileWarning && (
                                    <motion.div 
                                        className="profile-warning"
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 10 }}
                                    >
                                <p>Your profile information is incomplete or invalid.</p>
                                <button onClick={goToProfile} className="update-profile-btn">
                                    Update Profile
                                </button>
                                    </motion.div>
                        )}
                            </AnimatePresence>
                        </motion.div>
                    </motion.div>
            )}
            </AnimatePresence>
            
            <motion.div 
                className="cart-footer"
                variants={containerVariants}
            >
                <Link to="/my-orders" className="view-orders-link">View My Order History</Link>
            </motion.div>
            
            {/* Replace this debug payload display with PaymentDebug component */}
            {/* {debugPayload && debugPayload.serverResponse && (
                <PaymentDebug 
                    payload={debugPayload.serverResponse.debug_info?.payload}
                    response={debugPayload.serverResponse}
                />
            )} */}
            
            {/* Debug Section - Remove in production */}
            {/* <div className="debug-section">
                ... (all debug section JSX removed) ...
            </div> */}
        </motion.div>
    );
};

// Add a utility function to log debug information
function logDebug(category, data) {
    const logs = JSON.parse(localStorage.getItem('debugLogs') || '[]');
    logs.push({
        timestamp: new Date().toISOString(),
        category,
        data
    });
    localStorage.setItem('debugLogs', JSON.stringify(logs));
    console.log(`[DEBUG:${category}]`, data);
}

export default MyCart;
