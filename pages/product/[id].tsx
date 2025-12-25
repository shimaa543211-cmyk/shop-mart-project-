import { useRouter } from 'next/router';
import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { CartContext } from '../../context/CartContext'; // تأكدي من المسار
import Head from 'next/head';

export default function ProductDetails() {
  const router = useRouter();
  const { id } = router.query; // الـ id اللي جاي من الـ URL
  const [product, setProduct] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // سحب دالة الإضافة من الـ Context
  const { addToCart } = useContext(CartContext) as any;

  // 1. جلب بيانات المنتج الحقيقية من الـ API
  useEffect(() => {
    if (id) {
      axios.get(`https://ecommerce.routemisr.com/api/v1/products/${id}`)
        .then((res) => {
          setProduct(res.data.data);
          setIsLoading(false);
        })
        .catch(() => setIsLoading(false));
    }
  }, [id]);

  // 2. دالة الإضافة للعربة الحقيقية
  const handleAddToCart = async () => {
    setIsSubmitting(true);
    let res = await addToCart(product._id);
    
    if (res?.data?.status === "success") {
        // لو نجح، ممكن نوديه للعربة أو نظهر رسالة نجاح
        router.push('/cart');
    } else {
        // لو فشل (مثلاً مش عامل login) نوديه للـ login
        router.push('/auth/login');
    }
    setIsSubmitting(false);
  };

  if (isLoading) return (
    <div className="d-flex justify-content-center align-items-center min-vh-100">
      <div className="spinner-border text-dark"></div>
    </div>
  );

  if (!product) return <div className="text-center py-5">Product not found</div>;

  return (
    <div className="bg-light min-vh-100 d-flex align-items-center py-5">
      <Head>
        <title>{product.title} | ShopMart</title>
      </Head>

      {/* شاشة التحميل المخصصة بتاعتك */}
      {isSubmitting && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: 'rgba(255,255,255,0.9)', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', zIndex: 10000 }}>
          <div className="custom-loader"></div>
          <p className="mt-3 fw-bold">Adding to cart...</p>
        </div>
      )}

      <div className="container">
        <div className="card mx-auto border-0 shadow-lg" style={{ maxWidth: '950px', borderRadius: '15px', overflow: 'hidden' }}>
          <div className="row g-0">
            <div className="col-md-6">
              {/* استخدمنا imageCover الحقيقية من الـ API */}
              <img src={product.imageCover} className="w-100 h-100" style={{ objectFit: 'contain', backgroundColor: '#fff' }} alt={product.title} />
            </div>
            
            <div className="col-md-6 p-4 p-lg-5 d-flex flex-column justify-content-center text-start bg-white">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div>
                  <p className="text-primary small mb-0 fw-bold text-uppercase">{product.category?.name}</p>
                  <h3 className="fw-bold text-dark">{product.title}</h3>
                  <p className="text-muted small">{product.brand?.name}</p>
                </div>
                <button className="btn-close" onClick={() => router.back()}></button>
              </div>

              <div className="mb-3 d-flex align-items-center text-warning">
                <i className="bi bi-star-fill me-1"></i>
                <span className="text-dark fw-bold">{product.ratingsAverage}</span>
                <span className="text-muted ms-2 small">({product.ratingsQuantity} Reviews)</span>
              </div>

              <h2 className="fw-bold mb-4 text-success">EGP {product.price}</h2>
              
              <p className="text-muted small mb-4" style={{ lineHeight: '1.6' }}>
                {product.description}
              </p>

              <div className="d-flex gap-3 align-items-center mt-auto">
                <button 
                  className="btn btn-dark flex-grow-1 py-3 rounded-pill fw-bold border-0 shadow" 
                  onClick={handleAddToCart}
                  disabled={isSubmitting}
                >
                  <i className="bi bi-cart-plus me-2"></i> 
                  {isSubmitting ? 'Adding...' : 'Add To Cart'}
                </button>
                <button className="btn btn-outline-danger rounded-circle p-3 d-flex align-items-center justify-content-center" style={{ width: '50px', height: '50px' }}>
                    <i className="bi bi-heart"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .custom-loader { width: 45px; height: 45px; border: 3px solid #f3f3f3; border-top: 3px solid #000; border-radius: 50%; animation: spin 0.8s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}