import { useEffect, useState } from 'react';
import axios from 'axios';
import { useCart } from '../CartContext'; // Context import kiya

function ProductList() {
  const [products, setProducts] = useState([]);
  
  // 🔥 Ye hai असली जादू: Context se addToCart aur cart length nikaalna
  const { addToCart, cart } = useCart(); 

  useEffect(() => {
    axios.get('http://localhost:5000/products')
      .then(res => setProducts(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      
      {/* 🛒 Cart Counter - Ab ye poori app mein sync rahega */}
      <div style={{ textAlign: 'right', marginBottom: '20px' }}>
        <button style={{ padding: '10px 20px', borderRadius: '20px', border: '1px solid #646cff', cursor: 'pointer', background: 'white' }}>
          🛒 Cart ({cart.length})
        </button>
      </div>

      <h1 style={{ textAlign: 'center' }}>Latest Accessories</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
        {products.map(p => (
          <div key={p._id} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '10px', textAlign: 'center', background: '#fff' }}>
            
            {p.image ? (
              <img src={p.image} alt={p.name} style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '8px' }} />
            ) : (
              <div style={{ height: '180px', background: '#f0f0f0', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>No Image</div>
            )}

            <h3>{p.name}</h3>
            <p style={{ color: '#646cff', fontWeight: 'bold' }}>₹{p.price}</p>
            
            {/* Context wala addToCart function call ho raha hai */}
            <button 
              onClick={() => addToCart(p)}
              style={{ 
                marginTop: '10px', 
                padding: '10px 15px', 
                cursor: 'pointer', 
                background: '#646cff', 
                color: 'white', 
                border: 'none', 
                borderRadius: '5px',
                width: '100%' 
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;