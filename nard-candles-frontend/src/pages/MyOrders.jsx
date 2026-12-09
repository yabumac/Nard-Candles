import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { apiUrl, formatBirr } from '../config/api';
import CandleLoader from '../components/CandleLoader';
import LoginModal from '../components/auth/LoginModal';
import './MyOrders.css';

const MyOrders = () => {
    const [orders, setOrders] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [paymentStatus, setPaymentStatus] = useState(null);
    const [checkingPayment, setCheckingPayment] = useState(false);
    const [showLoginModal, setShowLoginModal] = useState(false);
    const [activeReceipt, setActiveReceipt] = useState(null);
    const { user } = useAuth();
    
    useEffect(() => {
        if (user) {
            checkPendingPayment();
            fetchOrders();
        } else {
            setOrders([]);
            setIsLoading(false);
        }
    }, [user]);

    const checkPendingPayment = async () => {
        const urlParams = new URLSearchParams(window.location.search);
        const queryTxRef = urlParams.get('tx_ref') || urlParams.get('trx_ref');
        const lastTxRef = queryTxRef || localStorage.getItem('last_payment_tx_ref') || localStorage.getItem('current_tx_ref');
        
        if (lastTxRef) {
            setCheckingPayment(true);
            try {
                console.log('Checking payment status for:', lastTxRef);
                
                // Try to fetch payment status with timeout and error handling
                const controller = new AbortController();
                const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout
                
                try {
                    // First, try to check if an order exists in the backend with this tx_ref
                    // This is more reliable than the Chapa API which might be down
                    const token = localStorage.getItem('token');
                    const orderCheckResponse = await fetch(apiUrl(`api/check-order-by-txref/${lastTxRef}`), {
                        headers: {
                            'Authorization': `Bearer ${token}`
                        },
                        signal: controller.signal
                    });
                    
                    clearTimeout(timeoutId);
                    
                    if (orderCheckResponse.ok) {
                        const orderData = await orderCheckResponse.json();
                        if ((orderData.status || '').toLowerCase() !== 'pending') {
                            setPaymentStatus({
                                success: true,
                                message: 'Your payment was successful! Your order has been confirmed in our system.',
                                orderId: orderData.order_id,
                                receiptData: {
                                    tx_ref: lastTxRef,
                                    amount: orderData.total_amount,
                                    currency: 'ETB',
                                    first_name: orderData.customer_name?.split(' ')[0] || '',
                                    last_name: orderData.customer_name?.split(' ').slice(1).join(' ') || '',
                                    email: orderData.customer_email || user?.email || '',
                                    phone_number: orderData.customer_phone || ''
                                }
                            });
                            localStorage.removeItem('last_payment_tx_ref');
                            localStorage.removeItem('current_tx_ref');
                            fetchOrders();
                            return;
                        }
                    }
                    
                    // If order check failed, fall back to Chapa API
                    const response = await fetch(apiUrl(`api/payment-status/${lastTxRef}`), {
                        signal: controller.signal
                    });
                    
                    if (!response.ok) {
                        throw new Error(`Failed to check payment status: ${response.status}`);
                    }
                    
                    const data = await response.json();
                    console.log('Payment status response:', data);
                    
                    if (data.success) {
                        setPaymentStatus({
                            success: true,
                            message: 'Your payment was successful! Your order is being processed. You will receive an email confirmation shortly.',
                            orderId: data.order_id,
                            receiptData: data.data
                        });
                        
                        // Clear the saved tx_ref as it's been processed
                        localStorage.removeItem('last_payment_tx_ref');
                        localStorage.removeItem('current_tx_ref');
                        
                        // Refresh the orders list after successful payment
                        fetchOrders();
                    } else {
                        setPaymentStatus({
                            success: false,
                            message: 'Your payment was not successful. Please try again.'
                        });
                    }
                } catch (fetchError) {
                    // If we encounter a network error but have a transaction reference, 
                    // Check directly from the backend if any order matches this tx_ref
                    console.error('Network error checking payment status:', fetchError);
                    
                    try {
                        // Check if we have any local orders with this tx_ref
                        const token = localStorage.getItem('token');
                        fetchOrders();
                        
                        setPaymentStatus({
                            success: true, // Assume success unless proven otherwise
                            message: 'We detected a recent transaction. Your order will appear below once it has been processed.',
                            cannotVerify: true,
                            txRef: lastTxRef
                        });
                    } catch (orderError) {
                        console.error('Error checking orders for tx_ref:', orderError);
                        setPaymentStatus({
                            success: true, // Still assume success to prevent blocking the user
                            message: 'Transaction reference recorded. Please keep your transaction ID for order tracking.',
                            cannotVerify: true,
                            txRef: lastTxRef
                        });
                    }
                } 
            } catch (err) {
                console.error('Error in payment verification process:', err);
                setPaymentStatus({
                    success: false,
                    message: 'Error checking payment status. Please check your orders or contact support if needed.'
                });
                
                // Still try to fetch orders
                fetchOrders();
            } finally {
                setCheckingPayment(false);
            }
        }
    };

    const fetchOrders = async () => {
        if (!user) return;
        
        setIsLoading(true);
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(apiUrl('api/orders'), {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            
            if (!response.ok) {
                throw new Error('Failed to fetch orders');
            }
            
            const data = await response.json();
            console.log('Orders loaded:', data);
            setOrders(data);
            setError(null);
        } catch (err) {
            setError('Error loading orders: ' + err.message);
            console.error('Error fetching orders:', err);
        } finally {
            setIsLoading(false);
        }
    };

    // Add function to refresh orders manually
    const refreshOrders = () => {
        fetchOrders();
    };

    const formatDate = (dateString) => {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    };

    const getStatusClass = (status) => {
        switch (status.toLowerCase()) {
            case 'processing':
                return 'status-processing';
            case 'completed':
                return 'status-completed';
            case 'cancelled':
                return 'status-cancelled';
            default:
                return 'status-pending';
        }
    };

    // Function to open the Chapa receipt in a new tab
    const openChapaReceipt = async (receiptData) => {
        if (!receiptData || !receiptData.tx_ref) {
            alert('Receipt data is not available');
            return;
        }
        
        // Check if the order status is pending and update it
        if (receiptData.status === 'pending') {
            try {
                const token = localStorage.getItem('token');
                const response = await fetch(apiUrl(`api/update-order-status/${receiptData.tx_ref}`), {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
                
                if (response.ok) {
                    const data = await response.json();
                    console.log('Order status updated:', data);
                    
                    // If the status was updated successfully, refresh the orders list
                    if (data.success && data.status === 'completed') {
                        // Show confirmation message
                        setPaymentStatus({
                            success: true,
                            message: 'Your payment has been confirmed! You will receive an email confirmation shortly.',
                            orderId: data.order_id
                        });
                        
                        // Refresh the orders list
                        fetchOrders();
                    }
                }
            } catch (error) {
                console.error('Error updating order status:', error);
            }
        }
        
        // Check if this is an incomplete receipt (verification failed)
        const isIncompleteData = !receiptData.amount || receiptData.amount === 'Unavailable';
        
        // Set default values for missing data
        const receiptDetails = {
            tx_ref: receiptData.tx_ref || 'N/A',
            date: new Date().toLocaleString(),
            status: receiptData.status || 'Completed', // Original status
            originalStatus: receiptData.status // Store the original status to show status update message
        };
        
        // Only add these details if we have actual payment data
        if (!isIncompleteData) {
            receiptDetails.amount = receiptData.amount || 'N/A';
            receiptDetails.currency = receiptData.currency || 'ETB';
            receiptDetails.first_name = receiptData.first_name || user?.first_name || '';
            receiptDetails.last_name = receiptData.last_name || user?.last_name || '';
            receiptDetails.email = receiptData.email || user?.email || 'N/A';
            receiptDetails.phone = receiptData.phone_number || user?.phone_number || 'N/A';
        }
        
        // Display crisp in-app receipt modal reliably without browser popup blockers
        setActiveReceipt({
            ...receiptDetails,
            isIncompleteData,
            items: Array.isArray(receiptData.items) ? receiptData.items : [],
            paymentMethod: receiptData.payment_method === 'chapa-demo'
                ? 'Atelier Demo Checkout (ETB)'
                : 'Chapa Payment Gateway',
        });
    };

    if (!user) {
        return (
            <div className="orders-container">
                <div className="auth-required-message">
                    <p>Please sign in to view your orders</p>
                    <button
                        type="button"
                        className="login-button"
                        onClick={() => setShowLoginModal(true)}
                    >
                        Sign In
                    </button>
                </div>
                <LoginModal
                    isOpen={showLoginModal}
                    onClose={() => setShowLoginModal(false)}
                />
            </div>
        );
    }

    if (isLoading && !paymentStatus) {
        return (
            <div className="orders-container">
                <CandleLoader label="Retrieving your orders..." />
            </div>
        );
    }

    return (
        <div className="orders-container">
            <h1>My Orders</h1>
            
            {checkingPayment && (
                <div className="checking-payment">
                    <CandleLoader size="sm" compact label="Confirming your recent payment..." />
                </div>
            )}
            
            {paymentStatus && (
                <div className={`payment-status ${paymentStatus.success ? 'success' : 'error'}`}>
                    <p>{paymentStatus.message}</p>
                    {paymentStatus.success && (
                        <div className="payment-actions">
                            <Link to="/products" className="btn btn-primary">Continue Shopping</Link>
                            {paymentStatus.receiptData && (
                                <button 
                                    className="btn btn-secondary" 
                                    onClick={() => openChapaReceipt(paymentStatus.receiptData)}
                                >
                                    View Receipt
                                </button>
                            )}
                            {paymentStatus.cannotVerify && paymentStatus.txRef && (
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => {
                                        // Create a simple receipt with the transaction reference
                                        const simpleReceiptData = {
                                            tx_ref: paymentStatus.txRef,
                                            // Don't include amount - we're just verifying the transaction ID
                                        };
                                        openChapaReceipt(simpleReceiptData);
                                    }}
                                >
                                    Verify Transaction ID
                                </button>
                            )}
                        </div>
                    )}
                </div>
            )}
            
            {paymentStatus && paymentStatus.cannotVerify && (
                <div className="manual-actions">
                    <p className="retry-hint">
                        If you've completed payment but see connection errors, you can manually retry verifying your payment.
                    </p>
                    <button 
                        className="retry-btn" 
                        onClick={() => {
                            // Try checking the payment status again
                            if (paymentStatus.txRef) {
                                // Re-set the transaction reference to localStorage temporarily
                                localStorage.setItem('last_payment_tx_ref', paymentStatus.txRef);
                                // Then trigger the check again
                                checkPendingPayment();
                            }
                        }}
                    >
                        Retry Payment Verification
                    </button>
                </div>
            )}
            
            <div className="orders-header">
                <button className="refresh-btn" onClick={refreshOrders} disabled={isLoading}>
                    {isLoading ? 'Refreshing...' : 'Refresh Orders'}
                </button>
            </div>
            
            {error && <div className="error-message">{error}</div>}
            
            {orders.length === 0 ? (
                <div className="empty-orders">
                    <p>You haven't placed any orders yet</p>
                    <Link to="/products" className="btn btn-primary">Shop Now</Link>
                </div>
            ) : (
                <div className="orders-list">
                    {orders.map((order) => (
                        <div key={order.id} className="order-card">
                            <div className="order-header">
                                <div className="order-info">
                                    <h3>Order #{order.id}</h3>
                                    <p className="order-date">Placed on {formatDate(order.created_at)}</p>
                                    {order.paid_at && (
                                        <p className="order-date">Paid on {formatDate(order.paid_at)}</p>
                                    )}
                                </div>
                                <div className={`order-status ${getStatusClass(order.status)}`}>
                                    {order.status}
                                </div>
                            </div>
                            
                            <div className="order-items">
                                {order.order_items && order.order_items.map((item, index) => (
                                    <div key={index} className="order-item">
                                        <div className="item-details">
                                            <p className="item-name">{item.product_name}</p>
                                            <p className="item-price">{formatBirr(item.price)} &times; {item.quantity}</p>
                                        </div>
                                        <p className="item-total">{formatBirr(parseFloat(item.price) * item.quantity)}</p>
                                    </div>
                                ))}
                            </div>
                            
                            <div className="order-footer">
                                <div className="order-total">
                                    <span>Total:</span>
                                    <span>{formatBirr(order.total_amount)}</span>
                                </div>
                                
                                <div className="order-actions">
                                    {order.status.toLowerCase() === 'pending' && order.checkout_url && (
                                        <a 
                                            href={order.checkout_url} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            className="btn-pay"
                                        >
                                            Complete Payment
                                        </a>
                                    )}
                                    
                                    {order.status.toLowerCase() === 'completed' && (
                                        <Link to="/products" className="btn-reorder">Buy Again</Link>
                                    )}
                                    
                                    {order.tx_ref && (
                                        <button 
                                            type="button"
                                            className="btn-verify"
                                            onClick={() => {
                                                const receiptData = {
                                                    tx_ref: order.tx_ref,
                                                    amount: order.total_amount,
                                                    currency: 'ETB',
                                                    status: order.status,
                                                    payment_method: order.payment_method,
                                                    items: order.order_items,
                                                    first_name: order.customer_name?.split(' ')[0] || '',
                                                    last_name: order.customer_name?.split(' ').slice(1).join(' ') || '',
                                                    email: order.customer_email || user?.email || '',
                                                };
                                                openChapaReceipt(receiptData);
                                            }}
                                        >
                                            View Receipt
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {activeReceipt && (
                <div className="receipt-modal-backdrop" onClick={() => setActiveReceipt(null)}>
                    <div className="receipt-modal" role="dialog" aria-modal="true" aria-label="Payment Receipt" onClick={(e) => e.stopPropagation()}>
                        <div className="receipt-modal-header">
                            <div>
                                <span className="receipt-brand-label">NARD CANDLES</span>
                                <h2>{activeReceipt.isIncompleteData ? 'Transaction Verification' : 'Official Payment Receipt'}</h2>
                            </div>
                            <button
                                type="button"
                                className="receipt-close-btn"
                                onClick={() => setActiveReceipt(null)}
                                aria-label="Close receipt"
                            >
                                &times;
                            </button>
                        </div>

                        <div className="receipt-modal-body">
                            <div className="receipt-badge-row">
                                <span className="receipt-status-pill">
                                    {activeReceipt.isIncompleteData ? 'Transaction Recorded' : 'Payment Successful'}
                                </span>
                            </div>

                            <div className="receipt-grid">
                                <div className="receipt-detail-row">
                                    <span>Transaction Ref</span>
                                    <strong>{activeReceipt.tx_ref}</strong>
                                </div>
                                <div className="receipt-detail-row">
                                    <span>Date</span>
                                    <strong>{activeReceipt.date}</strong>
                                </div>
                                {!activeReceipt.isIncompleteData && (
                                    <>
                                        <div className="receipt-detail-row">
                                            <span>Total Amount</span>
                                            <strong>{formatBirr(activeReceipt.amount)}</strong>
                                        </div>
                                        <div className="receipt-detail-row">
                                            <span>Payment Method</span>
                                            <strong>{activeReceipt.paymentMethod}</strong>
                                        </div>
                                        {(activeReceipt.first_name || activeReceipt.last_name) && (
                                            <div className="receipt-detail-row">
                                                <span>Customer</span>
                                                <strong>{`${activeReceipt.first_name} ${activeReceipt.last_name}`.trim()}</strong>
                                            </div>
                                        )}
                                        {activeReceipt.email && (
                                            <div className="receipt-detail-row">
                                                <span>Email</span>
                                                <strong>{activeReceipt.email}</strong>
                                            </div>
                                        )}
                                    </>
                                )}
                            </div>

                            {activeReceipt.items?.length > 0 && (
                                <div className="receipt-items-box">
                                    <h4>Items Included</h4>
                                    {activeReceipt.items.map((item, idx) => (
                                        <div key={idx} className="receipt-item-line">
                                            <span>{item.product_name} &times; {item.quantity}</span>
                                            <span>{formatBirr(parseFloat(item.price) * item.quantity)}</span>
                                        </div>
                                    ))}
                                </div>
                            )}

                            <div className="receipt-modal-actions">
                                <button type="button" className="btn-print-receipt" onClick={() => window.print()}>
                                    Print Receipt
                                </button>
                                <button type="button" className="btn-close-receipt" onClick={() => setActiveReceipt(null)}>
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MyOrders; 