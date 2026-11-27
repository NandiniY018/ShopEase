import { useCallback, useEffect, useReducer } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaCheckCircle,
  FaHeart,
  FaTimes,
} from "react-icons/fa";
import { productImageMap } from "../data/imageMap";
import { CartContext } from "./CartContextValue";

const CART_STORAGE_KEY = "shopease-cart";
const WISHLIST_STORAGE_KEY = "shopease-wishlist";

function readStoredCart() {
  try {
    const storedCart = window.localStorage.getItem(CART_STORAGE_KEY);
    const parsedCart = storedCart ? JSON.parse(storedCart) : [];

    if (!Array.isArray(parsedCart)) {
      return [];
    }

    return parsedCart.reduce((cart, item) => {
      if (
        !item ||
        !Number.isInteger(item.id) ||
        !Number.isFinite(item.price) ||
        !Number.isInteger(item.quantity) ||
        item.quantity < 1
      ) {
        return cart;
      }

      const existingProduct = cart.find((cartItem) => cartItem.id === item.id);
      if (existingProduct) {
        existingProduct.quantity += item.quantity;
        return cart;
      }

      cart.push(item);
      return cart;
    }, []);
  } catch (error) {
    console.error("Unable to load ShopEase cart.", error);
    return [];
  }
}

function readStoredWishlist() {
  try {
    const storedWishlist = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
    const parsedWishlist = storedWishlist ? JSON.parse(storedWishlist) : [];

    return Array.isArray(parsedWishlist)
      ? [...new Set(parsedWishlist.filter(Number.isInteger))]
      : [];
  } catch (error) {
    console.error("Unable to load ShopEase wishlist.", error);
    return [];
  }
}

function createInitialState() {
  return {
    cart: readStoredCart(),
    wishlistIds: readStoredWishlist(),
    cartConfirmation: null,
    wishlistNotice: null,
    nextFeedbackId: 1,
  };
}

function shoppingReducer(state, action) {
  switch (action.type) {
    case "ADD_TO_CART": {
      const { product, quantity } = action;
      const existingProduct = state.cart.find((item) => item.id === product.id);
      const cart = existingProduct
        ? state.cart.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          )
        : [...state.cart, { ...product, quantity }];

      return {
        ...state,
        cart,
        cartConfirmation: {
          id: state.nextFeedbackId,
          product,
          isExiting: false,
        },
        nextFeedbackId: state.nextFeedbackId + 1,
      };
    }
    case "REMOVE_FROM_CART":
      return {
        ...state,
        cart: state.cart.filter((item) => item.id !== action.productId),
      };
    case "UPDATE_QUANTITY":
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.id === action.productId
            ? { ...item, quantity: action.quantity }
            : item
        ),
      };
    case "SYNC_CART":
      return { ...state, cart: action.cart };
    case "SYNC_WISHLIST":
      return { ...state, wishlistIds: action.wishlistIds };
    case "TOGGLE_WISHLIST": {
      const isWishlisted = state.wishlistIds.includes(action.product.id);

      return {
        ...state,
        wishlistIds: isWishlisted
          ? state.wishlistIds.filter((id) => id !== action.product.id)
          : [...state.wishlistIds, action.product.id],
        wishlistNotice: {
          id: state.nextFeedbackId,
          productName: action.product.name,
          isAdded: !isWishlisted,
          isExiting: false,
        },
        nextFeedbackId: state.nextFeedbackId + 1,
      };
    }
    case "DISMISS_CART_CONFIRMATION":
      return state.cartConfirmation?.id === action.id
        ? {
            ...state,
            cartConfirmation: {
              ...state.cartConfirmation,
              isExiting: true,
            },
          }
        : state;
    case "REMOVE_CART_CONFIRMATION":
      return state.cartConfirmation?.id === action.id
        ? { ...state, cartConfirmation: null }
        : state;
    case "DISMISS_WISHLIST_NOTICE":
      return state.wishlistNotice?.id === action.id
        ? {
            ...state,
            wishlistNotice: { ...state.wishlistNotice, isExiting: true },
          }
        : state;
    case "REMOVE_WISHLIST_NOTICE":
      return state.wishlistNotice?.id === action.id
        ? { ...state, wishlistNotice: null }
        : state;
    default:
      return state;
  }
}

