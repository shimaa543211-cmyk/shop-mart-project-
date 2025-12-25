import React, { useState, useContext, useEffect } from 'react';
import { CartContext } from '../../context/CartContext';
import axios from 'axios';
import Head from 'next/head';

export default function Checkout() {
  const [details, setDetails] = useState({ details: '', phone: '', city: '' });
  const { getLoggedUserCart } = useContext(CartContext) as any;
  const [cartId, setCartId] = useState<string | null>(null);

  // 1. أول ما الصفحة تفتح، بنجيب الـ ID بتاع عربة اليوزر
  async function getCartId() {
    let res = await getLoggedUserCart();
    if (res?.data?.status === "success") {
      setCartId(res.data.data._id);
    }
  }

  useEffect(() => {
    getCartId();
  }, []);

  // 2. دالة التعامل مع الدفع الأونلاين (Stripe)
  async function handleCheckout(e: React.FormEvent) {
    e.preventDefault();
    const token = localStorage.getItem('userToken');

    if (!cartId) {
      alert("Cart is empty or not loaded");
      return;
    }

    try {
      // بنبعت الطلب للسيرفر مع الـ Cart ID والبيانات
      // الـ URL اللي بيرجع فيه اليوزر بعد الدفع (هنا افترضنا localhost:3000)
      const { data } = await axios.post(
        `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=http://localhost:3000`,
        { shippingAddress: details },
        { headers: { token } }
      );

      if (data.status === "success") {
        // أهم خطوة: تحويل اليوزر لصفحة Stripe الخارجية للدفع بالفيزا
        window.location.href = data.session.url;
      }
    } catch (err) {
      console.error(err);
      alert("Checkout failed, please check your connection.");
    }
  }

  return (
    <div className="container py-5 min-vh-100 d-flex align-items-center">
      <Head>
        <title>Checkout | ShopMart</title>
      </Head>
      
      <div className="mx-auto card p-5 shadow-lg border-0 rounded-4" style={{ maxWidth: '600px', width: '100%' }}>
        <div className="text-center mb-4">
          <i className="bi bi-credit-card-2-front display-4 text-dark"></i>
          <h2 className="fw-bold mt-2">Shipping Details</h2>
          <p className="text-muted">Please enter your delivery information to proceed</p>
        </div>

        <form onSubmit={handleCheckout}>
          <div className="mb-3">
            <label className="form-label fw-bold small">Street Address</label>
            <input 
              type="text" 
              className="form-control form-control-lg bg-light border-0 fs-6" 
              placeholder="e.g. 123 Nile St."
              onChange={(e) => setDetails({...details, details: e.target.value})} 
              required 
            />
          </div>
          
          <div className="mb-3">
            <label className="form-label fw-bold small">Phone Number</label>
            <input 
              type="tel" 
              className="form-control form-control-lg bg-light border-0 fs-6" 
              placeholder="01xxxxxxxxx"
              onChange={(e) => setDetails({...details, phone: e.target.value})} 
              required 
            />
          </div>
          
          <div className="mb-4">
            <label className="form-label fw-bold small">City</label>
            <input 
              type="text" 
              className="form-control form-control-lg bg-light border-0 fs-6" 
              placeholder="Cairo / Alexandria"
              onChange={(e) => setDetails({...details, city: e.target.value})} 
              required 
            />
          </div>

          <button type="submit" className="btn btn-dark w-100 py-3 rounded-pill fw-bold shadow">
            Pay with Visa <i className="bi bi-arrow-right ms-2"></i>
          </button>
        </form>
      </div>
    </div>
  );
}