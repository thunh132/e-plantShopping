import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from '../store/CartSlice';

export default function CartItem({ onContinueShopping }) {
    const cartItems = useSelector(state => state.cart.items);
    const dispatch = useDispatch();

    const calculateTotalAmount = () => {
        return cartItems.reduce((total, item) => total + (item.cost * item.quantity), 0);
    };

    return (
        <div style={{ padding: '20px', backgroundColor: '#f4f4f9', minHeight: '100vh' }}>
            <h2 style={{ textAlign: 'center', color: '#2e7d32' }}>Your Shopping Cart</h2>
            <h3 style={{ textAlign: 'center', margin: '10px 0' }}>Total Amount: ${calculateTotalAmount()}</h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxWidt: '600px', margin: '20px auto' }}>
                {cartItems.length === 0 ? (
                    <p style={{ textAlign: 'center' }}>Your cart is empty.</p>
                ) : (
                    cartItems.map((item, idx) => (
                        <div key={idx} style={{ display: 'flex', gap: '20px', border: '1px solid #ddd', padding: '15px', borderRadius: '8px', alignItems: 'center', backgroundColor: '#fff', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                            <img src={item.image} alt={item.name} style={{ width: '90px', height: '90px', objectFit: 'cover', borderRadius: '4px' }} />
                            <div style={{ flex: 1 }}>
                                <h4 style={{ margin: '0 0 5px 0', color: '#333' }}>{item.name}</h4>
                                <p style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#666' }}>Unit Price: ${item.cost} | Subtotal: ${item.cost * item.quantity}</p>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <button onClick={() => dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }))} style={{ padding: '2px 8px' }}>-</button>
                                    <span style={{ fontWeight: 'bold' }}>{item.quantity}</span>
                                    <button onClick={() => dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }))} style={{ padding: '2px 8px' }}>+</button>
                                    <button onClick={() => dispatch(removeItem(item.name))} style={{ marginLeft: 'auto', color: '#d32f2f', border: 'none', background: 'none', cursor: 'pointer', fontWeight: 'bold' }}>Delete</button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginTop: '30px' }}>
                <button onClick={onContinueShopping} style={{ padding: '10px 20px', background: '#4caf50', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>Continue Shopping</button>
                <button onClick={() => alert('Coming Soon!')} style={{ padding: '10px 20px', background: '#2e7d32', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>Checkout</button>
            </div>
        </div>
    );
}