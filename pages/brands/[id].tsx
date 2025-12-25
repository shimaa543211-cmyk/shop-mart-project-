import React, { useState, useEffect, useContext } from "react"; // 1. أضفنا useContext
import { useRouter } from "next/router";
import axios from "axios";
import Head from "next/head";
import { CartContext } from "../../context/CartContext"; // 2. استدعاء الكونتيكست

export default function BrandProducts() {
  const router = useRouter();
  const { id } = router.query;
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // 3. استخراج الدوال اللي محتاجينها من الـ CartContext ✅
const { addToCart } = useContext(CartContext) as any;
  useEffect(() => {
    if (id) {
      axios.get(`https://ecommerce.routemisr.com/api/v1/products?brand=${id}`)
        .then((res) => {
          setProducts(res.data.data);
          setIsLoading(false);
        })
        .catch(() => setIsLoading(false));
    }
  }, [id]);

  // 4. فانكشن الإضافة للعربة الحقيقية ✅
  async function addProduct(productId: string) {
    if (!localStorage.getItem("userToken")) {
      router.push('/login'); // لو مش مسجل دخول يروح يلوجن
      return;
    }
    
    let res = await addToCart(productId);
    if (res.data?.status === "success") {
       // ممكن هنا تستخدمي SweetAlert أو Toast بس حالياً هنكتفي بـ alert
        alert("Product added successfully! 🛒");
    }
  }

  if (isLoading) return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="spinner-border text-dark"></div>
    </div>
  );

  return (
    <div className="container py-5">
      <Head>
        <title>Brand Products | ShopMart</title>
      </Head>

      <h2 className="fw-bold mb-5 border-bottom pb-3">Products</h2>

      {products.length === 0 ? (
        <div className="alert alert-info text-center">No products found for this brand.</div>
      ) : (
        <div className="row g-4">
          {products.map((product: any) => (
            <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={product._id}>
              <div className="card h-100 border-0 shadow-sm p-3 rounded-3 bg-white product-card">
                
                <div 
                  className="text-center mb-3 overflow-hidden rounded-2 bg-light" 
                  style={{ height: "220px", cursor: "pointer" }}
                  onClick={() => router.push(`/productdetails/${product._id}`)}
                >
                  <img 
                    src={product.imageCover} 
                    alt={product.title} 
                    className="w-100 h-100 product-img"
                    style={{ objectFit: "cover", transition: "transform 0.4s ease" }} 
                  />
                </div>

                <div className="card-body p-1 text-start">
                  <p className="text-dark small fw-bold mb-0">{product.brand?.name}</p>
                  <p className="text-muted small mb-1" style={{ fontSize: '0.75rem' }}>{product.category?.name}</p>
                  <h6 className="fw-bold text-truncate mb-1" style={{ fontSize: '0.9rem' }}>{product.title}</h6>

                  <div className="d-flex align-items-center mb-2">
                    <div className="text-warning me-2" style={{ fontSize: '0.75rem' }}>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                    </div>
                    <span className="text-muted small">({product.ratingsQuantity || 18})</span>
                  </div>

                  <p className="fw-bold text-dark mb-3">EGP {product.price}.00</p>

                  <div className="d-flex gap-2">
                    {/* 5. تعديل الزرار لينادي على دالة الإضافة ✅ */}
                    <button 
                      onClick={() => addProduct(product._id)}
                      className="btn btn-dark w-100 py-2 rounded-1 d-flex align-items-center justify-content-center gap-2" 
                      style={{ fontSize: '0.8rem' }}
                    >
                      <i className="bi bi-cart3"></i> Add to Cart
                    </button>
                    <button className="btn btn-outline-secondary border rounded-1 px-2">
                      <i className="bi bi-heart text-dark"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <style jsx>{`
        .product-card { transition: all 0.3s ease; }
        .product-card:hover { transform: translateY(-5px); box-shadow: 0 10px 20px rgba(0,0,0,0.1) !important; }
        .product-img:hover { transform: scale(1.1); }
      `}</style>
    </div>
  );
}