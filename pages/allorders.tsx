import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Head from 'next/head';
import { jwtDecode } from 'jwt-decode';

export default function AllOrders() {
    const [orders, setOrders] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    async function getUserOrders() {
        const token = localStorage.getItem('userToken');
        
        if (token) {
            try {
                // 1. فك التوكن لاستخراج الـ ID الخاص بالمستخدم
                const decoded: any = jwtDecode(token);
                const userId = decoded.id;

                // 2. طلب قائمة الطلبات من السيرفر باستخدام الـ User ID
                const { data } = await axios.get(`https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`);
                
                setOrders(data);
            } catch (error) {
                console.error("Error fetching orders:", error);
            } finally {
                setLoading(false);
            }
        }
    }

    useEffect(() => {
        getUserOrders();
    }, []);

    if (loading) return (
        <div className="d-flex justify-content-center align-items-center min-vh-100">
            <div className="spinner-border text-primary" role="status"></div>
        </div>
    );

    return (
        <div className="container py-5 mt-5">
            <Head>
                <title>My Orders | ShopMart</title>
            </Head>

            <div className="d-flex align-items-center mb-5">
                <div className="bg-primary me-3" style={{ width: '8px', height: '40px', borderRadius: '4px' }}></div>
                <h2 className="fw-bold m-0">Order History</h2>
            </div>

            {orders.length > 0 ? (
                <div className="row g-4">
                    {orders.map((order) => (
                        <div key={order._id} className="col-12">
                            <div className="card shadow-sm border-0 rounded-4 overflow-hidden mb-4">
                                <div className="card-header bg-light p-3 d-flex justify-content-between align-items-center border-0">
                                    <div>
                                        <span className="text-muted small d-block">Order ID</span>
                                        <span className="fw-bold">#{order._id.slice(-8).toUpperCase()}</span>
                                    </div>
                                    <div className="text-end">
                                        <span className={`badge rounded-pill px-3 py-2 ${order.isPaid ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger'}`}>
                                            {order.isPaid ? '● Paid Online' : '● Payment Pending'}
                                        </span>
                                    </div>
                                </div>
                                <div className="card-body p-4">
                                    <div className="row align-items-center">
                                        <div className="col-md-8">
                                            <div className="d-flex flex-wrap gap-3">
                                                {order.cartItems.map((item: any) => (
                                                    <div key={item._id} className="position-relative">
                                                        <img 
                                                            src={item.product.imageCover} 
                                                            alt={item.product.title} 
                                                            className="rounded-3 border"
                                                            style={{ width: '80px', height: '80px', objectFit: 'cover' }} 
                                                        />
                                                        <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-dark">
                                                            {item.count}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="col-md-4 text-md-end mt-3 mt-md-0">
                                            <p className="text-muted mb-1 small">Total Amount</p>
                                            <h4 className="fw-bold text-primary">{order.totalOrderPrice} EGP</h4>
                                            <p className="text-muted small mb-0">via {order.paymentMethodType}</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="card-footer bg-white p-3 border-top-0 d-flex justify-content-between">
                                    <span className="small text-muted">Placed on: {new Date(order.createdAt).toLocaleDateString()}</span>
                                    <span className="small text-muted">Delivery: {order.isDelivered ? 'Delivered' : 'Processing'}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-5 bg-light rounded-4 border border-dashed">
                    <i className="bi bi-box-seam display-1 text-muted mb-3 d-block"></i>
                    <h3>No orders found</h3>
                    <p className="text-muted">You haven't made any purchases yet.</p>
                </div>
            )}
        </div>
    );
}