import React, { useContext, useEffect, useState } from 'react';
import { CartContext } from '../context/CartContext';
import Link from 'next/link';
import Head from 'next/head';

export default function Cart() {
  // بنسحب الوظائف اللي عملناها في الـ Context
  const { getLoggedUserCart, removeItem, updateCount } = useContext(CartContext) as any;
  const [cartDetails, setCartDetails] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // دالة عشان تجيب بيانات العربة من الـ API
  async function getCart() {
    setLoading(true);
    let res = await getLoggedUserCart();
    if (res?.data?.status === "success") {
      setCartDetails(res.data.data);
    }
    setLoading(false);
  }

  // دالة لحذف منتج
  async function deleteItem(id: string) {
    let res = await removeItem(id);
    if (res?.data?.status === "success") {
      setCartDetails(res.data.data); // بنحدث البيانات اللي ظاهرة
    }
  }

  // دالة لتحديث الكمية
  async function updateQuantity(id: string, count: number) {
    if (count < 1) return; // عشان ميبقاش العدد صفر أو سالب
    let res = await updateCount(id, count);
    if (res?.data?.status === "success") {
      setCartDetails(res.data.data);
    }
  }

  useEffect(() => {
    getCart();
  }, []);

  if (loading) return <div className="text-center py-5"><div className="spinner-border text-dark"></div></div>;

  return (
    <div className="container py-5 min-vh-100">
      <Head>
        <title>Shopping Cart | ShopMart</title>
      </Head>

      <h2 className="fw-bold mb-5 shadow-sm p-3 bg-light rounded text-center">
        <i className="bi bi-cart3 me-2"></i> Shopping Cart
      </h2>

      {cartDetails && cartDetails.products.length > 0 ? (
        <div className="row g-4">
          {/* قائمة المنتجات */}
          <div className="col-lg-8">
            {cartDetails.products.map((item: any) => (
              <div key={item.product._id} className="card border-0 shadow-sm mb-3 overflow-hidden">
                <div className="row g-0 align-items-center">
                  <div className="col-md-3 p-2">
                    <img src={item.product.imageCover} className="img-fluid rounded" alt={item.product.title} />
                  </div>
                  <div className="col-md-9 p-3">
                    <div className="d-flex justify-content-between align-items-start">
                      <h6 className="fw-bold text-truncate" style={{ maxWidth: '250px' }}>{item.product.title}</h6>
                      <button className="btn btn-outline-danger btn-sm border-0" onClick={() => deleteItem(item.product._id)}>
                        <i className="bi bi-trash3 fs-5"></i>
                      </button>
                    </div>
                    <p className="text-muted small mb-2">{item.product.category.name}</p>
                    <div className="d-flex justify-content-between align-items-center">
                      <span className="fw-bold text-success fs-5">{item.price} EGP</span>
                      <div className="d-flex align-items-center bg-light rounded-pill px-2">
                        <button className="btn btn-sm fs-4 text-dark" onClick={() => updateQuantity(item.product._id, item.count - 1)}>-</button>
                        <span className="mx-3 fw-bold">{item.count}</span>
                        <button className="btn btn-sm fs-4 text-dark" onClick={() => updateQuantity(item.product._id, item.count + 1)}>+</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ملخص الدفع */}
          <div className="col-lg-4">
            <div className="card border-0 shadow-sm p-4 bg-dark text-white rounded-4">
              <h4 className="fw-bold mb-4">Summary</h4>
              <div className="d-flex justify-content-between mb-3 border-bottom pb-2">
                <span>Products Count:</span>
                <span className="fw-bold">{cartDetails.products.length}</span>
              </div>
              <div className="d-flex justify-content-between mb-4">
                <span className="fs-5">Total Price:</span>
                <span className="fs-4 fw-bold text-warning">{cartDetails.totalCartPrice} EGP</span>
              </div>
              <Link href="/checkout" passHref>
                <a className="btn btn-warning w-100 fw-bold py-3 rounded-pill">Proceed to Payment</a>
              </Link>
              <Link href="/products" passHref>
                <a className="btn btn-outline-light w-100 mt-3 border-0">Continue Shopping</a>
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-5">
          <i className="bi bi-cart-x text-muted display-1"></i>
          <h3 className="mt-4">Your cart is empty!</h3>
          <p className="text-muted">Start adding some amazing products to see them here.</p>
          <Link href="/products" passHref>
            <a className="btn btn-dark px-5 py-2 mt-3 rounded-pill shadow">Shop Now</a>
          </Link>
        </div>
      )}
    </div>
  );
}