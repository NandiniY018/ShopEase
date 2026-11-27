
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaChevronLeft,
  FaChevronRight,
  FaHeadset,
  FaShippingFast,
  FaShieldAlt,
  FaUndo,
} from "react-icons/fa";
import { useEffect, useState } from "react";
import products, { productCategories } from "../data/products";
import {
  bannerImageMap,
  categoryImageMap,
  offerImageMap,
} from "../data/imageMap";
import ProductCard from "../components/ProductCard";
import ProductCarousel from "../components/ProductCarousel";

const banners = [
  {
    eyebrow: "Limited Time Offer",
    titleStart: "Upgrade Your",
    titleHighlight: "Shopping",
    titleEnd: "Experience",
    description: "Get the best products at unbeatable prices.",
    action: "Explore Products",
    to: "/products",
    image: bannerImageMap.limitedTime,
    offerTop: "Up to",
    offerHighlight: "50% OFF",
    offerLabel: "Up to 50% off",
  },
  {
    eyebrow: "Smart picks, every day",
    titleStart: "Make room for",
    titleHighlight: "better tech",
    titleEnd: "",
    description:
      "Discover useful technology for work, play, and everything in between.",
    action: "Shop Electronics",
    to: "/products?category=Electronics",
    image: bannerImageMap.smartTech,
    offerTop: "Smart",
    offerHighlight: "Deals",
    offerLabel: "Smart tech deals",
  },
  {
    eyebrow: "Fresh styles just landed",
    titleStart: "Find your",
    titleHighlight: "new favourite",
    titleEnd: "",
    description:
      "Refresh your everyday look with styles made for wherever the day takes you.",
    action: "Explore Fashion",
    to: "/products?category=Fashion",
    image: bannerImageMap.fashion,
    offerTop: "Up to",
    offerHighlight: "60% OFF",
    offerLabel: "Up to 60% off",
  },
  {
    eyebrow: "Make home feel even better",
    titleStart: "Find comfort in",
    titleHighlight: "every detail",
    titleEnd: "",
    description:
      "Thoughtful home and living finds for the spaces you love most.",
    action: "Shop Home & Living",
    to: "/products?category=Home%20%26%20Living",
    image: bannerImageMap.homeLiving,
    offerTop: "Fresh",
    offerHighlight: "Finds",
    offerLabel: "Home and living finds",
  },
  {
    eyebrow: "Discover something new",
    titleStart: "Your next",
    titleHighlight: "favourite find",
    titleEnd: "is here",
    description:
      "Explore handpicked collections across tech, style, home and more.",
    action: "Browse New Arrivals",
    to: "/products",
    image: bannerImageMap.storefront,
    offerTop: "Shop",
    offerHighlight: "New",
    offerLabel: "Discover new arrivals",
  },
];

const featuredProductIds = [25, 6, 3, 4, 19, 48, 10, 28];
const featuredProducts = products.filter((product) =>
  featuredProductIds.includes(product.id)
);
const dealProductIds = [46, 42, 47, 5];
const dealProducts = products.filter((product) =>
  dealProductIds.includes(product.id)
);
const trendingProductIds = [1, 2, 12, 18, 39, 43];
const trendingProducts = products.filter((product) =>
  trendingProductIds.includes(product.id)
);
const recommendedProductIds = [13, 17, 26, 34];
const recommendedProducts = products.filter((product) =>
  recommendedProductIds.includes(product.id)
);
const newArrivalProductIds = [41, 44, 49, 50, 45, 40];
const newArrivalProducts = products.filter((product) =>
  newArrivalProductIds.includes(product.id)
);

const campaignBanners = [
  {
    eyebrow: "Big savings, easy shopping",
    title: "The ShopEase Sale",
    description: "Everyday favourites at prices worth a second look.",
    action: "Explore all products",
    to: "/products?sort=discount",
    image: offerImageMap.shopEaseSale,
    className: "campaign-banner-sale",
  },
  {
    eyebrow: "For work, play and everything between",
    title: "Upgrade Your Tech",
    description: "Discover smart picks for your everyday routine.",
    action: "Shop electronics",
    to: "/products?category=Electronics",
    image: offerImageMap.techCampaign,
    className: "campaign-banner-tech",
  },
];

