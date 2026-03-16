// import { useState, useEffect } from 'react';
// import axios from 'axios';

// function AdminDashboard() {
//   const [formData, setFormData] = useState({ 
//     name: '', 
//     price: '', 
//     description: '', 
//     stock: '', 
//     imageUrl: '' 
//   });
//   const [image, setImage] = useState(null); 
//   const [products, setProducts] = useState([]);

//   const fetchProducts = async () => {
//     try {
//       const res = await axios.get('http://localhost:5000/products');
//       setProducts(res.data);
//     } catch (err) {
//       console.error("Fetch Error:", err);
//     }
//   };

//   useEffect(() => {
//     fetchProducts();
//   }, []);

//   const handleDelete = async (id) => {
//     if (window.confirm("Bhai, pakka delete karna hai?")) {
//       try {
//         await axios.delete(`http://localhost:5000/product/${id}`);
//         alert("Product delete ho gaya!");
//         fetchProducts();
//       } catch (err) {
//         alert("Delete nahi ho paya!");
//       }
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     const data = new FormData();
//     data.append('name', formData.name);
//     data.append('price', formData.price);
//     data.append('description', formData.description);
//     data.append('stock', formData.stock);
//     data.append('imageUrl', formData.imageUrl); // URL bhej rahe hain
    
//     if (image) {
//       data.append('image', image); // File bhej rahe hain
//     }

//     try {
//       await axios.post('http://localhost:5000/add-product', data, {
//         headers: {
//           'Content-Type': 'multipart/form-data',
//         },
//       });
//       alert("Mubarak ho! Product add ho gaya.");
      
//       // Sab reset kar do
//       setFormData({ name: '', price: '', description: '', stock: '', imageUrl: '' });
//       setImage(null); 
//       fetchProducts();
//     } catch (err) {
//       console.error("Submit Error:", err);
//       alert("Oops! Upload fail ho gaya.");
//     }
//   };

//   return (
//     <div style={{ display: 'flex', gap: '40px', padding: '20px', flexWrap: 'wrap' }}>
      
//       {/* LEFT SIDE: FORM */}
//       <div style={{ flex: '1', minWidth: '300px', border: '1px solid #ddd', padding: '20px', borderRadius: '10px' }}>
//         <h2>Add New Product 📦</h2>
//         <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
//           <input type="text" placeholder="Product Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required style={{ padding: '10px' }} />
//           <input type="number" placeholder="Price" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} required style={{ padding: '10px' }} />
//           <textarea placeholder="Description" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} style={{ padding: '10px' }} />
//           <input type="number" placeholder="Stock" value={formData.stock} onChange={(e) => setFormData({...formData, stock: e.target.value})} style={{ padding: '10px' }} />
          
//           {/* Option 1: File Upload */}
//           <label style={{ fontWeight: 'bold' }}>Option 1: Select File</label>
//           <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} style={{ padding: '5px' }} />
          
//           <div style={{ textAlign: 'center', fontWeight: 'bold', color: '#888' }}>— OR —</div>

//           {/* Option 2: URL Paste */}
//           <label style={{ fontWeight: 'bold' }}>Option 2: Paste Image URL</label>
//           <input type="text" placeholder="http://example.com/image.jpg" value={formData.imageUrl} onChange={(e) => setFormData({...formData, imageUrl: e.target.value})} style={{ padding: '10px' }} />
          
//           <button type="submit" style={{ padding: '12px', background: '#646cff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', marginTop: '10px' }}>
//             Save Product
//           </button>
//         </form>
//       </div>

//       {/* RIGHT SIDE: INVENTORY LIST */}
//       <div style={{ flex: '1', minWidth: '300px' }}><h2>Manage Inventory 🛠️</h2>
//         <table style={{ width: '100%', borderCollapse: 'collapse' }}>
//           <thead>
//             <tr style={{ borderBottom: '2px solid #ddd' }}>
//               <th style={{ textAlign: 'left', padding: '10px' }}>Photo</th>
//               <th style={{ textAlign: 'left', padding: '10px' }}>Product</th>
//               <th style={{ textAlign: 'left', padding: '10px' }}>Price</th>
//               <th style={{ textAlign: 'left', padding: '10px' }}>Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {products.map((p) => (
//               <tr key={p._id} style={{ borderBottom: '1px solid #eee' }}>
//                 <td style={{ padding: '10px' }}>
//                   {p.image && <img src={p.image} alt={p.name} style={{ width: '50px', height: '50px', borderRadius: '5px', objectFit: 'cover' }} />}
//                 </td>
//                 <td style={{ padding: '10px' }}>{p.name}</td>
//                 <td style={{ padding: '10px' }}>₹{p.price}</td>
//                 <td style={{ padding: '10px' }}>
//                   <button onClick={() => handleDelete(p._id)} style={{ background: '#ff4d4d', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }}>
//                     Delete
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// export default AdminDashboard;
import { useState, useEffect } from 'react';
import axios from 'axios';

