import axios from "axios";
import { createContext, useEffect, useState, ReactNode } from "react";

export const CartContext = createContext<any>(null);

export function CartContextProvider({ children }: { children: ReactNode }) {
    const [cartCount, setCartCount] = useState(0);
    const [cartId, setCartId] = useState<string | null>(null);

    // دالة مساعدة لجلب الهيدرز (التوكن)
    const getHeaders = () => ({
        token: typeof window !== "undefined" ? localStorage.getItem("userToken") || "" : ""
    });

    // 1. جلب بيانات العربة (وتحديث الـ ID والعدد)
    async function getLoggedUserCart() {
        return axios.get(`https://ecommerce.routemisr.com/api/v1/cart`, {
            headers: getHeaders(),
        }).then((res) => {
            setCartCount(res.data.numOfCartItems);
            setCartId(res.data.data._id); 
            return res;
        }).catch((err) => err);
    }

    // 2. إضافة منتج للعربة
    async function addToCart(productId: string) {
        return axios.post(`https://ecommerce.routemisr.com/api/v1/cart`, 
            { productId }, 
            { headers: getHeaders() }
        ).then((res) => {
            if (res.data.status === "success") {
                setCartCount(res.data.numOfCartItems);
                setCartId(res.data.data._id);
            }
            return res;
        }).catch((err) => err);
    }

    // 3. حذف منتج
    async function removeItem(productId: string) {
        return axios.delete(`https://ecommerce.routemisr.com/api/v1/cart/${productId}`, {
            headers: getHeaders(),
        }).then((res) => {
            if (res.data.status === "success") {
                setCartCount(res.data.numOfCartItems);
            }
            return res;
        }).catch((err) => err);
    }

    // 4. تحديث الكمية (تم إضافة سطر تحديث العداد هنا)
    async function updateCount(productId: string, count: number) {
        return axios.put(`https://ecommerce.routemisr.com/api/v1/cart/${productId}`, 
            { count }, 
            { headers: getHeaders() }
        ).then((res) => {
            if (res.data.status === "success") {
                setCartCount(res.data.numOfCartItems); // تحديث العدد في النافبار فوراً
            }
            return res;
        }).catch((err) => err);
    }

    // 5. الدفع أونلاين
    async function onlinePayment(shippingAddress: any) {
        // تأكدي أن cartId ليس null قبل الإرسال
        return axios.post(
            `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=http://localhost:3000`,
            { shippingAddress },
            { headers: getHeaders() }
        ).then((res) => res)
        .catch((err) => err);
    }

    // جلب البيانات أول ما التطبيق يفتح لو اليوزر مسجل دخول
    useEffect(() => {
        if (typeof window !== "undefined" && localStorage.getItem("userToken")) {
            getLoggedUserCart();
        }
    }, []);

    return (
        <CartContext.Provider value={{ 
            addToCart, 
            getLoggedUserCart, 
            removeItem, 
            updateCount, 
            cartCount, 
            cartId,
            onlinePayment 
        }}>
            {children}
        </CartContext.Provider>
    );
}