function Home() {
  const [activeBanner, setActiveBanner] = useState(0);
  const [isHeroHovered, setIsHeroHovered] = useState(false);
  const [isHeroFocused, setIsHeroFocused] = useState(false);
  const activeBannerContent = banners[activeBanner];

  useEffect(() => {
    if (
      isHeroHovered ||
      isHeroFocused ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setActiveBanner((currentBanner) => (currentBanner + 1) % banners.length);
    }, 6000);

    return () => window.clearInterval(intervalId);
  }, [isHeroHovered, isHeroFocused]);

  const categories = [
    {
      name: "Electronics",
      color: "#2563eb",
    },
    {
      name: "Fashion",
      color: "#f43f5e",
    },
    {
      name: "Home & Living",
      color: "#f59e0b",
    },
    {
      name: "Beauty",
      color: "#e11d48",
    },
    {
      name: "Sports",
      color: "#4f46e5",
    },
    {
      name: "Accessories",
      color: "#0891b2",
    },
  ];

  const availableCategories = categories.filter((category) =>
    productCategories.includes(category.name)
  );

  return (
    <main>
      <section
        className="hero-section"
        aria-label="Featured collections"
        aria-roledescription="carousel"
        onMouseEnter={() => setIsHeroHovered(true)}
        onMouseLeave={() => setIsHeroHovered(false)}
        onFocus={() => setIsHeroFocused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setIsHeroFocused(false);
          }
        }}
      >
        <div
          className="hero-track"
          style={{ transform: `translateX(-${activeBanner * 100}%)` }}
        >
          {banners.map((banner, index) => {
            const isActive = index === activeBanner;

            return (
              <div
                className={`hero-slide${isActive ? " is-active" : ""}`}
                key={banner.eyebrow}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${banners.length}: ${banner.eyebrow}`}
                aria-hidden={!isActive}
              >
                <img
                  className="hero-slide-background"
                  src={banner.image}
                  alt=""
                  loading={isActive ? "eager" : "lazy"}
                  decoding="async"
                />
                <div className="page-container hero-slide-content">
                  <div className="hero-copy">
                    <p className="hero-eyebrow">{banner.eyebrow}</p>
                    <h1>
                      {banner.titleStart}{" "}
                      <span>{banner.titleHighlight}</span>{" "}
                      {banner.titleEnd}
                    </h1>
                    <p className="hero-description">{banner.description}</p>
                    <Link
                      to={banner.to}
                      className="button-primary hero-button"
                      tabIndex={isActive ? 0 : -1}
                    >
                      {banner.action} <FaArrowRight aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div
          className="hero-showcase-offer"
          aria-label={activeBannerContent.offerLabel}
        >
          <span>{activeBannerContent.offerTop}</span>
          <strong>{activeBannerContent.offerHighlight}</strong>
        </div>

        <div className="hero-carousel-controls">
          <button
            type="button"
            className="hero-carousel-control"
            aria-label="Show previous banner"
            onClick={() =>
              setActiveBanner(
                (currentBanner) =>
                  (currentBanner - 1 + banners.length) % banners.length
              )
            }
          >
            <FaChevronLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            className="hero-carousel-control"
            aria-label="Show next banner"
            onClick={() =>
              setActiveBanner(
                (currentBanner) => (currentBanner + 1) % banners.length
              )
            }
          >
            <FaChevronRight aria-hidden="true" />
          </button>
        </div>

        <div className="hero-pagination" role="group" aria-label="Choose a banner">
          {banners.map((banner, index) => (
            <button
              type="button"
              className={`hero-pagination-dot${index === activeBanner ? " is-active" : ""}`}
              key={banner.eyebrow}
              aria-label={`Show banner ${index + 1}`}
              aria-pressed={index === activeBanner}
              onClick={() => setActiveBanner(index)}
            />
          ))}
        </div>
      </section>

      <section className="home-section" id="shop-by-category">
        <div className="page-container">
          <div className="section-heading section-heading-centered">
            <p className="section-eyebrow">Explore collections</p>
            <h2>Shop by Category</h2>
            <p>Find something you'll love in every collection.</p>
          </div>

          <div className="category-grid">
            {availableCategories.map((category) => {
              const categoryImage = categoryImageMap[category.name];

              return (
                <Link
                  to={`/products?category=${encodeURIComponent(category.name)}`}
                  key={category.name}
                  className="category-card"
                  style={{ "--category-accent": category.color }}
                >
                  <span className="category-image" aria-hidden="true">
                    <img src={categoryImage.src} alt="" loading="lazy" />
                  </span>
                  <span className="category-label">{category.name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="home-section deals-section" id="top-deals">
        <div className="page-container">
          <div className="featured-heading">
            <div className="section-heading">
              <p className="section-eyebrow">Worth a closer look</p>
              <h2>Top Deals &amp; Best Offers</h2>
              <p>Selected finds with savings across the collection.</p>
            </div>
            <Link to="/products?sort=discount" className="text-link">
              View All Deals <FaArrowRight aria-hidden="true" />
            </Link>
          </div>
          <div className="product-grid curated-product-grid">
            {dealProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                showDiscountBadge
              />
            ))}
          </div>
        </div>
      </section>

      <section className="home-section campaign-section" aria-label="ShopEase promotions">
        <div className="page-container campaign-grid">
          {campaignBanners.map((banner) => (
            <article
              className={`campaign-banner ${banner.className}`}
              key={banner.title}
              style={{ "--campaign-image": `url("${banner.image}")` }}
            >
              <div className="campaign-banner-copy">
                <p>{banner.eyebrow}</p>
                <h2>{banner.title}</h2>
                <span>{banner.description}</span>
                <Link to={banner.to}>
                  {banner.action} <FaArrowRight aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="home-section featured-section">
        <div className="page-container">
          <div className="featured-heading">
            <div className="section-heading">
              <h2>Featured Products</h2>
              <p>Handpicked favorites from across our collections.</p>
            </div>

            <Link to="/products" className="text-link">
              View All Products <FaArrowRight aria-hidden="true" />
            </Link>
          </div>

          <div className="product-grid">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                showDiscountBadge
              />
            ))}
          </div>
        </div>
      </section>

      <section className="promo-banner page-container">
        <div className="promo-copy">
          <p className="promo-eyebrow">The new season edit</p>
          <h2>Fashion Sale</h2>
          <p className="promo-offer">Up to 60% OFF</p>
          <p className="promo-description">
            Refresh your style with great deals!
          </p>
          <Link
            to="/products?category=Fashion"
            className="button-primary promo-button"
          >
            Shop Now <FaArrowRight aria-hidden="true" />
          </Link>
        </div>
        <div className="promo-image-wrap">
          <img
            src={offerImageMap.fashionPromo}
            alt="Friends exploring a fashion collection"
            loading="lazy"
            decoding="async"
          />
        </div>
        <span
          className="promo-decoration promo-decoration-one"
          aria-hidden="true"
        />
        <span
          className="promo-decoration promo-decoration-two"
          aria-hidden="true"
        />
      </section>

      <ProductCarousel
        id="trending-products"
        eyebrow="Popular right now"
        title="Trending Products"
        description="Browse popular picks from across the ShopEase collection."
        products={trendingProducts}
        viewAllTo="/products"
        viewAllText="Browse Products"
      />

      <section className="home-section curated-section">
        <div className="page-container">
          <div className="featured-heading">
            <div className="section-heading">
              <p className="section-eyebrow">Picked for your next find</p>
              <h2>Recommended for You</h2>
              <p>A few more favourites selected from different collections.</p>
            </div>
            <Link to="/products" className="text-link">
              Browse Products <FaArrowRight aria-hidden="true" />
            </Link>
          </div>
          <div className="product-grid curated-product-grid">
            {recommendedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                showDiscountBadge
              />
            ))}
          </div>
        </div>
      </section>

      <ProductCarousel
        id="new-arrivals"
        eyebrow="Discover fresh picks"
        title="New Arrivals"
        description="Explore more recently curated products for your next shop."
        products={newArrivalProducts}
        viewAllTo="/products"
        viewAllText="View All Products"
        showDiscountBadge
        itemsVisible={3}
      />

      <section className="home-section benefits-section">
        <div className="page-container">
          <div className="benefits-grid">
            <div className="benefit-card">
              <span className="benefit-icon-wrap" aria-hidden="true">
                <FaShippingFast className="benefit-icon" />
              </span>
              <h3>Fast Delivery</h3>
              <p>Shipping fulfillment is not connected in this demo.</p>
            </div>

            <div className="benefit-card">
              <span className="benefit-icon-wrap" aria-hidden="true">
                <FaShieldAlt className="benefit-icon" />
              </span>
              <h3>Secure Payments</h3>
              <p>Payment processing is not connected in this demo.</p>
            </div>

            <div className="benefit-card">
              <span className="benefit-icon-wrap" aria-hidden="true">
                <FaUndo className="benefit-icon" />
              </span>
              <h3>Easy Returns</h3>
              <p>Return handling is not connected in this demo.</p>
            </div>

            <div className="benefit-card">
              <span className="benefit-icon-wrap" aria-hidden="true">
                <FaHeadset className="benefit-icon" />
              </span>
              <h3>24/7 Support</h3>
              <p>Live customer support is not connected in this demo.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
