// // import { useCart } from '../CartContext';
// // import { Link } from 'react-router-dom';
// // import jsPDF from 'jspdf';
// // import 'jspdf-autotable';

// import { useCart } from '../CartContext';
// import { Link } from 'react-router-dom';
// import { jsPDF } from 'jspdf'; // {} bracket ke saath
// import autoTable from 'jspdf-autotable'; // Direct import

// function CartPage() {
//   const { cart, removeFromCart, clearCart } = useCart();
//   const total = cart.reduce((acc, item) => acc + item.price, 0);

// //   
// const handleCheckout = () => {
//   try {
//     if (cart.length === 0) return;

//     const doc = new jsPDF();
    
//     // Header
//     doc.setFontSize(22);
//     doc.setTextColor(100, 108, 255);
//     doc.text("AuraMart - Invoice", 14, 20);
    
//     doc.setFontSize(10);
//     doc.setTextColor(100);
//     doc.text(`Date: ${new Date().toLocaleString()}`, 14, 28);
//     doc.text("Shop: Kaliyabid, Bhavnagar", 14, 33);

//     // Table Data
//     const tableColumn = ["Product Name", "Price (INR)"];
//     const tableRows = cart.map(item => [item.name, `Rs. ${item.price}`]);

//     // ✅ Naya tarika: doc.autoTable ki jagah autoTable(doc, ...)
//     autoTable(doc, {
//       startY: 40,
//       head: [tableColumn],
//       body: tableRows,
//       theme: 'grid',
//       headStyles: { fillColor: [100, 108, 255] }
//     });

//     // Total Calculation (autoTable ke baad)
//     const finalY = doc.lastAutoTable.finalY;
//     doc.setFontSize(14);
//     doc.setTextColor(0);
//     doc.text(`Total Amount: Rs. ${total}`, 14, finalY + 15);
    
//     // Download
//     doc.save(`AuraMart_Bill_${Date.now()}.pdf`);
//     alert("Bill download ho gaya! 🎉");
//     clearCart();

//   } catch (error) {
//     console.error("PDF Error:", error);
//     alert("Kuch gadbad hui! Console check karo.");
//   }
// };

//   return (
//     <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
//       <h1>Aapka Cart 🛒</h1>
//       <hr />
//       {cart.length === 0 ? (
//         <div style={{ textAlign: 'center', marginTop: '50px' }}>
//           <h3>Bhai, cart khali hai!</h3>
//           <Link to="/" style={{ color: '#646cff' }}>Kuch shopping karo</Link>
//         </div>
//       ) : (
//         <div>
//           {cart.map((item) => (
//             <div key={item._id} style={{ display: 'flex', alignItems: 'center', gap: '20px', borderBottom: '1px solid #eee', padding: '15px 0' }}>
//               <img src={item.image} alt={item.name} style={{ width: '80px', height: '80px', borderRadius: '8px', objectFit: 'cover' }} />
//               <div style={{ flex: '1' }}>
//                 <h3 style={{ margin: 0 }}>{item.name}</h3>
//                 <p style={{ color: '#646cff', fontWeight: 'bold' }}>₹{item.price}</p>
//               </div>
//               <button onClick={() => removeFromCart(item._id)} style={{ background: '#ff4d4d', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer' }}>Remove</button>
//             </div>
//           ))}
//           <div style={{ marginTop: '30px', textAlign: 'right', padding: '20px', background: '#f9f9f9', borderRadius: '10px' }}>
//             <h2>Total: ₹{total}</h2>
//             <button onClick={handleCheckout} style={{ background: '#28a745', color: 'white', border: 'none', padding: '10px 30px', borderRadius: '5px', cursor: 'pointer', fontSize: '18px' }}>Checkout & Get Bill 📄</button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default CartPage;
import { useCart } from '../CartContext';
import { Link } from 'react-router-dom';
import { jsPDF } from 'jspdf'; 
import autoTable from 'jspdf-autotable'; 

function CartPage() {
  const { cart, removeFromCart, clearCart } = useCart();
  const total = cart.reduce((acc, item) => acc + item.price, 0);

  // ✅ RENDER KA URL (Baaki pages ki tarah yahan bhi)
  const BACKEND_URL = "https://mobilehub-backend.onrender.com";

  const handleCheckout = () => {
    try {
      if (cart.length === 0) return;

      const doc = new jsPDF();
      
      doc.setFontSize(22);
      doc.setTextColor(100, 108, 255);
      doc.text("AuraMart - Invoice", 14, 20);
      
      doc.setFontSize(10);
      doc.setTextColor(100);
      doc.text(`Date: ${new Date().toLocaleString()}`, 14, 28);
      doc.text("Shop: Kaliyabid, Bhavnagar", 14, 33);

      const tableColumn = ["Product Name", "Price (INR)"];
      const tableRows = cart.map(item => [item.name, `Rs. ${item.price}`]);

      autoTable(doc, {
        startY: 40,
        head: [tableColumn],
        body: tableRows,
        theme: 'grid',
        headStyles: { fillColor: [100, 108, 255] }
      });

      const finalY = doc.lastAutoTable.finalY;
      doc.setFontSize(14);
      doc.setTextColor(0);
      doc.text(`Total Amount: Rs. ${total}`, 14, finalY + 15);
      
      doc.save(`AuraMart_Bill_${Date.now()}.pdf`);
      alert("Bill download ho gaya! 🎉");
      clearCart();

    } catch (error) {
      console.error("PDF Error:", error);
      alert("Kuch gadbad hui! Console check karo.");
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h1>Aapka Cart 🛒</h1>
      <hr />
      {cart.length === 0 ? (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
          <h3>Bhai, cart khali hai!</h3>
          <Link to="/" style={{ color: '#646cff' }}>Kuch shopping karo</Link>
        </div>
      ) : (
        <div>
          {cart.map((item) => (
            <div key={item._id} style={{ display: 'flex', alignItems: 'center', gap: '20px', borderBottom: '1px solid #eee', padding: '15px 0' }}>
              {/* ✅ IMAGE PATH FIX: Agar path hai toh Backend URL lagao */}
              <img 
                src={item.image.startsWith('/uploads') ? `${BACKEND_URL}${item.image}` : item.image} 
                alt={item.name} 
                style={{ width: '80px', height: '80px', borderRadius: '8px', objectFit: 'cover' }} 
              />
              <div style={{ flex: '1' }}>
                <h3 style={{ margin: 0 }}>{item.name}</h3>
                <p style={{ color: '#646cff', fontWeight: 'bold' }}>₹{item.price}</p>
              </div>
              <button onClick={() => removeFromCart(item._id)} style={{ background: '#ff4d4d', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer' }}>Remove</button>
            </div>
          ))}
          <div style={{ marginTop: '30px', textAlign: 'right', padding: '20px', background: '#f9f9f9', borderRadius: '10px' }}>
            <h2>Total: ₹{total}</h2>
            <button onClick={handleCheckout} style={{ background: '#28a745', color: 'white', border: 'none', padding: '10px 30px', borderRadius: '5px', cursor: 'pointer', fontSize: '18px' }}>Checkout & Get Bill 📄</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartPage;