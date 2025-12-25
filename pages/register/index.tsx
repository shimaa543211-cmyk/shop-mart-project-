import React, { useState } from "react";
import axios from "axios"; 
import { useRouter } from "next/router";
import Head from 'next/head';

export default function Register() {
  const [formData, setFormData] = useState({ name: "", email: "", password: "", rePassword: "", phone: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  
  // حالات التحقق (الجديد)
  const [passwordError, setPasswordError] = useState(false);
  const [matchError, setMatchError] = useState(false);
  
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // منطق التحقق (الجديد)
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    const isPasswordValid = passwordRegex.test(formData.password);
    const isMatching = formData.password === formData.rePassword;

    setPasswordError(!isPasswordValid);
    setMatchError(!isMatching);

    if (!isPasswordValid || !isMatching) return; 

    setIsLoading(true);
    setErrorMsg("");
    try {
      const { data } = await axios.post("https://ecommerce.routemisr.com/api/v1/auth/signup", formData);
if (data.message === "success") {
  // التعديل هنا عشان يروح للمسار الصح اللي في صورتك
  router.push("/auth/login"); 
}
    } catch (err: any) {
      setErrorMsg(err.response?.data?.message || "Registration failed");
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white min-vh-100 d-flex flex-column align-items-center justify-content-center py-5">
      <Head>
        <title>Register now and Join US | ShopMart</title>
      </Head>

      {/* شاشة التحميل */}
      {isLoading && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: '#ffffff', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', zIndex: 10000 }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '25px' }}>
            <div style={{ backgroundColor: '#000', color: '#fff', padding: '6px 14px', borderRadius: '4px', fontWeight: 'bold', fontSize: '22px', marginRight: '10px' }}>S</div>
            <span style={{ fontSize: '26px', fontWeight: 'bold' }}>ShopMart</span>
          </div>
          <div className="custom-loader"></div>
        </div>
      )}

      <h1 className="fw-bold mb-4" style={{ color: '#1a1a1a' }}>Register now and Join US</h1>

      <div className="card shadow-sm p-4" style={{ width: '100%', maxWidth: '450px', borderRadius: '15px', border: '1px solid #eee' }}>
        <form onSubmit={handleSubmit}>
          {errorMsg && <div className="alert alert-danger py-2 small mb-3">{errorMsg}</div>}
          
          <div className="mb-3 text-start">
            <label className="form-label small fw-bold">Full Name</label>
            <input 
              className="form-control p-2" 
              placeholder="Your Name" type="text" 
              style={{ backgroundColor: '#fdfdfd', borderRadius: '8px' }}
              onChange={(e) => setFormData({...formData, name: e.target.value})} required 
            />
          </div>

          <div className="mb-3 text-start">
            <label className="form-label small fw-bold">Email</label>
            <input 
              className="form-control p-2" 
              placeholder="ahmed@gmail.com..." type="email" 
              style={{ backgroundColor: '#fdfdfd', borderRadius: '8px' }}
              onChange={(e) => setFormData({...formData, email: e.target.value})} required 
            />
          </div>

          <div className="mb-3 text-start">
            <label className="form-label small fw-bold">Phone</label>
            <input 
              className="form-control p-2" 
              placeholder="0123456789" type="tel" 
              style={{ backgroundColor: '#fdfdfd', borderRadius: '8px' }}
              onChange={(e) => setFormData({...formData, phone: e.target.value})} required 
            />
          </div>

          <div className="mb-3 text-start">
            <label className="form-label small fw-bold">Password</label>
            <input 
              className={`form-control p-2 ${passwordError ? 'border-danger' : ''}`} 
              placeholder="********" type="password" 
              style={{ backgroundColor: '#fdfdfd', borderRadius: '8px' }}
              onChange={(e) => setFormData({...formData, password: e.target.value})} required 
            />
            {passwordError && (
              <div className="text-danger mt-2" style={{ fontSize: '0.75rem', lineHeight: '1.4' }}>
                Matches 8 or more characters that are alphanumeric or from the specified special character set <br/>
                at least one uppercase letter.<br/>
                at least one lowercase letter.<br/>
                at least one digit.<br/>
                at least one special character.
              </div>
            )}
          </div>

          <div className="mb-4 text-start">
            <label className="form-label small fw-bold">Confirm Password</label>
            <input 
              className={`form-control p-2 ${matchError ? 'border-danger' : ''}`} 
              placeholder="********" type="password" 
              style={{ backgroundColor: '#fdfdfd', borderRadius: '8px' }}
              onChange={(e) => setFormData({...formData, rePassword: e.target.value})} required 
            />
            {matchError && (
              <div className="text-danger small mt-1">password and rePassword dont match</div>
            )}
          </div>

          <button type="submit" className="btn btn-dark w-100 py-2 fw-bold mb-3" style={{ borderRadius: '10px', backgroundColor: '#1a1a1a' }}>
            Submit
          </button>

          <p className="text-center mt-3 small text-muted">
            Already have an account? 
            <span className="text-primary fw-bold ms-1" style={{ cursor: 'pointer' }} 
                  onClick={() => router.push('/auth/login')}>
              Login
            </span>
          </p>
        </form>
      </div>

      <style jsx>{`
        .custom-loader {
          width: 45px; height: 45px;
          border: 3px solid #f3f3f3; border-top: 3px solid #555;
          border-radius: 50%; animation: spin 0.8s linear infinite;
        }
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        .form-control:focus { box-shadow: none; border-color: #000; }
      `}</style>
    </div>
  );
}