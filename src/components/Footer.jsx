import { Link } from "react-router-dom";
import {
  FaArrowUp,
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaShoppingBag,
} from "react-icons/fa";

function Footer() {
  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <footer className="site-footer">
      <div className="page-container footer-content">
        <div className="footer-brand-column">
          <h2 className="footer-brand">
            <FaShoppingBag aria-hidden="true" />
            <span>ShopEase</span>
          </h2>

          <p className="footer-description">
            Discover quality products, explore new collections, and enjoy a
            simple online shopping experience.
          </p>

          <div
            className="footer-social-icons"
            role="img"
            aria-label="Social media platforms: Facebook, Instagram, LinkedIn, and GitHub"
          >
            <span aria-hidden="true"><FaFacebookF /></span>
            <span aria-hidden="true"><FaInstagram /></span>
            <span aria-hidden="true"><FaLinkedinIn /></span>
            <span aria-hidden="true"><FaGithub /></span>
          </div>
        </div>

        <div className="footer-column">
          <h3>Quick links</h3>
          <nav className="footer-links" aria-label="Footer navigation">
            <Link to="/">Home</Link>
            <Link to="/products">Products</Link>
            <Link to="/#shop-by-category">Categories</Link>
            <Link to="/cart">Shopping Cart</Link>
            <Link to="/account">Account</Link>
            <Link to="/orders">My Orders</Link>
          </nav>
        </div>

        <div className="footer-column footer-help-column">
          <h3>Customer service</h3>
          <p className="footer-help-intro">
            Helpful answers for using the ShopEase demo.
          </p>
          <div className="footer-help-list">
            <details>
              <summary>How do I browse products?</summary>
              <p>
                Explore the catalog and its filters on the{" "}
                <Link to="/products">products page</Link>.
              </p>
            </details>
            <details>
              <summary>How does my cart work?</summary>
              <p>
                Add items while browsing, then review them in your{" "}
                <Link to="/cart">shopping cart</Link>.
              </p>
            </details>
            <details>
              <summary>Can I place an order?</summary>
              <p>
                This demo supports browsing and cart management. Checkout,
                payments, shipping, and returns are not connected.
              </p>
            </details>
          </div>
        </div>

        <div className="footer-column footer-about-column">
          <h3>About ShopEase</h3>
          <p className="footer-about">
            An e-commerce storefront project built with:
          </p>
          <div className="footer-tech-tags" aria-label="Technologies used">
            <span>React.js</span>
            <span>JavaScript</span>
            <span>Tailwind CSS</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="page-container footer-bottom-content">
          <p>© 2026 ShopEase. All rights reserved.</p>
          <button
            type="button"
            className="footer-back-to-top"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            Back to top <FaArrowUp aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
