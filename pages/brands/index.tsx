import React, { useState, useEffect } from "react";
import axios from "axios";
import Head from "next/head";
import { useRouter } from "next/router";

interface Brand {
  _id: string;
  name: string;
  image: string;
}

export default function BrandsPage() {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    axios.get("https://ecommerce.routemisr.com/api/v1/brands")
      .then((res) => {
        setBrands(res.data.data);
        setIsLoading(false);
      })
      .catch(() => setIsLoading(false));
  }, []);

  return (
    <div className="bg-white min-vh-100">
      <Head>
        <title>Brands | ShopMart</title>
      </Head>

      <div className="container py-5">
        {/* عنوان الصفحة بشكل أنيق */}
        <div className="d-flex align-items-center mb-5">
            <div className="bg-dark me-3" style={{width: '6px', height: '35px', borderRadius: '10px'}}></div>
            <h2 className="fw-bold m-0">Explore Our Brands</h2>
        </div>

        {isLoading ? (
          <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '50vh' }}>
            <div className="spinner-border text-dark" role="status"></div>
          </div>
        ) : (
          <div className="row g-4">
            {brands.map((brand) => (
              <div className="col-6 col-md-4 col-lg-3" key={brand._id}>
                
                {/* الكارت بالكامل قابل للضغط الآن */}
                <div 
                  className="brand-card shadow-sm rounded-4 border p-4 d-flex flex-column align-items-center justify-content-center bg-white h-100 transition-all"
                  onClick={() => router.push(`/brands/${brand._id}`)}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="image-container mb-3 d-flex align-items-center justify-content-center" style={{ height: '140px', width: '100%' }}>
                    <img 
                      src={brand.image} 
                      alt={brand.name} 
                      className="img-fluid brand-img" 
                      style={{ maxHeight: '100%', objectFit: 'contain' }}
                    />
                  </div>
                  <h6 className="text-dark fw-bold mb-0 text-center">{brand.name}</h6>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>

      <style jsx>{`
        .brand-card {
          transition: all 0.3s ease-in-out;
          border: 1px solid #eee !important;
        }
        .brand-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 12px 25px rgba(0,0,0,0.1) !important;
          border-color: #000 !important;
        }
        .brand-img {
          transition: transform 0.3s ease;
        }
        .brand-card:hover .brand-img {
          transform: scale(1.1);
        }
        .transition-all {
          transition: all 0.3s ease-in-out;
        }
      `}</style>
    </div>
  );
}