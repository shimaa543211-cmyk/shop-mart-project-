import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { useRouter } from "next/router";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState(""); 
  const [isLoading, setIsLoading] = useState(true);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [wishLoadingId, setWishLoadingId] = useState<string | null>(null);
  const router = useRouter();

  const { addToCart } = useContext(CartContext) as any;
  const { addToWishlist } = useContext(WishlistContext) as any;

  useEffect(() => {
    axios.get("https://ecommerce.routemisr.com/api/v1/products")
      .then((res) => {
        setProducts(res.data.data);
        setIsLoading(false);
      })
      .catch(() => setIsLoading(false));
  }, []);

  const filteredProducts = products.filter((product: any) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  async function handleAddToCart(e: React.MouseEvent, productId: string) {
    e.stopPropagation();
    const token = localStorage.getItem('userToken');
    if (!token) {
      alert("Please login first! 🔒");
      router.push('/auth/login');
      return;
    }
    setLoadingId(productId);
    let res = await addToCart(productId);
    if (res?.data?.status === "success") alert("Added to Cart Successfully! 🛒");
    setLoadingId(null);
  }

  async function handleAddToWishlist(e: React.MouseEvent, productId: string) {
    e.stopPropagation();
    const token = localStorage.getItem('userToken');
    if (!token) {
      alert("Please login first! 🔒");
      router.push('/auth/login');
      return;
    }
    setWishLoadingId(productId);
    let res = await addToWishlist(productId);
    if (res?.data?.status === "success") alert("Added to Wishlist! ❤️");
    setWishLoadingId(null);
  }

  if (isLoading) return <div className="text-center py-5 vh-100 mt-5"><div className="spinner-border text-dark"></div></div>;

  return (
    <div className="container py-5 mt-4">
      
      {/* --- مربع البحث الشيك والصغير --- */}
      <div className="row justify-content-center mb-5">
        <div className="col-md-6 col-lg-4">
          <div className="search-box-wrapper position-relative">
            <i className="bi bi-search position-absolute top-50 start-0 translate-middle-y ms-3 text-muted"></i>
            <input
              type="text"
              className="form-control shadow-none rounded-pill border-1 py-2 ps-5 search-input"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          {searchTerm && (
            <div className="text-center mt-2">
               <span className="badge bg-light text-dark border fw-normal">Showing results for: "{searchTerm}"</span>
            </div>
          )}
        </div>
      </div>

      <div className="row g-4">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product: any) => (
            <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={product._id}>
              <div className="card h-100 border-0 shadow-sm p-3 rounded-4 bg-white product-card">
                <div style={{ cursor: "pointer" }} onClick={() => router.push(`/productdetails/${product._id}`)}>
                  <div className="text-center mb-3" style={{ height: "180px" }}>
                    <img src={product.imageCover} alt={product.title} className="w-100 h-100 px-2" style={{ objectFit: "contain" }} />
                  </div>
                  <div className="card-body p-0 text-start">
                    <p className="text-primary small fw-bold mb-0" style={{fontSize: '0.7rem'}}>{product.brand?.name}</p>
                    <h6 className="fw-bold text-truncate mb-1 text-dark" style={{fontSize: '0.9rem'}}>{product.title}</h6>
                    <div className="d-flex align-items-center mb-2 small text-muted">
                        <i className="bi bi-star-fill text-warning me-1" style={{fontSize: '0.75rem'}}></i>
                        <span>{product.ratingsAverage} ({product.ratingsQuantity})</span>
                    </div>
                    <p className="fw-bold text-dark mb-3">EGP {product.price}</p>
                  </div>
                </div>

                <div className="d-flex gap-2 mt-auto">
                  <button 
                    onClick={(e) => handleAddToCart(e, product._id)} 
                    disabled={loadingId === product._id} 
                    className="btn btn-dark w-100 py-2 rounded-3 d-flex align-items-center justify-content-center gap-2 transition-all"
                  >
                    {loadingId === product._id ? <span className="spinner-border spinner-border-sm"></span> : <><i className="bi bi-cart3"></i> Add</>}
                  </button>
                  <button 
                    onClick={(e) => handleAddToWishlist(e, product._id)} 
                    disabled={wishLoadingId === product._id} 
                    className="btn btn-outline-light border text-dark px-2 rounded-3"
                  >
                    {wishLoadingId === product._id ? (
                        <span className="spinner-border spinner-border-sm text-danger"></span>
                    ) : (
                        <i className="bi bi-heart text-danger"></i>
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-5 w-100 mt-4">
            <i className="bi bi-emoji-frown display-1 text-muted opacity-25"></i>
            <h4 className="mt-3 text-muted fw-light">We couldn't find any items for "{searchTerm}"</h4>
          </div>
        )}
      </div>

      <style jsx global>{`
        /* --- تأثير تحديد الكلام الشيك (Selection) --- */
        ::selection {
          background-color: #000000;
          color: #ffffff;
        }

        .search-input {
          border-color: #eee !important;
          font-size: 0.9rem;
          transition: all 0.3s ease;
        }

        .search-input:focus {
          border-color: #000 !important;
          box-shadow: 0 5px 15px rgba(0,0,0,0.05) !important;
        }

        .product-card { 
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); 
          border: 1px solid transparent !important; 
        }

        .product-card:hover { 
          transform: translateY(-8px); 
          box-shadow: 0 15px 30px rgba(0,0,0,0.08) !important; 
          border-color: #f0f0f0 !important;
        }

        .transition-all {
          transition: all 0.2s ease;
        }
      `}</style>
    </div>
  );
}