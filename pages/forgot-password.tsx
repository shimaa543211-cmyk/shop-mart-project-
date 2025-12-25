import React, { useState } from "react";
import axios from "axios";
import { useRouter } from "next/router";
import Head from 'next/head';

export default function ForgotPassword() {
    const [email, setEmail] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");
    const [step, setStep] = useState(1); // 1: Email, 2: Reset Code, 3: New Password
    const [resetCode, setResetCode] = useState("");
    const [newPassword, setNewPassword] = useState("");
    
    const router = useRouter();

    // 1. إرسال الكود للإيميل
    const handleVerifyEmail = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setErrorMsg("");
        try {
            const { data } = await axios.post("https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords", { email });
            if (data.statusMsg === "success") {
                setStep(2); // انقل للمرحلة التانية (إدخال الكود)
            }
        } catch (err: any) {
            setErrorMsg(err.response?.data?.message || "Email not found");
        } finally {
            setIsLoading(false);
        }
    };

    // 2. التحقق من الكود المرسل
    const handleVerifyCode = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const { data } = await axios.post("https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode", { resetCode });
            if (data.status === "Success") {
                setStep(3); // انقل للمرحلة التالتة (الباسورد الجديد)
            }
        } catch (err: any) {
            setErrorMsg("Invalid Reset Code");
        } finally {
            setIsLoading(false);
        }
    };

    // 3. تعيين الباسورد الجديد
    const handleResetPassword = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const { data } = await axios.put("https://ecommerce.routemisr.com/api/v1/auth/resetPassword", { email, newPassword });
            if (data.token) {
                // نجح التغيير! وديه للوجين
                router.push("/login");
            }
        } catch (err: any) {
            setErrorMsg("Failed to reset password");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-white min-vh-100 d-flex flex-column align-items-center justify-content-center py-5">
            <Head><title>Forgot Password | ShopMart</title></Head>

            {isLoading && (
                <div className="loader-overlay" style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(255,255,255,0.8)', zIndex: 10, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <div className="spinner-border text-dark" role="status"></div>
                </div>
            )}

            <div className="card shadow-sm p-4" style={{ width: '100%', maxWidth: '400px', borderRadius: '15px' }}>
                <h3 className="fw-bold mb-4 text-center">
                    {step === 1 && "Forgot Password?"}
                    {step === 2 && "Enter Reset Code"}
                    {step === 3 && "Set New Password"}
                </h3>

                {errorMsg && <div className="alert alert-danger py-2 small">{errorMsg}</div>}

                {/* المرحلة الأولى: طلب الإيميل */}
                {step === 1 && (
                    <form onSubmit={handleVerifyEmail}>
                        <p className="text-muted small mb-4 text-center">Enter your email and we'll send you a code to reset your password.</p>
                        <div className="mb-3">
                            <label className="form-label small fw-bold">Email Address</label>
                            <input type="email" className="form-control" placeholder="name@example.com" onChange={(e) => setEmail(e.target.value)} required />
                        </div>
                        <button type="submit" className="btn btn-dark w-100 py-2 fw-bold">Send Code</button>
                    </form>
                )}

                {/* المرحلة الثانية: إدخال الكود (OTP) */}
                {step === 2 && (
                    <form onSubmit={handleVerifyCode}>
                        <p className="text-muted small mb-4 text-center">Please enter the 6-digit code sent to your email.</p>
                        <div className="mb-3">
                            <label className="form-label small fw-bold">Reset Code</label>
                            <input type="text" className="form-control text-center fs-4" placeholder="000000" onChange={(e) => setResetCode(e.target.value)} required />
                        </div>
                        <button type="submit" className="btn btn-dark w-100 py-2 fw-bold">Verify Code</button>
                    </form>
                )}

                {/* المرحلة الثالثة: الباسورد الجديد */}
                {step === 3 && (
                    <form onSubmit={handleResetPassword}>
                        <div className="mb-3">
                            <label className="form-label small fw-bold">New Password</label>
                            <input type="password" className="form-control" placeholder="********" onChange={(e) => setNewPassword(e.target.value)} required />
                        </div>
                        <button type="submit" className="btn btn-dark w-100 py-2 fw-bold">Reset Password</button>
                    </form>
                )}
            </div>
        </div>
    );
}