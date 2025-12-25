import React, { useState, useEffect, useContext } from "react"; // ضفنا useContext
import { useRouter } from "next/router";
import axios from "axios";
import Head from "next/head";
import { CartContext } from "../../context/CartContext"; // تأكدي من مسار الـ Context

export default function ProductDetails() {
  const router = useRouter();
  const { id } = router.query;
  const [product, setProduct] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isMounted, setIsMounted] = useState(false);
  const [isAdding, setIsAdding] = useState(false); // حالة تحميل للزرار

  // 1. سحب دالة addToCart من الـ Context
  const { addToCart } = useContext(CartContext) as any;

  useEffect(() => {
    setIsMounted(true);
    if (id) {
      axios.get(`https://ecommerce.routemisr.com/api/v1/products/${id}`)
        .then((res) => {
          setProduct(res.data.data);
          setIsLoading(false);
        })
        .catch(() => setIsLoading(false));
    }
  }, [id]);

  // 2. دالة التعامل مع إضافة المنتج
  const handleAddClick = async () => {
    const token = localStorage.getItem('userToken');

    // لو مفيش توكن، وديه للوجن
    if (!token) {
      alert("Please login first to add products to your cart.");
      router.push('/auth/login');
      return;
    }

    setIsAdding(true);
    try {
      let res = await addToCart(product._id);
      if (res?.data?.status === "success") {
        alert("Product added successfully! 🛒");
      } else {
        // لو التوكن بايظ أو منتهي
        router.push('/auth/login');
      }
    } catch (error) {
      console.error("Error adding to cart:", error);
    } finally {
      setIsAdding(false);
    }
  };

  if (!isMounted || isLoading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-dark"></div>
      </div>
    );
  }

  if (!product) return <div className="text-center py-5 mt-5 fw-bold text-danger">Product not found!</div>;

  return (
    <div className="container py-5">
      <Head>
        <title>{product.title} | Details</title>
      </Head>

      <div className="row align-items-center g-5 mt-2">
        <div className="col-md-5">
          <div className="p-1 border rounded-4 bg-white shadow-sm text-center">
            <img src={product.imageCover} alt={product.title} className="img-fluid rounded" style={{ maxHeight: "400px" }} />
          </div>
        </div>

        <div className="col-md-6 text-start">
          <div className="mb-2">
            <span className="badge bg-dark px-3 py-2 me-2">{product.brand?.name}</span>
            <span className="text-muted fw-bold">{product.category?.name}</span>
          </div>

          <h2 className="fw-bold display-6 mb-3">{product.title}</h2>

          <div className="d-flex align-items-center mb-4">
            <div className="text-warning fs-5 me-2">
              <i className="bi bi-star-fill"></i>
              <span className="text-dark ms-2 fw-bold">{product.ratingsAverage}</span>
            </div>
            <span className="text-muted small">({product.ratingsQuantity} Reviews)</span>
          </div>

          <h3 className="fw-bold mb-4">EGP {product.price}.00</h3>

          <div className="mb-5">
            <h5 className="fw-bold border-bottom pb-2 mb-3">Description</h5>
            <p className="text-secondary" style={{ lineHeight: '1.8', fontSize: '1.1rem' }}>
              {product.description}
            </p>
          </div>

          <div className="d-flex gap-3 mt-auto">
            {/* 3. تعديل الزرار لينادي الدالة الجديدة */}
            <button 
              disabled={isAdding}
              onClick={handleAddClick}
              className="btn btn-dark w-100 py-2 rounded-1 d-flex align-items-center justify-content-center gap-2"
            >
              {isAdding ? (
                <span className="spinner-border spinner-border-sm"></span>
              ) : (
                <>
                  <i className="bi bi-cart3"></i> Add to Cart
                </>
              )}
            </button>
            <button className="btn btn-outline-dark py-2 px-3">
                <i className="bi bi-heart"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}