function AdminDashboard() {
  const [formData, setFormData] = useState({ 
    name: '', price: '', description: '', stock: '', imageUrl: '' 
  });
  const [image, setImage] = useState(null); 
  const [products, setProducts] = useState([]);

  // ✅ RENDER KA URL YAHAN FIX KAR DIYA
  const BACKEND_URL = "https://mobilehub-backend.onrender.com";

  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${BACKEND_URL}/products`);
      setProducts(res.data);
    } catch (err) {
      console.error("Fetch Error:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Bhai, pakka delete karna hai?")) {
      try {
        await axios.delete(`${BACKEND_URL}/product/${id}`);
        alert("Product delete ho gaya!");
        fetchProducts();
      } catch (err) {
        alert("Delete nahi ho paya!");
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const data = new FormData();
    data.append('name', formData.name);
    data.append('price', formData.price);
    data.append('description', formData.description);
    data.append('stock', formData.stock);
    data.append('imageUrl', formData.imageUrl); 
    
    if (image) {
      data.append('image', image); 
    }

    try {
      await axios.post(`${BACKEND_URL}/add-product`, data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      alert("Mubarak ho! Product add ho gaya.");
      setFormData({ name: '', price: '', description: '', stock: '', imageUrl: '' });
      setImage(null); 
      fetchProducts();
    } catch (err) {
      console.error("Submit Error:", err);
      alert("Oops! Upload fail ho gaya.");
    }
  };

  return (
    <div style={{ display: 'flex', gap: '40px', padding: '20px', flexWrap: 'wrap' }}>
      
      {/* LEFT SIDE: FORM */}
      <div style={{ flex: '1', minWidth: '300px', border: '1px solid #ddd', padding: '20px', borderRadius: '10px' }}>
        <h2>Add New Product 📦</h2>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <input type="text" placeholder="Product Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required style={{ padding: '10px' }} />
          <input type="number" placeholder="Price" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} required style={{ padding: '10px' }} />
          <textarea placeholder="Description" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} style={{ padding: '10px' }} />
          <input type="number" placeholder="Stock" value={formData.stock} onChange={(e) => setFormData({...formData, stock: e.target.value})} style={{ padding: '10px' }} />
          
          <label style={{ fontWeight: 'bold' }}>Option 1: Select File</label>
          <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} style={{ padding: '5px' }} />
          
          <div style={{ textAlign: 'center', fontWeight: 'bold', color: '#888' }}>— OR —</div>

          <label style={{ fontWeight: 'bold' }}>Option 2: Paste Image URL</label>
          <input type="text" placeholder="http://example.com/image.jpg" value={formData.imageUrl} onChange={(e) => setFormData({...formData, imageUrl: e.target.value})} style={{ padding: '10px' }} />
          
          <button type="submit" style={{ padding: '12px', background: '#646cff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', marginTop: '10px' }}>
            Save Product
          </button>
        </form>
      </div>

      {/* RIGHT SIDE: INVENTORY LIST */}
      <div style={{ flex: '1', minWidth: '300px' }}>
        <h2>Manage Inventory 🛠️</h2>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #ddd' }}>
              <th style={{ textAlign: 'left', padding: '10px' }}>Photo</th>
              <th style={{ textAlign: 'left', padding: '10px' }}>Product</th>
              <th style={{ textAlign: 'left', padding: '10px' }}>Price</th>
              <th style={{ textAlign: 'left', padding: '10px' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p._id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '10px' }}>
                  {p.image && (
                    <img 
                      /* ✅ IMPORTANT: Agar image path hai toh backend URL lagao, agar full URL hai toh wahi dikhao */
                      src={p.image.startsWith('/uploads') ? `${BACKEND_URL}${p.image}` : p.image} 
                      alt={p.name} 
                      style={{ width: '50px', height: '50px', borderRadius: '5px', objectFit: 'cover' }} 
                    />
                  )}
                </td>
                <td style={{ padding: '10px' }}>{p.name}</td>
                <td style={{ padding: '10px' }}>₹{p.price}</td>
                <td style={{ padding: '10px' }}>
                  <button onClick={() => handleDelete(p._id)} style={{ background: '#ff4d4d', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminDashboard;