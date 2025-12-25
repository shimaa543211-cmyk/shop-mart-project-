import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import axios from "axios";
import Head from "next/head";

export default function CategoryProducts() {
  const router = useRouter();
  const { id } = router.query;
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (id) {
      setIsLoading(true);
      // بننادي على المنتجات وبنفلتر بالكاتيجوري اللي ضغطنا عليه
      axios.get(`https://ecommerce.routemisr.com/api/v1/products?category=${id}`)
        .then((res) => {
          setProducts(res.data.data);
          setIsLoading(false);
        })
        .catch(() => setIsLoading(false));
    }
  }, [id]);

  if (isLoading) return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="spinner-border text-dark"></div>
    </div>
  );

  return (
    <div className="container py-5">
      <Head>
        <title>Category Products | ShopMart</title>
      </Head>

      <h2 className="fw-bold mb-5 border-bottom pb-3 text-uppercase">Products</h2>

      {products.length === 0 ? (
        <div className="alert alert-info text-center py-4">No products found for this category.</div>
      ) : (
        <div className="row g-4">
          {products.map((product: any) => (
            <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={product._id}>
              {/* الكارد بظل ونفس ستايل البراندات */}
              <div className="card h-100 border-0 shadow-sm p-3 rounded-3 bg-white product-card">
                
                {/* 1. صورة المنتج مع تأثير الهوفر والـ Object Fit المظبوط */}
                <div 
                  className="text-center mb-3 overflow-hidden rounded-2 bg-light shadow-sm" 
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
                  {/* 2. اسم البراند (لو متاح) */}
                  <p className="text-dark small fw-bold mb-0" style={{ fontSize: '0.8rem' }}>
                    {product.brand?.name}
                  </p>

                  {/* 3. نوع اللبس (القسم) */}
                  <p className="text-success small mb-1 fw-medium" style={{ fontSize: '0.75rem' }}>
                    {product.category?.name}
                  </p>
                  
                  {/* 4. اسم المنتج */}
                  <h6 className="fw-bold text-truncate mb-1" style={{ fontSize: '0.9rem' }}>
                     {product.title}
                  </h6>

                  {/* 5. النجوم والتقييم */}
                  <div className="d-flex align-items-center mb-2">
                    <div className="text-warning me-2" style={{ fontSize: '0.75rem' }}>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill-half"></i>
                    </div>
                    <span className="text-muted small">({product.ratingsAverage})</span>
                  </div>

                  {/* 6. السعر */}
                  <p className="fw-bold text-dark mb-3">EGP {product.price}.00</p>

                  {/* 7. الزراير - Add والقلب اللي جنبها */}
                  <div className="d-flex gap-2">
                    <button 
                      onClick={() => router.push('/auth/login')}
                      className="btn btn-dark w-100 py-2 rounded-1 d-flex align-items-center justify-content-center gap-2 add-btn" 
                      style={{ fontSize: '0.8rem' }}
                    >
                      <i className="bi bi-cart3"></i> Add to Cart
                    </button>
                    <button className="btn btn-outline-danger border rounded-1 px-2 wish-btn">
                      <i className="bi bi-heart"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* التنسيقات الإضافية عشان تخلي شكل الصفحة تحفة */}
      <style jsx>{`
        .product-card {
          transition: all 0.3s ease;
        }
        .product-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 24px rgba(0,0,0,0.12) !important;
        }
        .product-img:hover {
          transform: scale(1.1);
        }
        .wish-btn:hover {
          background-color: #dc3545;
          color: white;
        }
        .add-btn {
          transition: 0.3s;
        }
        .add-btn:hover {
          background-color: #333;
        }
      `}</style>
    </div>
  );
}