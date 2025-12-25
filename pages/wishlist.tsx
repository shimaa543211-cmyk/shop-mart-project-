import React, { useContext, useEffect, useState } from 'react';
import { WishlistContext } from '../context/WishlistContext';
import Head from 'next/head';

export default function Wishlist() {
  const { getWishlist, removeFromWishlist } = useContext(WishlistContext) as any;
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadWishlist() {
    let res = await getWishlist();
    if (res?.data?.status === "success") {
      setProducts(res.data.data);
    }
    setLoading(false);
  }

  async function handleRemove(id: string) {
    let res = await removeFromWishlist(id);
    if (res?.data?.status === "success") {
      loadWishlist(); // تحديث القائمة بعد الحذف
    }
  }

  useEffect(() => { loadWishlist(); }, []);

  if (loading) return <div className="text-center py-5 mt-5"><div className="spinner-border text-dark"></div></div>;

  return (
    <div className="container py-5 mt-5">
      <Head><title>My Wishlist | ShopMart</title></Head>
      <h2 className="fw-bold mb-4"><i className="bi bi-heart-fill text-danger me-2"></i>My Wishlist</h2>
      
      {products.length > 0 ? (
        <div className="row g-4">
          {products.map((product) => (
            <div key={product._id} className="col-md-12 border rounded-3 p-3 shadow-sm bg-white d-flex align-items-center justify-content-between">
              <div className="d-flex align-items-center">
                <img src={product.imageCover} width={100} className="rounded" alt="" />
                <div className="ms-4">
                  <h5 className="fw-bold mb-1">{product.title.split(' ').slice(0,4).join(' ')}</h5>
                  <p className="text-primary fw-bold mb-1">{product.price} EGP</p>
                  <button onClick={() => handleRemove(product._id)} className="btn btn-sm text-danger p-0 border-0">
                    <i className="bi bi-trash3 me-1"></i> Remove
                  </button>
                </div>
              </div>
              <button className="btn btn-dark rounded-pill px-4 py-2">Add To Cart</button>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-5 bg-light rounded-4">
          <i className="bi bi-heartbreak display-1 text-muted"></i>
          <h4 className="mt-3">Your wishlist is empty!</h4>
        </div>
      )}
    </div>
  );
}