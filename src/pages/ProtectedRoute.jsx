// import { Navigate } from 'react-router-dom';

// const ProtectedRoute = ({ children, adminOnly = false }) => {
//   const token = localStorage.getItem('token');
//   const user = JSON.parse(localStorage.getItem('user'));

//   // 1. Agar login hi nahi hai, toh seedha login par bhej do
//   if (!token) {
//     return <Navigate to="/login" />;
//   }

//   // 2. Agar page sirf Admin ke liye hai aur login karne wala Admin NAHI hai
//   if (adminOnly && user.role !== 'admin') {
//     alert("Bhai, aap admin nahi ho! Sirf products dekh sakte ho.");
//     return <Navigate to="/" />;
//   }

//   // Sab sahi hai toh page dikhao
//   return children;
// };

// export default ProtectedRoute;
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user'));

  // 1. Agar login hi nahi hai, toh login par bhej do
  if (!token) {
    return <Navigate to="/login" />;
  }

  // 2. Safety Check: Agar user data nahi mila (Optional but good)
  if (!user) {
    localStorage.clear(); // Saaf kar do taaki login fir se ho
    return <Navigate to="/login" />;
  }

  // 3. Admin Check
  if (adminOnly && user.role !== 'admin') {
    alert("Bhai, aap admin nahi ho! Sirf products dekh sakte ho.");
    return <Navigate to="/" />;
  }

  return children;
};

export default ProtectedRoute;