function formatPrice(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(
    shoppingReducer,
    undefined,
    createInitialState
  );
  const { cart, wishlistIds, cartConfirmation, wishlistNotice } = state;
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (error) {
      console.error("Unable to save ShopEase cart.", error);
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        WISHLIST_STORAGE_KEY,
        JSON.stringify(wishlistIds)
      );
    } catch (error) {
      console.error("Unable to save ShopEase wishlist.", error);
    }
  }, [wishlistIds]);

  useEffect(() => {
    const syncStoredState = (event) => {
      if (event.key === CART_STORAGE_KEY) {
        dispatch({ type: "SYNC_CART", cart: readStoredCart() });
      } else if (event.key === WISHLIST_STORAGE_KEY) {
        dispatch({ type: "SYNC_WISHLIST", wishlistIds: readStoredWishlist() });
      }
    };

    window.addEventListener("storage", syncStoredState);
    return () => window.removeEventListener("storage", syncStoredState);
  }, []);

  const addToCart = useCallback((product, quantity = 1) => {
    if (!Number.isInteger(quantity) || quantity < 1) {
      throw new RangeError("Cart quantity must be a positive integer.");
    }

    dispatch({ type: "ADD_TO_CART", product, quantity });
  }, []);

  const removeFromCart = useCallback((productId) => {
    dispatch({ type: "REMOVE_FROM_CART", productId });
  }, []);

  const updateQuantity = useCallback((productId, quantity) => {
    if (!Number.isInteger(quantity) || quantity < 1) {
      return;
    }

    dispatch({ type: "UPDATE_QUANTITY", productId, quantity });
  }, []);

  const toggleWishlist = useCallback((product) => {
    dispatch({ type: "TOGGLE_WISHLIST", product });
  }, []);

  const dismissCartConfirmation = useCallback((id) => {
    dispatch({ type: "DISMISS_CART_CONFIRMATION", id });
  }, []);

  const removeCartConfirmation = useCallback((id) => {
    dispatch({ type: "REMOVE_CART_CONFIRMATION", id });
  }, []);

  const dismissWishlistNotice = useCallback((id) => {
    dispatch({ type: "DISMISS_WISHLIST_NOTICE", id });
  }, []);

  const removeWishlistNotice = useCallback((id) => {
    dispatch({ type: "REMOVE_WISHLIST_NOTICE", id });
  }, []);

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        total,
        addToCart,
        removeFromCart,
        updateQuantity,
        wishlistIds,
        wishlistCount: wishlistIds.length,
        toggleWishlist,
      }}
    >
      <ShoppingFeedback
        cartConfirmation={cartConfirmation}
        wishlistNotice={wishlistNotice}
        dismissCartConfirmation={dismissCartConfirmation}
        removeCartConfirmation={removeCartConfirmation}
        dismissWishlistNotice={dismissWishlistNotice}
        removeWishlistNotice={removeWishlistNotice}
      />
      {children}
    </CartContext.Provider>
  );
}

function ShoppingFeedback({
  cartConfirmation,
  wishlistNotice,
  dismissCartConfirmation,
  removeCartConfirmation,
  dismissWishlistNotice,
  removeWishlistNotice,
}) {
  const location = useLocation();

  useEffect(() => {
    if (!cartConfirmation) {
      return undefined;
    }

    const timeoutId = window.setTimeout(
      () => dismissCartConfirmation(cartConfirmation.id),
      4000
    );
    return () => window.clearTimeout(timeoutId);
  }, [cartConfirmation, dismissCartConfirmation]);

  useEffect(() => {
    if (!cartConfirmation?.isExiting) {
      return undefined;
    }

    const timeoutId = window.setTimeout(
      () => removeCartConfirmation(cartConfirmation.id),
      220
    );
    return () => window.clearTimeout(timeoutId);
  }, [cartConfirmation, removeCartConfirmation]);

  useEffect(() => {
    if (!wishlistNotice) {
      return undefined;
    }

    const timeoutId = window.setTimeout(
      () => dismissWishlistNotice(wishlistNotice.id),
      2200
    );
    return () => window.clearTimeout(timeoutId);
  }, [wishlistNotice, dismissWishlistNotice]);

  useEffect(() => {
    if (!wishlistNotice?.isExiting) {
      return undefined;
    }

    const timeoutId = window.setTimeout(
      () => removeWishlistNotice(wishlistNotice.id),
      180
    );
    return () => window.clearTimeout(timeoutId);
  }, [wishlistNotice, removeWishlistNotice]);

  const dismissCart = () => {
    if (cartConfirmation) {
      dismissCartConfirmation(cartConfirmation.id);
    }
  };

  const dismissWishlist = () => {
    if (wishlistNotice) {
      dismissWishlistNotice(wishlistNotice.id);
    }
  };

  return (
    <>
      {cartConfirmation && (
        <aside
          className={`smart-cart-confirmation${cartConfirmation.isExiting ? " is-exiting" : ""}`}
          role="region"
          aria-label="Added to cart confirmation"
          aria-live="polite"
          aria-atomic="false"
        >
          <div className="smart-cart-confirmation-heading">
            <span>
              <FaCheckCircle aria-hidden="true" />
              Added to your cart
            </span>
            <button
              type="button"
              onClick={dismissCart}
              aria-label="Close cart confirmation"
            >
              <FaTimes aria-hidden="true" />
            </button>
          </div>
          <div className="smart-cart-confirmation-product">
            <img
              src={productImageMap[cartConfirmation.product.id].src}
              alt=""
            />
            <div>
              <strong>{cartConfirmation.product.name}</strong>
              <span>{formatPrice(cartConfirmation.product.price)}</span>
            </div>
          </div>
          <div className="smart-cart-confirmation-actions">
            <Link
              to={`/product/${cartConfirmation.product.id}`}
              state={{
                from:
                  location.pathname + location.search + location.hash,
              }}
              onClick={dismissCart}
            >
              View Product
            </Link>
            <Link to="/cart" onClick={dismissCart}>
              Go to Cart
            </Link>
          </div>
        </aside>
      )}
      {wishlistNotice && (
        <div
          className={`wishlist-notification${wishlistNotice.isExiting ? " is-exiting" : ""}`}
          role="status"
          aria-live="polite"
        >
          <FaHeart aria-hidden="true" />
          <span>
            {wishlistNotice.isAdded ? "Added to wishlist" : "Removed from wishlist"}
            {wishlistNotice.productName ? `: ${wishlistNotice.productName}` : ""}
          </span>
          <button
            type="button"
            onClick={dismissWishlist}
            aria-label="Dismiss wishlist notification"
          >
            <FaTimes aria-hidden="true" />
          </button>
        </div>
      )}
    </>
  );
}
