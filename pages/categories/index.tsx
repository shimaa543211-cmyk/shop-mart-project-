import React, { useState, useEffect } from "react";
import axios from "axios";
import Link from "next/link";
import Head from "next/head";

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // هنجيب الأقسام اللي إنتي عاوزاها من الـ API
    axios.get("https://ecommerce.routemisr.com/api/v1/categories")
      .then((res) => {
        setCategories(res.data.data);
        setIsLoading(false);
      })
      .catch(() => setIsLoading(false));
  }, []);

  if (isLoading) return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="spinner-border text-dark"></div>
    </div>
  );

  return (
    <div className="container py-5">
      <Head><title>Categories | ShopMart</title></Head>
      <h2 className="fw-bold mb-5">All Categories</h2>
      
      <div className="row g-4">
        {categories.map((cat: any) => (
          <div className="col-md-4 col-lg-3" key={cat._id}>
            {/* اللينك ده هيبعتنا لصفحة المنتجات الخاصة بكل قسم */}
            <Link href={`/categories/${cat._id}`} passHref>
              <a className="text-decoration-none text-dark shadow-sm card h-100 border-0 overflow-hidden category-card">
                <img 
                  src={cat.image} 
                  alt={cat.name} 
                  className="card-img-top w-100" 
                  style={{ height: "250px", objectFit: "cover" }} 
                />
                <div className="card-body text-center bg-white">
                  <h5 className="fw-bold mb-0">{cat.name}</h5>
                </div>
              </a>
            </Link>
          </div>
        ))}
      </div>

      <style jsx>{`
        .category-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .category-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0,0,0,0.1) !important;
        }
      `}</style>
    </div>
  );
}