
import { Link, useLocation } from "react-router-dom";
import {
  FaHeart,
  FaRegHeart,
  FaStar,
} from "react-icons/fa";
import { useCart } from "../context/useCart";

function ProductCard({
  product,
  showDiscountBadge = false,
}) {
  const location = useLocation();
  const { cart, wishlistIds, addToCart, toggleWishlist } = useCart();
  const returnLocation =
    location.pathname + location.search + location.hash;
  const discountPercent =
    product.oldPrice > product.price
      ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
      : 0;
  const isAdded = cart.some((item) => item.id === product.id);
  const isWishlisted = wishlistIds.includes(product.id);

  return (
    <article className="product-card">
      <div className="product-card-media">
        <Link
          to={`/product/${product.id}`}
          state={{ from: returnLocation }}
          className="product-image-link"
        >
          <img
            src={product.image}
            alt={product.name}
            className="product-image"
            loading="lazy"
            decoding="async"
          />
          {showDiscountBadge && discountPercent > 0 && (
            <span
              className="product-discount-badge"
              aria-label={`Save ${discountPercent}%`}
            >
              {discountPercent}% OFF
            </span>
          )}
        </Link>
        <button
          type="button"
          className={`product-card-wishlist${isWishlisted ? " is-active" : ""}`}
          onClick={() => toggleWishlist(product)}
          aria-label={
            isWishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          aria-pressed={isWishlisted}
        >
          {isWishlisted ? (
            <FaHeart aria-hidden="true" />
          ) : (
            <FaRegHeart aria-hidden="true" />
          )}
        </button>
      </div>

      <div className="product-card-content">
        <p className="product-category">
          {product.category}
        </p>

        <Link to={`/product/${product.id}`} state={{ from: returnLocation }}>
          <h3 className="product-name">
            {product.name}
          </h3>
        </Link>

        <p className="product-rating" aria-label={`Rated ${product.rating} out of 5`}>
          <FaStar /> {product.rating}
        </p>

        <div className="product-prices">
          <span className="product-price">
            ₹{product.price.toLocaleString("en-IN")}
          </span>

          <span className="product-old-price">
            ₹{product.oldPrice.toLocaleString("en-IN")}
          </span>
        </div>

        <button
          type="button"
          onClick={() => addToCart(product)}
          className={`product-add-button${isAdded ? " is-added" : ""}`}
        >
          <span className="product-add-button-content" aria-live="polite">
            {isAdded ? "✓ Added to Cart" : "+ Add to Cart"}
          </span>
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
