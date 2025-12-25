import { useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link'; // أضفنا Link لسهولة التنقل
import axios from 'axios'; // هنحتاجه للربط بالـ API

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [apiError, setApiError] = useState(""); // لعرض أخطاء الـ API (مثل إيميل غلط)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const isEmailValid = email.includes('@') && email.includes('.com');
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    const isPasswordValid = passwordRegex.test(password);

    setEmailError(!isEmailValid);
    setPasswordError(!isPasswordValid);

    if (isEmailValid && isPasswordValid) {
      try {
        // الربط بالـ API الحقيقي
        const { data } = await axios.post("https://ecommerce.routemisr.com/api/v1/auth/signin", {
          email,
          password
        });
        
        if (data.message === "success") {
          localStorage.setItem("userToken", data.token); // حفظ التوكن مهم عشان الـ Cart بعدين
          router.push('/');
        }
      } catch (err: any) {
        setApiError(err.response?.data?.message || "Login failed");
      }
    }
  };

  return (
    <div className="bg-white min-vh-100 d-flex flex-column align-items-center justify-content-center py-5">
      <Head><title>Welcome Back | ShopMart</title></Head>
      <h1 className="fw-bold mb-4">Welcome Back !</h1>
      <div className="card shadow-sm p-4" style={{ width: '100%', maxWidth: '450px', borderRadius: '15px', border: '1px solid #eee' }}>
        
        {apiError && <div className="alert alert-danger py-2 small">{apiError}</div>}

        <form onSubmit={handleLogin}>
          <div className="mb-4">
            <label className="form-label small fw-bold">Email</label>
            <input type="text" className={`form-control p-2 ${emailError ? 'border-danger' : ''}`} placeholder="ahmed@gmail.com..." value={email} onChange={(e) => setEmail(e.target.value)} />
            {emailError && <div className="text-danger small mt-1">Please enter a valid email</div>}
          </div>
          
          <div className="mb-2">
            <label className="form-label small fw-bold">Password</label>
            <input type="password" className={`form-control p-2 ${passwordError ? 'border-danger' : ''}`} placeholder="Ahmed@123" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>

          {/* 1. إضافة لينك "نسيت كلمة السر" هنا ✅ */}
          <div className="text-end mb-4">
            <Link href="/forgot-password">
              <a className="text-muted small text-decoration-none fw-bold">Forgot Password?</a>
            </Link>
          </div>

          <button type="submit" className="btn btn-dark w-100 py-2 fw-bold" style={{ borderRadius: '10px', backgroundColor: '#1a1a1a' }}>Submit</button>
          
          <p className="text-center mt-3 small">
            Don't have an account? 
            <Link href="/register">
              <a className="text-primary fw-bold ms-1 text-decoration-none">Register Now</a>
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}