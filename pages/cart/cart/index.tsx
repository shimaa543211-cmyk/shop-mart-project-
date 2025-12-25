import React, { useContext, useEffect, useState } from 'react';
import { CartContext } from '../../../context/CartContext';import Head from 'next/head';
import Link from 'next/link';

export default function Cart() {
  // استخدام as any عشان نتخطى مشاكل التايب سكريبت في الـ Context
  const { getLoggedUserCart, updateCount, removeItem } = useContext(CartContext) as any;
  const [cartDetails, setCartDetails] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  async function getCart() {
    setLoading(true);
    let res = await getLoggedUserCart();
    if (res?.data?.status === "success") {
      setCartDetails(res.data.data);
    }
    setLoading(false);
  }

  async function updateItem(id: string, count: number) {
    if (count < 1) return; 
    let res = await updateCount(id, count);
    if (res?.data?.status === "success") {
      // تحديث الداتا محلياً أو إعادة جلبها
      getCart(); 
    }
  }

  async function deleteItem(id: string) {
    let res = await removeItem(id);
    if (res?.data?.status === "success") {
      getCart();
    }
  }

  useEffect(() => {
    getCart();
  }, []);

  if (loading) return (
    <div className="d-flex justify-content-center align-items-center min-vh-100">
      <div className="spinner-border text-dark" role="status"></div>
    </div>
  );

  return (
    <div className="container py-5">
      <Head>
        <title>Your Cart | ShopMart</title>
      </Head>
      
      <div className="d-flex align-items-center mb-4">
        <div className="bg-primary me-2" style={{width: '5px', height: '30px'}}></div>
        <h2 className="fw-bold m-0">Shopping Cart</h2>
      </div>
      
      {cartDetails && cartDetails.products.length > 0 ? (
        <div className="row g-4">
          <div className="col-md-8">
            {cartDetails.products.map((item: any) => (
              <div key={item.product._id} className="card mb-3 border-0 shadow-sm p-3 rounded-3">
                <div className="row align-items-center">
                  <div className="col-md-2 text-center">
                    <img src={item.product.imageCover} className="img-fluid rounded" alt={item.product.title} style={{maxHeight: '100px'}} />
                  </div>
                  <div className="col-md-6 mt-3 mt-md-0">
                    <h6 className="fw-bold text-truncate">{item.product.title}</h6>
                    <p className="text-primary fw-bold mb-1">{item.price} EGP</p>
                    <button onClick={() => deleteItem(item.product._id)} className="btn btn-sm text-danger p-0 border-0 bg-transparent">
                      <i className="bi bi-trash3 me-1"></i> Remove
                    </button>
                  </div>
                  <div className="col-md-4 d-flex align-items-center justify-content-md-end mt-3 mt-md-0">
                    <div className="d-flex align-items-center border rounded-pill p-1">
                        <button onClick={() => updateItem(item.product._id, item.count - 1)} className="btn btn-sm btn-light rounded-circle shadow-sm" style={{width: '30px', height: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>-</button>
                        <span className="mx-3 fw-bold">{item.count}</span>
                        <button onClick={() => updateItem(item.product._id, item.count + 1)} className="btn btn-sm btn-light rounded-circle shadow-sm" style={{width: '30px', height: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>+</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="col-md-4">
            <div className="card border-0 shadow-sm p-4 bg-white rounded-3 sticky-top" style={{top: '100px'}}>
              <h5 className="fw-bold mb-4 border-bottom pb-2">Order Summary</h5>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Subtotal:</span>
                <span className="fw-bold">{cartDetails.totalCartPrice} EGP</span>
              </div>
              <div className="d-flex justify-content-between mb-4">
                <span className="text-muted">Shipping:</span>
                <span className="text-success fw-bold">Free</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between mb-4">
                <span className="h5 fw-bold">Total:</span>
                <span className="h5 fw-bold text-primary">{cartDetails.totalCartPrice} EGP</span>
              </div>
              <Link href="/checkout" passHref>
                <a className="btn btn-dark w-100 py-3 rounded-pill fw-bold shadow">
                  Proceed to Checkout <i className="bi bi-arrow-right ms-2"></i>
                </a>
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-5 shadow-sm rounded bg-light border">
          <i className="bi bi-cart-x display-1 text-muted mb-3 d-block"></i>
          <h4 className="fw-bold">Your cart is empty</h4>
          <p className="text-muted">Looks like you haven't added anything to your cart yet.</p>
          <Link href="/products" passHref>
            <a className="btn btn-dark px-4 py-2 mt-2 rounded-pill">Start Shopping</a>
          </Link>
        </div>
      )}
    </div>
  );
}