"use client";
import {
  useState,
  useSyncExternalStore,
  useContext,
  createContext,
  useEffect,
} from "react";
import { useUser } from ".././context/UserContext";
import { useRouter } from "next/navigation";
import cartService from ".././api/cartService";

const CartContextObject = createContext();

export function CartProvider({ children }) {
  const [Cart, setCart] = useState([]);
  const { user, logoutUser } = useUser();
  const router = useRouter();

  // useEffect Hook for get all items in cart
  useEffect(() => {
    if (!user) return;
    const fetchInitialCart = async () => {
      try {
        const response = await cartService.getCart();
        const items = Array.isArray(response.cart)
          ? response.cart
          : response.cart?.cart || response.cart?.items || [];
        setCart(items);
      } catch (error) {
        console.log("Error fetching cart on load:", error);
      }
    };
    fetchInitialCart();
  }, [user]);

  const subscribeToMount = () => () => {};

  const getClientMountSnapshot = () => true;

  const getServerMountSnapshot = () => false;

  const isMounted = useSyncExternalStore(
    subscribeToMount,
    getClientMountSnapshot,
    getServerMountSnapshot,
  );

  const currentCart =
    isMounted && user
      ? Array.isArray(Cart)
        ? Cart
        : Cart?.cart || Cart?.items || []
      : [];

  const totalPrice = currentCart
    .reduce((acc, item) => {
      const price = Number(item.product_price || item.price || 0);
      const quantity = Number(item.quantity || 1);
      return acc + price * quantity;
    }, 0)
    .toFixed(2);

  // handle to add product to the cart function
  const addTocart = async (productData) => {
    if (!user) {
      router.push("/login");
      return;
    }
    try {
      const productId =
        typeof productData === "object" ? productData.id : productData;
      await cartService.addToCart({ productId, quantity: 1 });
      const response = await cartService.getCart();
      const items = Array.isArray(response.cart)
        ? response.cart
        : response.cart?.cart || response.cart?.items || [];
      setCart(items);
      return response;
    } catch (error) {
      const errorMessage = error.message || error.response?.data?.message || "";

      if (
        errorMessage.toLowerCase().includes("unauthorized") ||
        error.status === 401 ||
        error.response?.status === 401
      ) {
        logoutUser();
        router.push("/login");
      }
      console.log("Error adding to cart:", error);
    }
  };

  // handle to update product in the cart function
  const updateIncart = async (itemData) => {
    if (!user) {
      router.push("/login");
      return;
    }
    try {
      await cartService.updateCart(itemData);
      const response = await cartService.getCart();
      const items = Array.isArray(response.cart)
        ? response.cart
        : response.cart?.cart || response.cart?.items || [];
      setCart(items);

      return response;
    } catch (error) {
      const errorMessage = error.message || error.response?.data?.message || "";

      if (
        errorMessage.toLowerCase().includes("unauthorized") ||
        error.status === 401 ||
        error.response?.status === 401
      ) {
        logoutUser();
        router.push("/login");
      }
      console.log("Error to update the cart:", error);
    }
  };

  // handle to delete product from the cart function
  const deletfromcart = async (productId) => {
    if (!user) {
      router.push("/login");
      return;
    }
    try {
      await cartService.deleteCart(productId);
      const response = await cartService.getCart();
      const items = Array.isArray(response.cart)
        ? response.cart
        : response.cart?.cart || response.cart?.items || [];
      setCart(items);

      return response;
    } catch (error) {
      const errorMessage = error.message || error.response?.data?.message || "";

      if (
        errorMessage.toLowerCase().includes("unauthorized") ||
        error.status === 401 ||
        error.response?.status === 401
      ) {
        logoutUser();
        router.push("/login");
      }
      console.log("Error to delete product from cart:", error);
    }
  };

  // handle to clear all products from cart function
  const clearcart = async () => {
    if (!user) {
      router.push("/login");
      return;
    }
    try {
      await cartService.clearCart();
      setCart([]);
      return [];
    } catch (error) {
      const errorMessage = error.message || error.response?.data?.message || "";

      if (
        errorMessage.toLowerCase().includes("unauthorized") ||
        error.status === 401 ||
        error.response?.status === 401
      ) {
        logoutUser();
        router.push("/login");
      }
      console.log("Error to clear all products from cart:", error);
    }
  };

  // handle to know if the item is in the cart
  const isInShoppingCart = (productId) => {
    const cartArray = Array.isArray(Cart)
      ? Cart
      : Cart?.cart || Cart?.items || [];
    return cartArray.some(
      (item) => item.product_id === productId || item.id === productId,
    );
  };

  return (
    <CartContextObject.Provider
      value={{
        Cart: currentCart,
        totalPrice,
        setCart,
        addTocart,
        updateIncart,
        deletfromcart,
        clearcart,
        isInShoppingCart,
      }}
    >
      {children}
    </CartContextObject.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContextObject);
  if (!context) {
    console.log("useCart must be used within a CartProvider");
  }
  return context;
}
