import { useRef } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import ProductCard from "./ProductCard";

function ProductCarousel({
  id,
  title,
  eyebrow,
  description,
  products,
  viewAllTo = "/products",
  viewAllText = "View All",
  showDiscountBadge = true,
  itemsVisible = 4,
}) {
  const viewportRef = useRef(null);
  const carouselLabel = title.replace(/ products?$/i, "");

  const scrollProducts = (direction) => {
    const viewport = viewportRef.current;

    if (!viewport) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    viewport.scrollBy({
      left: viewport.clientWidth * 0.8 * direction,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <section
      className="home-section product-carousel-section"
      id={id}
      aria-labelledby={`${id}-heading`}
    >
      <div className="page-container">
        <div className="product-carousel-heading">
          <div className="section-heading">
            {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
            <h2 id={`${id}-heading`}>{title}</h2>
            {description && <p>{description}</p>}
          </div>

          <div className="product-carousel-actions">
            <Link to={viewAllTo} className="text-link">
              {viewAllText} <FaArrowRight aria-hidden="true" />
            </Link>
            <div className="product-carousel-controls">
              <button
                type="button"
                aria-label={`Previous ${carouselLabel} products`}
                onClick={() => scrollProducts(-1)}
              >
                <FaChevronLeft aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label={`Next ${carouselLabel} products`}
                onClick={() => scrollProducts(1)}
              >
                <FaChevronRight aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div
          className="product-carousel-viewport"
          ref={viewportRef}
          role="region"
          aria-label={`${title} products`}
          tabIndex={0}
        >
          <div
            className={`product-carousel-track product-carousel-track-columns-${itemsVisible}`}
          >
            {products.map((product) => (
              <div className="product-carousel-item" key={product.id}>
                <ProductCard
                  product={product}
                  showDiscountBadge={showDiscountBadge}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductCarousel;
