import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Layout from './components/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import Work from './pages/Work';
import Products from './pages/Products';
import Team from './pages/Team';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import Methodology from './pages/Methodology';
import ProjectDetail from './pages/ProjectDetail';
import ProductDetail from './pages/ProductDetail';
import BlogPost from './pages/BlogPost';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import RefundPolicy from './pages/RefundPolicy';
import ShippingPolicy from './pages/ShippingPolicy';

declare global {
  interface Window {
    navigate: (pageId: string) => void;
  }
}

export default function App() {
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname;
    let pageId = 'homepage';
    
    if (path === '/') pageId = 'homepage';
    else if (path.startsWith('/services')) pageId = 'services';
    else if (path.startsWith('/work')) pageId = 'work';
    else if (path.startsWith('/products')) pageId = 'products';
    else if (path.startsWith('/team')) pageId = 'team';
    else if (path.startsWith('/blog')) pageId = 'blog';
    else if (path.startsWith('/contact')) pageId = 'contact';
    else if (path.startsWith('/methodology')) pageId = 'methodology';
    else if (path.startsWith('/case-study')) pageId = 'case-study';
    
    if (window.navigate) {
      window.navigate(pageId);
    }
  }, [location]);

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/work" element={<Work />} />
        <Route path="/work/:id" element={<ProjectDetail />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/team" element={<Team />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogPost />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/methodology" element={<Methodology />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/refund-policy" element={<RefundPolicy />} />
        <Route path="/shipping-policy" element={<ShippingPolicy />} />
      </Routes>
    </Layout>
  );
}
