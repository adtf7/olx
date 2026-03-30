import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/navbar/navbar';
import Footer from './components/footer/Footer';
import Home from './components/pages/home';
import Login from './components/pages/Login';
import Sell from './components/pages/Sell';
import ProductDetail from './components/pages/ProductDetail';
import MyAds from './components/pages/MyAds';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/sell" element={<Sell />} />
          <Route path="/product/:source/:id" element={<ProductDetail />} />
          <Route path="/my-ads" element={<MyAds />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </AuthProvider>
  );
}
