import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import {
  FaArrowLeft,
  FaArrowRight,
  FaCheckCircle,
  FaChevronLeft,
  FaChevronRight,
  FaHeart,
  FaMinus,
  FaPlus,
  FaRegHeart,
  FaShieldAlt,
  FaShoppingCart,
  FaStar,
  FaTimes,
  FaTruck,
} from "react-icons/fa";
import products from "../data/products";
import { useCart } from "../context/useCart";
import "./ProductDetails.css";

function formatPrice(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function ProductDetails() {
  const { id } = useParams();
  return <ProductDetailsContent key={id} id={id} />;
}

function ProductDetailsContent({ id }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { cart, addToCart, wishlistIds, toggleWishlist } = useCart();
  const product = products.find((item) => item.id === Number(id));
  const galleryRef = useRef(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedColorValue, setSelectedColorValue] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);

  const images =
    product?.images?.filter((image) => typeof image === "string" && image) ??
    [];
  const galleryImages =
    images.length > 0
      ? images
      : product?.image
        ? [product.image]
        : [];
  const colors = product?.colors ?? [];
  const sizes = product?.sizes ?? [];
  const selectedColor =
    colors.find((color) => color.value === selectedColorValue) ?? colors[0];
  const currentSize = sizes.includes(selectedSize)
    ? selectedSize
    : sizes.includes(product?.defaultSize)
      ? product.defaultSize
      : sizes[0];
  const isWishlisted = product
    ? wishlistIds.includes(product.id)
    : false;
  const isInCart = product
    ? cart.some((item) => item.id === product.id)
    : false;
  const discountPercent =
    product?.oldPrice > product?.price
      ? Math.round(
          ((product.oldPrice - product.price) / product.oldPrice) * 100
        )
      : 0;
  const relatedProducts = product
    ? products
        .filter(
          (item) => item.id !== product.id && item.category === product.category
        )
        .slice(0, 8)
    : [];
  const specifications =
    product?.specifications?.length > 0
      ? product.specifications
      : product
        ? [
            { label: "Category", value: product.category },
            { label: "Customer rating", value: `${product.rating} out of 5` },
          ]
        : [];

  const handleBack = (event) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();

    if (location.state?.from) {
      navigate(-1);
    } else {
      navigate("/products");
    }
  };

  useEffect(() => {
    if (!isSizeGuideOpen) {
      return undefined;
    }

    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setIsSizeGuideOpen(false);
      }
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isSizeGuideOpen]);

  if (!product) {
    return (
      <main className="product-detail-not-found">
        <h1>Product not found</h1>
        <p>It may have been moved or is no longer available.</p>
        <Link
          to="/products"
          className="product-detail-back-link"
          onClick={handleBack}
        >
          <FaArrowLeft aria-hidden="true" />
          Back to products
        </Link>
      </main>
    );
  }

  const scrollRelatedProducts = (direction) => {
    const track = galleryRef.current;

    if (track) {
      track.scrollBy({
        left: track.clientWidth * 0.8 * direction,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
      });
    }
  };

  const changeQuantity = (amount) => {
    setQuantity((currentQuantity) =>
      Math.max(1, currentQuantity + amount)
    );
  };

  return (
    <main className="product-detail-page">
      <div className="product-detail-container">
        <nav className="product-detail-breadcrumbs" aria-label="Breadcrumb">
          <Link to="/products" onClick={handleBack}>
            <FaArrowLeft aria-hidden="true" />
            <span>Back to products</span>
          </Link>
          <span aria-hidden="true">/</span>
          <Link to={`/products?category=${encodeURIComponent(product.category)}`}>
            {product.category}
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{product.name}</span>
        </nav>

        <section className="product-detail-hero" aria-labelledby="product-title">
          <div className="product-detail-gallery">
            <div className="product-detail-image-stage">
              <span className="product-detail-image-count">
                {activeImageIndex + 1} / {galleryImages.length}
              </span>
              <button
                type="button"
                className={`product-detail-wishlist${isWishlisted ? " is-active" : ""}`}
                onClick={() => toggleWishlist(product)}
                aria-label={
                  isWishlisted ? "Remove from wishlist" : "Add to wishlist"
                }
                aria-pressed={isWishlisted}
              >
                {isWishlisted ? (
                  <FaHeart aria-hidden="true" />
                ) : (
                  <FaRegHeart aria-hidden="true" />
                )}
              </button>
              {galleryImages.length > 0 ? (
                <img
                  key={galleryImages[activeImageIndex]}
                  className="product-detail-main-image"
                  src={galleryImages[activeImageIndex]}
                  alt={product.name}
                  fetchPriority="high"
                />
              ) : (
                <div className="product-detail-image-placeholder">
                  Product image unavailable
                </div>
              )}
            </div>
            {galleryImages.length > 0 && (
              <div
                className="product-detail-thumbnails"
                role="group"
                aria-label="Choose product image"
              >
                {galleryImages.map((image, index) => (
                  <button
                    type="button"
                    className={`product-detail-thumbnail${index === activeImageIndex ? " is-active" : ""}`}
                    key={`${image}-${index}`}
                    onClick={() => setActiveImageIndex(index)}
                    aria-label={`View product image ${index + 1}`}
                    aria-pressed={index === activeImageIndex}
                  >
                    <img src={image} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="product-detail-info">
            <span className="product-detail-category">{product.category}</span>
            <h1 id="product-title">{product.name}</h1>
            <div className="product-detail-rating">
              <span className="product-detail-stars" aria-hidden="true">
                {Array.from({ length: 5 }, (_, index) => (
                  <FaStar
                    key={index}
                    className={index < Math.round(product.rating) ? "is-filled" : ""}
                  />
                ))}
              </span>
              <strong>{product.rating}</strong>
              <span className="product-detail-rating-divider" aria-hidden="true">
                ·
              </span>
              <span>
                {product.reviewCount
                  ? `${product.reviewCount} reviews`
                  : "Customer rating"}
              </span>
            </div>

            <div className="product-detail-price-row">
              <span className="product-detail-price">
                {formatPrice(product.price)}
              </span>
              {product.oldPrice > product.price && (
                <>
                  <span className="product-detail-old-price">
                    {formatPrice(product.oldPrice)}
                  </span>
                  {discountPercent > 0 && (
                    <span className="product-detail-discount">
                      {discountPercent}% off
                    </span>
                  )}
                </>
              )}
            </div>
            <p className="product-detail-tax-note">Inclusive of all taxes</p>
            <p className="product-detail-description">{product.description}</p>

            {colors.length > 0 && (
              <fieldset className="product-detail-option-group">
                <legend>
                  <span>Color</span>
                  <strong>{selectedColor?.name}</strong>
                </legend>
                <div className="product-detail-color-options">
                  {colors.map((color) => (
                    <button
                      type="button"
                      key={color.value}
                      className={`product-detail-color${selectedColor?.value === color.value ? " is-selected" : ""}`}
                      style={{ background: color.value }}
                      onClick={() => setSelectedColorValue(color.value)}
                      aria-label={color.name}
                      aria-pressed={selectedColor?.value === color.value}
                    />
                  ))}
                </div>
              </fieldset>
            )}

            {sizes.length > 0 && (
              <fieldset className="product-detail-option-group product-detail-size-group">
                <legend>
                  <span>Size</span>
                  <button
                    type="button"
                    className="product-detail-size-guide-link"
                    onClick={() => setIsSizeGuideOpen(true)}
                  >
                    Size guide
                  </button>
                </legend>
                <div className="product-detail-size-options">
                  {sizes.map((size) => (
                    <button
                      type="button"
                      key={size}
                      className={`product-detail-size${currentSize === size ? " is-selected" : ""}`}
                      onClick={() => setSelectedSize(size)}
                      aria-pressed={currentSize === size}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </fieldset>
            )}

            <div className="product-detail-promises">
              <div>
                <FaTruck aria-hidden="true" />
                <span>Free delivery</span>
              </div>
              <div>
                <FaShieldAlt aria-hidden="true" />
                <span>Secure shopping</span>
              </div>
              <div>
                <FaCheckCircle aria-hidden="true" />
                <span>Quality assured</span>
              </div>
            </div>
            <button
              type="button"
              className="product-detail-primary-button product-detail-desktop-add"
              onClick={() => addToCart(product, quantity)}
            >
              <FaShoppingCart aria-hidden="true" />
              {isInCart ? "✓ Added to Cart" : "+ Add to Cart"}
            </button>
          </div>
        </section>

        <section
          className="product-detail-specifications"
          aria-labelledby="product-specifications-title"
        >
          <div className="product-detail-section-heading">
            <div>
              <span className="product-detail-section-kicker">The details</span>
              <h2 id="product-specifications-title">
                {product.specifications?.length
                  ? "Material & specifications"
                  : "Product details"}
              </h2>
            </div>
            <p>Thoughtful details, clearly presented.</p>
          </div>
          <dl className="product-detail-spec-list">
            {specifications.map((specification) => (
              <div key={specification.label}>
                <dt>{specification.label}</dt>
                <dd>{specification.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {relatedProducts.length > 0 && (
          <section
            className="product-detail-related"
            aria-labelledby="product-related-title"
          >
            <div className="product-detail-section-heading">
              <div>
                <span className="product-detail-section-kicker">
                  Curated for you
                </span>
                <h2 id="product-related-title">More to discover</h2>
              </div>
              <div className="product-detail-related-controls">
                <button
                  type="button"
                  onClick={() => scrollRelatedProducts(-1)}
                  aria-label="Scroll to previous products"
                >
                  <FaChevronLeft aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollRelatedProducts(1)}
                  aria-label="Scroll to more products"
                >
                  <FaChevronRight aria-hidden="true" />
                </button>
              </div>
            </div>
            <div
              className="product-detail-related-track"
              ref={galleryRef}
              role="region"
              aria-label={`More ${product.category} products`}
              tabIndex={0}
            >
              {relatedProducts.map((relatedProduct) => (
                <article
                  className="product-detail-related-card"
                  key={relatedProduct.id}
                >
                  <Link
                    to={`/product/${relatedProduct.id}`}
                    state={{
                      from:
                        location.pathname +
                        location.search +
                        location.hash,
                    }}
                    className="product-detail-related-image"
                    aria-label={`View ${relatedProduct.name}`}
                  >
                    <img
                      src={relatedProduct.image}
                      alt={relatedProduct.name}
                      loading="lazy"
                      decoding="async"
                    />
                  </Link>
                  <button
                    type="button"
                    className={`product-detail-related-wishlist${wishlistIds.includes(relatedProduct.id) ? " is-active" : ""}`}
                    onClick={() => toggleWishlist(relatedProduct)}
                    aria-label={
                      wishlistIds.includes(relatedProduct.id)
                        ? `Remove ${relatedProduct.name} from wishlist`
                        : `Add ${relatedProduct.name} to wishlist`
                    }
                    aria-pressed={wishlistIds.includes(relatedProduct.id)}
                  >
                    {wishlistIds.includes(relatedProduct.id) ? (
                      <FaHeart aria-hidden="true" />
                    ) : (
                      <FaRegHeart aria-hidden="true" />
                    )}
                  </button>
                  <div className="product-detail-related-content">
                    <Link
                      to={`/product/${relatedProduct.id}`}
                      state={{
                        from:
                          location.pathname +
                          location.search +
                          location.hash,
                      }}
                      className="product-detail-related-name"
                    >
                      {relatedProduct.name}
                    </Link>
                    <strong>{formatPrice(relatedProduct.price)}</strong>
                    <button
                      type="button"
                      onClick={() => addToCart(relatedProduct)}
                      className={cart.some((item) => item.id === relatedProduct.id) ? "is-added" : ""}
                    >
                      {cart.some((item) => item.id === relatedProduct.id)
                        ? "✓ Added to Cart"
                        : "+ Add to Cart"}
                    </button>
                  </div>
                </article>
              ))}
            </div>
            <Link to="/products" className="product-detail-view-all">
              Explore all products <FaArrowRight aria-hidden="true" />
            </Link>
          </section>
        )}
      </div>

      <div className="product-detail-sticky-bar">
        <div className="product-detail-sticky-content">
          <div className="product-detail-sticky-product">
            <span>{product.name}</span>
            <strong>{formatPrice(product.price)}</strong>
          </div>
          <div
            className="product-detail-quantity"
            aria-label="Choose quantity"
          >
            <button
              type="button"
              onClick={() => changeQuantity(-1)}
              disabled={quantity <= 1}
              aria-label="Decrease quantity"
            >
              <FaMinus aria-hidden="true" />
            </button>
            <span aria-live="polite">{quantity}</span>
            <button
              type="button"
              onClick={() => changeQuantity(1)}
              aria-label="Increase quantity"
            >
              <FaPlus aria-hidden="true" />
            </button>
          </div>
          <button
            type="button"
            className="product-detail-primary-button product-detail-sticky-add"
            onClick={() => addToCart(product, quantity)}
          >
            <FaShoppingCart aria-hidden="true" />
            {isInCart ? "✓ Added to Cart" : "+ Add to Cart"}
          </button>
        </div>
      </div>

      {isSizeGuideOpen && (
        <div
          className="product-detail-dialog-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setIsSizeGuideOpen(false);
            }
          }}
        >
          <section
            className="product-detail-size-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-size-guide-title"
          >
            <button
              type="button"
              className="product-detail-dialog-close"
              onClick={() => setIsSizeGuideOpen(false)}
              aria-label="Close size guide"
            >
              <FaTimes aria-hidden="true" />
            </button>
            <span className="product-detail-section-kicker">Find your fit</span>
            <h2 id="product-size-guide-title">Size guide</h2>
            <p>Choose the option that feels most comfortable for you.</p>
            <ul>
              {sizes.map((size) => (
                <li key={size}>
                  <span>{size}</span>
                  {currentSize === size && <strong>Selected</strong>}
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}
    </main>
  );
}

export default ProductDetails;
