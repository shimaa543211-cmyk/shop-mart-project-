import axios from "axios";
import { createContext, ReactNode } from "react";

export const WishlistContext = createContext<any>(null);

export function WishlistContextProvider({ children }: { children: ReactNode }) {
    
    const getHeaders = () => ({
        token: typeof window !== "undefined" ? localStorage.getItem("userToken") || "" : ""
    });

    // إضافة async و return للرد عشان الـ Component يحس بالنتيجة
    async function addToWishlist(productId: string) {
        return await axios.post(
            `https://ecommerce.routemisr.com/api/v1/wishlist`, 
            { productId }, 
            { headers: getHeaders() }
        ).then((res) => res).catch((err) => err);
    }

    async function getWishlist() {
        return await axios.get(
            `https://ecommerce.routemisr.com/api/v1/wishlist`, 
            { headers: getHeaders() }
        ).then((res) => res).catch((err) => err);
    }

    async function removeFromWishlist(productId: string) {
        return await axios.delete(
            `https://ecommerce.routemisr.com/api/v1/wishlist/${productId}`, 
            { headers: getHeaders() }
        ).then((res) => res).catch((err) => err);
    }

    return (
        <WishlistContext.Provider value={{ addToWishlist, getWishlist, removeFromWishlist }}>
            {children}
        </WishlistContext.Provider>
    );
}