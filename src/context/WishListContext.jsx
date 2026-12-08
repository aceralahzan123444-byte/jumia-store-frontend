"use client";
// IMPORTS
import {
  createContext,
  useState,
  useEffect,
  useSyncExternalStore,
  useContext,
} from "react";

// Create a context object
const WishListContext = createContext();

// Create a provider component that will wrap your app and make the wishlist available to any children component inside
export function WishlistProvider({ children }) {
  // Use the useState hook to create a state variable called wishlist
  const [wishlist, setWishlist] = useState(() => {
    
    // If the window object doesn't exists, Thats mean we are on the server side
    if (typeof window === "undefined") return [];

    // Try to read the wishlist from localStorage and saved it in a new variable called savedWishlist and return it if it exists or an empty array if it doesn't thats mean the client didn't save the wishlist yet
    try {
      const savedWishlist = localStorage.getItem("wishlist");
      return savedWishlist ? JSON.parse(savedWishlist) : [];
    } catch (error) {
      // If there is an error reading the wishlist from localStorage, log it to the console and return an empty array
      console.log("Error reading wishlist from localStorage:", error);
      return [];
    }
  });
  // Create a subscribe function that will be called when the wishlist state changes and it return a empty object
  const subscribeToMount = () => () => {};

  // Create a getClientMountSnapshot function that will be called when the client side renders and it return true
  const getClientMountSnapshot = () => true;

  // Create a getServerMountSnapshot function that will be called when the server side renders and it return false
  const getServerMountSnapshot = () => false;

  // Use the useSyncExternalStore hook to create a sync external store that will be used to persist the wishlist to localStorage
  const isMounted = useSyncExternalStore(
    subscribeToMount,
    getClientMountSnapshot,
    getServerMountSnapshot,
  );

  // Use the useEffect hook to run the following code when the wishlist state changes
  useEffect(() => {
    // If there is no isMounted variable, Thats mean we are on the server side or the client didn't save the wishlist yet
    if (!isMounted) return;
    // Try to save the wishlist to localStorage if there is wishlist
    try {
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
    } catch (error) {
      // If there is an error saving the wishlist to localStorage, log it to the console
      console.log("Error saving wishlist to localStorage:", error);
    }
  }, [wishlist, isMounted]);

  // Create a toggleWishlist function that will add or remove a product from the wishlist
  const toggleWishlist = (product) => {
    // set the wishlist state to a new array that contains the product if it doesn't exist in the wishlist or it will remove the product from the wishlist
    setWishlist((prevWishlist) => {
      // Use the find function to check if the product exists in the wishlist
      const exist = prevWishlist.find((item) => item.id === product.id);
      // If the product exists in the wishlist, remove it from the wishlist
      if (exist) {
        return prevWishlist.filter((item) => item.id !== product.id);
      } else {
        // If the product doesn't exist in the wishlist, add it to the wishlist
        return [...prevWishlist, product];
      }
    });
  };

  // Create an isInWishlist function that will check if a product is in the wishlist
  const isInWishlist = (productId) => {
    return wishlist.some((item) => item.id === productId);
  };

  // Return the wishlist context object with the wishlist state, toggleWishlist function and isInWishlist function
  return (
    // Create a wishlist context provider that will wrap your app and make the wishlist available to any children component inside
    <WishListContext.Provider
      // Pass the wishlist state if the wishlist is mounted and if not it will return an empty array, the toggleWishlist function and the isInWishlist function to the provider
      value={{
        wishlist: isMounted ? wishlist : [],
        toggleWishlist,
        isInWishlist,
      }}
    >
      {children}
    </WishListContext.Provider>
  );
}

// Export the useWishlist hook that will be used to access the wishlist state, toggleWishlist function and isInWishlist function
export function useWishlist() {
  return useContext(WishListContext);
}
