import React from "react";
import Head from "next/head";
import { useRouter } from "next/router";

export default function Home() {
  const router = useRouter();

  return (
    <div className="container py-5 mt-5">
      <Head>
        <title>ShopMart | Welcome</title>
      </Head>

      <div className="row align-items-center py-5">
        <div className="col-lg-8 mx-auto text-center">
          <h1 className="display-3 fw-bold mb-4 text-dark">
            Welcome to ShopMart
          </h1>
          <p className="lead text-muted mb-5 px-lg-5" style={{ lineHeight: '1.8' }}>
            Discover the latest technology, fashion, and lifestyle products. 
            Quality guaranteed with fast shipping and excellent customer service.
          </p>
          
          <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">
            <button 
              onClick={() => router.push('/products')}
              className="btn btn-dark btn-lg px-5 py-3 rounded-3 shadow-sm"
            >
              Shop Now
            </button>
            <button 
              onClick={() => router.push('/categories')}
              className="btn btn-lg px-5 py-3 rounded-3 shadow-sm"
            >
              Browse Categories
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        h1 { letter-spacing: -1px; }
        .btn { transition: all 0.3s ease; }
        .btn:hover { transform: translateY(-3px); }
      `}</style>
    </div>
  );
}