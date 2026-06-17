import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from '../store/CartSlice';
import CartItem from './CartItem';

export default function ProductList({ setShowLanding }) {
    const [showCart, setShowCart] = useState(false);
    const dispatch = useDispatch();
    const cartItems = useSelector(state => state.cart.items);

    const totalCartQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

    const plantsArray = [
        {
            category: "Aromatic Plants",
            plants: [
                { name: "Lavender", image: "https://images.unsplash.com/photo-1528183429752-a97d0bf99b5a", description: "Calming scent, great for relaxation.", cost: 15 },
                { name: "Jasmine", image: "https://images.unsplash.com/photo-1508717272800-9fff97cd7e8f", description: "Sweet fragrance, blooms at night.", cost: 18 },
                { name: "Rosemary", image: "https://images.unsplash.com/photo-1515514175648-9a23bda8d678", description: "Invigorating aroma, used in cooking.", cost: 12 },
                { name: "Mint", image: "https://images.unsplash.com/photo-1536882240095-0379873feb4e", description: "Fresh and cool scent.", cost: 10 },
                { name: "Eucalyptus", image: "https://images.unsplash.com/photo-1551012855-6b582ee30d22", description: "Medicinal scent, helps with breathing.", cost: 20 },
                { name: "Lemon Balm", image: "https://images.unsplash.com/photo-1596701017216-b5415ea747e7", description: "Citrusy aroma, reduces stress.", cost: 14 }
            ]
        },
        {
            category: "Medicinal Plants",
            plants: [
                { name: "Aloe Vera", image: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921", description: "Soothes burns, great for skin care.", cost: 12 },
                { name: "Tulsi (Holy Basil)", image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5", description: "Boosts immunity, relieves stress.", cost: 15 },
                { name: "Echinacea", image: "https://images.unsplash.com/photo-1569420042733-dc030bc7e5c5", description: "Strengthens immune system.", cost: 22 },
                { name: "Peppermint", image: "https://images.unsplash.com/photo-1560717789-0ac7c58ac90a", description: "Helps with digestion.", cost: 11 },
                { name: "Chamomile", image: "https://images.unsplash.com/photo-1512429234300-1c198b1df789", description: "Promotes better sleep.", cost: 13 },
                { name: "Calendula", image: "https://images.unsplash.com/photo-1550950158-d0d960dff51b", description: "Heals wounds.", cost: 16 }
            ]
        },
        {
            category: "Low Maintenance",
            plants: [
                { name: "Snake Plant", image: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32", description: "Purifies air, thrives on neglect.", cost: 25 },
                { name: "ZZ Plant", image: "https://images.unsplash.com/photo-1632207691143-643e2a9a9361", description: "Glossy leaves, tolerates low light.", cost: 28 },
                { name: "Spider Plant", image: "https://images.unsplash.com/photo-1545167622-3a6ac756afa4", description: "Produces baby plants.", cost: 16 },
                { name: "Pothos", image: "https://images.unsplash.com/photo-1592150621744-aca64f48394a", description: "Trailing vine, very hardy.", cost: 14 },
                { name: "Cast Iron Plant", image: "https://images.unsplash.com/photo-1509423347506-0e1a55f9111c", description: "Survives dark corners.", cost: 30 },
                { name: "Succulent Mix", image: "https://images.unsplash.com/photo-1520302630591-fa1ac2ed9953", description: "Needs minimal watering.", cost: 18 }
            ]
        }
    ];

    if (showCart) {
        return <CartItem onContinueShopping={() => setShowCart(false)} />;
    }

    return (
        <div>
            <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '15px 30px', background: '#2e7d32', color: '#fff', alignItems: 'center', position: 'sticky', top: 0, zIndex: 100 }}>
                <div style={{ cursor: 'pointer', fontWeight: 'bold', fontSize: '20px' }} onClick={() => setShowLanding(true)}>Paradise Nursery</div>
                <div style={{ display: 'flex', gap: '30px', alignItems: 'center', fontSize: '16px' }}>
                    <span style={{ cursor: 'pointer' }} onClick={() => setShowLanding(true)}>Home</span>
                    <span style={{ cursor: 'pointer', textDecoration: 'underline', fontWeight: 'bold' }} onClick={() => setShowCart(false)}>Plants</span>
                    <span style={{ cursor: 'pointer', fontSize: '20px', position: 'relative' }} onClick={() => setShowCart(true)}>
                        🛒 <span style={{ background: 'red', color: 'white', borderRadius: '50%', padding: '2px 7px', fontSize: '12px', position: 'absolute', top: '-10px', right: '-15px' }}>{totalCartQuantity}</span>
                    </span>
                </div>
            </nav>

            <div style={{ padding: '30px', backgroundColor: '#f9f9f9' }}>
                {plantsArray.map((cat, idx) => (
                    <div key={idx} style={{ marginBottom: '40px' }}>
                        <h2 style={{ color: '#2e7d32', borderBottom: '2px solid #2e7d32', paddingBottom: '10px' }}>{cat.category}</h2>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '25px', marginTop: '20px', justifyContent: 'center' }}>
                            {cat.plants.map((plant, pIdx) => {
                                const isAdded = cartItems.some(item => item.name === plant.name);
                                return (
                                    <div key={pIdx} style={{ border: '1px solid #e0e0e0', padding: '20px', borderRadius: '12px', width: '240px', textAlign: 'center', backgroundColor: '#fff', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                                        <img src={plant.image} alt={plant.name} style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '8px' }} />
                                        <h3 style={{ margin: '15px 0 10px 0', color: '#333' }}>{plant.name}</h3>
                                        <p style={{ fontSize: '13px', color: '#777', height: '40px', overflow: 'hidden' }}>{plant.description}</p>
                                        <p style={{ fontWeight: 'bold', fontSize: '18px', color: '#2e7d32', margin: '15px 0' }}>${plant.cost}</p>
                                        <button
                                            disabled={isAdded}
                                            onClick={() => dispatch(addItem(plant))}
                                            style={{ background: isAdded ? '#bdbdbd' : '#2e7d32', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '6px', cursor: isAdded ? 'not-allowed' : 'pointer', width: '100%', fontWeight: 'bold', transition: 'background 0.3s' }}
                                        >
                                            {isAdded ? 'Added to Cart' : 'Add to Cart'}
                                        </button>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}