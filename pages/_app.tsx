import type { AppProps } from 'next/app';
import Head from 'next/head';
import Script from 'next/script';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState, useEffect, useContext } from 'react';
import { CartContextProvider, CartContext } from '../context/CartContext'; 
import { WishlistContextProvider } from '../context/WishlistContext';

function Navbar() {
  const { cartCount } = useContext(CartContext) as any;
  const router = useRouter();
  
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white py-3 border-bottom sticky-top shadow-sm">
      <div className="container">
        <Link href="/" passHref>
          <a className="navbar-brand fw-bold d-flex align-items-center text-decoration-none text-dark">
            <span className="bg-dark text-white px-2 rounded me-2">S</span> ShopMart
          </a>
        </Link>
        
        <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto gap-2 text-center">
            <li className="nav-item">
              <Link href="/products" passHref>
                <a className={`nav-link custom-link fw-bold ${router.pathname === '/products' ? 'active-link' : 'text-dark'}`}>Products</a>
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/brands" passHref>
                <a className={`nav-link custom-link fw-bold ${router.pathname === '/brands' ? 'active-link' : 'text-dark'}`}>Brands</a>
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/categories" passHref>
                <a className={`nav-link custom-link fw-bold ${router.pathname === '/categories' ? 'active-link' : 'text-dark'}`}>Categories</a>
              </Link>
            </li>
          </ul>
          
          <div className="d-flex align-items-center justify-content-center gap-3">
            <Link href="/wishlist" passHref>
              <a className="text-dark text-decoration-none">
                <i className="bi bi-heart fs-3"></i>
              </a>
            </Link>

            <Link href="/cart" passHref>
              <a className="text-dark position-relative text-decoration-none">
                <i className="bi bi-cart3 fs-3"></i>
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{ fontSize: '0.65rem' }}>
                  {cartCount || 0}
                </span>
              </a>
            </Link>

            <div className="dropdown">
              <a className="text-dark border-0 bg-transparent py-0" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                <i className="bi bi-person fs-3"></i>
              </a>
              <ul className="dropdown-menu dropdown-menu-end shadow border-0 mt-2">
                <li><Link href="/auth/login" passHref><a className="dropdown-item py-2"><i className="bi bi-box-arrow-in-right me-2"></i> Login</a></Link></li>
                <li><Link href="/register" passHref><a className="dropdown-item py-2"><i className="bi bi-person-plus me-2"></i> Register</a></Link></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="py-5 bg-white border-top mt-5 footer-content">
      <div className="container">
        <div className="row gy-4 text-start">
          <div className="col-lg-3 col-md-6">
            <div className="fw-bold fs-4 mb-3 d-flex align-items-center">
              <span className="bg-dark text-white px-2 rounded me-2">S</span> ShopMart
            </div>
            <p className="text-muted small lh-lg mb-4">
              Your one-stop destination for the latest technology, fashion, and lifestyle products. Quality guaranteed with fast shipping and excellent customer service.
            </p>
            <div className="small text-muted">
              <p className="mb-2"><i className="bi bi-geo-alt me-2"></i> 123 Shop Street, Octoper City, DC 12345</p>
              <p className="mb-2"><i className="bi bi-telephone me-2"></i> (+20) 01093333333</p>
              <p><i className="bi bi-envelope me-2"></i> support@shopmart.com</p>
            </div>
          </div>

          <div className="col-lg-2 col-md-6 ms-auto">
            <h6 className="fw-bold mb-4 text-uppercase small">Shop</h6>
            <ul className="list-unstyled small text-muted lh-lg">
              <li>Electronics</li><li>Fashion</li><li>Home & Garden</li><li>Sports</li><li>Deals</li>
            </ul>
          </div>

          <div className="col-lg-2 col-md-6">
            <h6 className="fw-bold mb-4 text-uppercase small">Customer Service</h6>
            <ul className="list-unstyled small text-muted lh-lg">
              <li>Contact Us</li><li>Help Center</li><li>Track Your Order</li><li>Returns & Exchanges</li><li>Size Guide</li>
            </ul>
          </div>

          <div className="col-lg-2 col-md-6">
            <h6 className="fw-bold mb-4 text-uppercase small">About</h6>
            <ul className="list-unstyled small text-muted lh-lg">
              <li>About shopmart</li><li>Careers</li><li>Press</li><li>Investor Relations</li><li>Sustainability</li>
            </ul>
          </div>

          <div className="col-lg-2 col-md-6">
            <h6 className="fw-bold mb-4 text-uppercase small">Policies</h6>
            <ul className="list-unstyled small text-muted lh-lg">
              <li>Privacy Policy</li><li>Terms of Service</li><li>Cookie Policy</li><li>Shipping Policy</li><li>Refund Policy</li>
            </ul>
          </div>
        </div>
        <div className="border-top mt-5 pt-4 text-center text-muted small">
          © 2025 ShopMart Project. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default function App({ Component, pageProps }: AppProps) {
  return (
    <CartContextProvider>
      <WishlistContextProvider>
        <Head>
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet" />
          <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css" />
          <title>ShopMart</title>
        </Head>

        <Navbar />
        <main className="min-vh-100"><Component {...pageProps} /></main>
        <Footer />

        <style jsx global>{`
          /* --- تأثير تحديد الكلام الشيك --- */
          ::selection {
            background-color: #000000;
            color: #ffffff;
          }
          ::-moz-selection {
            background-color: #000000;
            color: #ffffff;
          }

          .custom-link { 
            padding: 8px 15px !important; 
            border-radius: 5px; 
            transition: 0.3s; 
          }
          .custom-link:hover, .active-link { 
            background-color: #000 !important; 
            color: #fff !important; 
          }
          
          .footer-content li { 
            margin-bottom: 8px; 
            transition: 0.2s;
            cursor: pointer;
          }
          .footer-content li:hover { 
            color: #000 !important; 
            text-decoration: underline; 
          }
        `}</style>
        <Script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js" />
      </WishlistContextProvider>
    </CartContextProvider>
  );
}