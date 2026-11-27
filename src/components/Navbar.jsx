
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FaArrowRight,
  FaHome,
  FaHistory,
  FaHeart,
  FaSearch,
  FaShoppingBag,
  FaShoppingCart,
  FaTh,
  FaTimes,
  FaUser,
  FaUserCircle,
  FaBoxOpen,
} from "react-icons/fa";
import { useCart } from "../context/useCart";
import { useEffect, useRef, useState } from "react";
import products, { productCategories } from "../data/products";

const SEARCH_HISTORY_KEY = "shopease-recent-searches";
const SEARCH_HISTORY_LIMIT = 5;

function readRecentSearches() {
  try {
    const storedSearches = window.localStorage.getItem(SEARCH_HISTORY_KEY);
    const parsedSearches = storedSearches ? JSON.parse(storedSearches) : [];

    if (!Array.isArray(parsedSearches)) {
      return [];
    }

    const validSearches = parsedSearches
      .filter((search) => typeof search === "string" && search.trim())
      .map((search) => search.trim());
    const uniqueSearches = validSearches.filter(
      (search, index) =>
        validSearches.findIndex(
          (item) => item.toLowerCase() === search.toLowerCase()
        ) === index
    );

    return uniqueSearches.slice(0, SEARCH_HISTORY_LIMIT);
  } catch (error) {
    console.error("Unable to load ShopEase search history.", error);
    return [];
  }
}

function saveRecentSearches(searches) {
  try {
    window.localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(searches));
  } catch (error) {
    console.error("Unable to save ShopEase search history.", error);
  }
}

function Navbar() {
  const { cartCount, wishlistCount } = useCart();
  const [search, setSearch] = useState("");
  const [recentSearches, setRecentSearches] = useState(readRecentSearches);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeSuggestionIndex, setActiveSuggestionIndex] = useState(-1);
  const searchFormRef = useRef(null);
  const searchInputRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const isWishlistPage =
    location.pathname === "/products" &&
    new URLSearchParams(location.search).get("wishlist") === "true";
  const showMobileNavigation = !location.pathname.startsWith("/product/");
  const normalizedSearch = search.trim().toLowerCase();

  const matchingProducts = normalizedSearch
    ? products
        .filter(
          (product) =>
            product.name.toLowerCase().includes(normalizedSearch) ||
            product.category.toLowerCase().includes(normalizedSearch)
        )
        .slice(0, 5)
    : [];
  const matchingSearches = recentSearches.filter((recentSearch) =>
    recentSearch.toLowerCase().includes(normalizedSearch)
  );
  const suggestionCount = matchingProducts.length + matchingSearches.length;

  useEffect(() => {
    if (!isSearchOpen) {
      return undefined;
    }

    const closeOnOutsideClick = (event) => {
      if (!searchFormRef.current?.contains(event.target)) {
        setIsSearchOpen(false);
        setActiveSuggestionIndex(-1);
      }
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, [isSearchOpen]);

  useEffect(() => {
    document.body.classList.toggle(
      "has-mobile-bottom-navigation",
      showMobileNavigation
    );

    return () =>
      document.body.classList.remove("has-mobile-bottom-navigation");
  }, [showMobileNavigation]);

  const recordSearch = (query) => {
    const updatedSearches = [
      query,
      ...recentSearches.filter(
        (recentSearch) => recentSearch.toLowerCase() !== query.toLowerCase()
      ),
    ].slice(0, SEARCH_HISTORY_LIMIT);

    setRecentSearches(updatedSearches);
    saveRecentSearches(updatedSearches);
  };

  const closeSearch = () => {
    setIsSearchOpen(false);
    setActiveSuggestionIndex(-1);
  };

  const submitSearch = (searchTerm) => {
    const query = searchTerm.trim();

    if (!query) {
      return;
    }

    recordSearch(query);
    setSearch("");
    closeSearch();

    const searchParams = new URLSearchParams(
      location.pathname === "/products" ? location.search : ""
    );
    searchParams.set("search", query);
    navigate(`/products?${searchParams.toString()}`);
  };

  const openProduct = (product) => {
    recordSearch(product.name);
    setSearch("");
    closeSearch();
    navigate(`/product/${product.id}`, {
      state: {
        from: location.pathname + location.search + location.hash,
      },
    });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    submitSearch(search);
  };

  const handleSearchKeyDown = (e) => {
    if (e.key === "Escape") {
      setIsSearchOpen(false);
      setActiveSuggestionIndex(-1);
      return;
    }

    if (suggestionCount === 0) {
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIsSearchOpen(true);
      setActiveSuggestionIndex((currentIndex) =>
        (currentIndex + 1) % suggestionCount
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIsSearchOpen(true);
      setActiveSuggestionIndex((currentIndex) =>
        currentIndex <= 0 ? suggestionCount - 1 : currentIndex - 1
      );
    }
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    saveRecentSearches([]);
    setActiveSuggestionIndex(-1);
  };

  const removeRecentSearch = (recentSearch) => {
    const updatedSearches = recentSearches.filter(
      (item) => item.toLowerCase() !== recentSearch.toLowerCase()
    );
    setRecentSearches(updatedSearches);
    saveRecentSearches(updatedSearches);
    setActiveSuggestionIndex(-1);
  };

  const clearSearchInput = () => {
    setSearch("");
    setActiveSuggestionIndex(-1);
    setIsSearchOpen(true);
    searchInputRef.current?.focus();
  };

  return (
    <header className="marketplace-header">
      <nav className="site-navbar" aria-label="Shopping controls">
        <div className="page-container navbar-content">
          <Link to="/" className="navbar-brand">
            <span className="navbar-brand-icon">
              <FaShoppingBag aria-hidden="true" />
            </span>
            ShopEase
          </Link>

          <form
            ref={searchFormRef}
            onSubmit={handleSearch}
            className="navbar-search"
            role="search"
          >
          <FaSearch className="text-gray-400" />

          <input
            ref={searchInputRef}
            type="text"
            placeholder="Search products..."
            aria-label="Search products"
            aria-autocomplete="list"
            aria-expanded={isSearchOpen}
            aria-controls={isSearchOpen ? "navbar-search-history" : undefined}
            aria-activedescendant={
              activeSuggestionIndex >= 0
                ? `navbar-search-option-${activeSuggestionIndex}`
                : undefined
            }
            value={search}
            onFocus={() => setIsSearchOpen(true)}
            onKeyDown={handleSearchKeyDown}
            onChange={(e) => {
              setSearch(e.target.value);
              setActiveSuggestionIndex(-1);
              setIsSearchOpen(true);
            }}
          />

          {search && (
            <button
              type="button"
              className="navbar-search-input-clear"
              aria-label="Clear search"
              onPointerDown={(e) => e.preventDefault()}
              onClick={clearSearchInput}
            >
              <FaTimes aria-hidden="true" />
            </button>
          )}

          <button
            type="submit"
            className="navbar-search-submit"
            aria-label="Submit product search"
          >
            <FaArrowRight aria-hidden="true" />
          </button>

            {isSearchOpen && (
              <div
                className="navbar-search-dropdown"
                id="navbar-search-history"
                role="listbox"
                aria-label={normalizedSearch ? "Search suggestions" : "Recent searches"}
              >
              <div className="navbar-search-dropdown-header">
                <span>{normalizedSearch ? "Suggestions" : "Recent searches"}</span>
                {recentSearches.length > 0 && (
                  <button
                    type="button"
                    className="navbar-search-clear"
                    onClick={clearRecentSearches}
                  >
                    Clear all
                  </button>
                )}
              </div>

              {matchingProducts.length > 0 && (
                <div className="navbar-search-group" role="group" aria-label="Products">
                  <p className="navbar-search-section-label">Products</p>
                  {matchingProducts.map((product, index) => (
                    <button
                      type="button"
                      className={`navbar-product-option${activeSuggestionIndex === index ? " is-active" : ""}`}
                      id={`navbar-search-option-${index}`}
                      role="option"
                      aria-selected={activeSuggestionIndex === index}
                      key={product.id}
                      onPointerDown={(e) => e.preventDefault()}
                      onMouseEnter={() => setActiveSuggestionIndex(index)}
                      onClick={() => openProduct(product)}
                    >
                      <img src={product.image} alt="" />
                      <span className="navbar-product-option-info">
                        <span className="navbar-product-option-name">{product.name}</span>
                        <span className="navbar-product-option-category">{product.category}</span>
                      </span>
                      <span className="navbar-product-option-price">
                        ₹{product.price.toLocaleString("en-IN")}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {matchingSearches.length > 0 && (
                <div className="navbar-search-group" role="group" aria-label="Recent searches">
                  {normalizedSearch && (
                    <p className="navbar-search-section-label">Recent searches</p>
                  )}
                  {matchingSearches.map((recentSearch, index) => {
                    const suggestionIndex = matchingProducts.length + index;

                    return (
                      <div className="navbar-history-option-row" key={recentSearch}>
                        <button
                          type="button"
                          className={`navbar-search-option${activeSuggestionIndex === suggestionIndex ? " is-active" : ""}`}
                          id={`navbar-search-option-${suggestionIndex}`}
                          role="option"
                          aria-selected={activeSuggestionIndex === suggestionIndex}
                          onPointerDown={(e) => e.preventDefault()}
                          onMouseEnter={() => setActiveSuggestionIndex(suggestionIndex)}
                          onClick={() => submitSearch(recentSearch)}
                        >
                          <FaHistory aria-hidden="true" />
                          <span>{recentSearch}</span>
                          <FaArrowRight className="navbar-search-option-arrow" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          className="navbar-search-remove"
                          aria-label={`Remove ${recentSearch} from recent searches`}
                          onPointerDown={(e) => e.preventDefault()}
                          onClick={() => removeRecentSearch(recentSearch)}
                        >
                          <FaTimes aria-hidden="true" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}

              {normalizedSearch && matchingProducts.length === 0 && (
                <p className="navbar-search-empty">No matching products.</p>
              )}
              {!normalizedSearch &&
                matchingSearches.length === 0 &&
                matchingProducts.length === 0 && (
                  <p className="navbar-search-empty">
                    Your recent searches will appear here.
                  </p>
                )}
              </div>
            )}
          </form>

          <div className="navbar-actions">
            <Link
              to="/products?wishlist=true"
              className="navbar-action navbar-wishlist"
              aria-label={`Wishlist, ${wishlistCount} items`}
            >
              <span className="navbar-wishlist-icon">
                <FaHeart aria-hidden="true" />
                {wishlistCount > 0 && (
                  <span
                    className="wishlist-count"
                    key={wishlistCount}
                    aria-hidden="true"
                  >
                    <span className="cart-count-value">{wishlistCount}</span>
                  </span>
                )}
              </span>
              <span className="navbar-action-label">Wishlist</span>
            </Link>
            <Link
              to="/account"
              className="navbar-action navbar-account"
              aria-label="Account"
            >
              <FaUserCircle aria-hidden="true" />
              <span className="navbar-action-label">Account</span>
            </Link>
            <Link
              to="/orders"
              className="navbar-action navbar-orders"
              aria-label="My Orders"
            >
              <FaBoxOpen aria-hidden="true" />
              <span className="navbar-action-label">My Orders</span>
            </Link>
            <Link
              to="/cart"
              className="navbar-action navbar-cart"
              aria-label={`Cart, ${cartCount} items`}
            >
              <span
                className={`navbar-cart-icon${cartCount > 0 ? " is-animated" : ""}`}
                key={cartCount}
              >
                <FaShoppingCart aria-hidden="true" />
                <span
                  className={`cart-count${cartCount > 0 ? " is-animated" : ""}`}
                  key={cartCount}
                  aria-hidden="true"
                >
                  <span className="cart-count-value">{cartCount}</span>
                </span>
              </span>
              <span className="navbar-action-label">Cart</span>
            </Link>
          </div>
        </div>
      </nav>

      <nav className="marketplace-category-nav" aria-label="Browse categories">
        <div className="page-container marketplace-category-links">
          <Link to="/">Home</Link>
          <Link to="/#shop-by-category">All Categories</Link>
          {productCategories.map((category) => (
            <Link
              to={`/products?category=${encodeURIComponent(category)}`}
              key={category}
            >
              {category}
            </Link>
          ))}
        </div>
      </nav>

      {showMobileNavigation && (
        <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
          <Link
            to="/"
            className={location.pathname === "/" ? "is-active" : ""}
            aria-current={location.pathname === "/" ? "page" : undefined}
          >
            <FaHome aria-hidden="true" />
            <span>Home</span>
          </Link>
          <Link
            to="/products"
            className={
              location.pathname === "/products" && !isWishlistPage
                ? "is-active"
                : ""
            }
            aria-current={
              location.pathname === "/products" && !isWishlistPage
                ? "page"
                : undefined
            }
          >
            <FaTh aria-hidden="true" />
            <span>Catalog</span>
          </Link>
          <Link
            to="/products?wishlist=true"
            className={isWishlistPage ? "is-active" : ""}
            aria-current={isWishlistPage ? "page" : undefined}
            aria-label={`Wishlist, ${wishlistCount} items`}
          >
            <span className="mobile-bottom-nav-icon">
              <FaHeart aria-hidden="true" />
              {wishlistCount > 0 && (
                <span
                  className="mobile-bottom-nav-badge"
                  key={wishlistCount}
                  aria-hidden="true"
                >
                  <span className="cart-count-value">{wishlistCount}</span>
                </span>
              )}
            </span>
            <span>Wishlist</span>
          </Link>
          <Link
            to="/cart"
            className={location.pathname === "/cart" ? "is-active" : ""}
            aria-current={location.pathname === "/cart" ? "page" : undefined}
            aria-label={`Cart, ${cartCount} items`}
          >
            <span
              className={`mobile-bottom-nav-icon${cartCount > 0 ? " is-cart-animated" : ""}`}
              key={cartCount}
            >
              <FaShoppingCart aria-hidden="true" />
              {cartCount > 0 && (
                <span
                  className="mobile-bottom-nav-badge"
                  key={cartCount}
                >
                  <span className="cart-count-value">{cartCount}</span>
                </span>
              )}
            </span>
            <span>Cart</span>
          </Link>
          <Link
            to="/account"
            className={
              location.pathname === "/account" || location.pathname === "/orders"
                ? "is-active"
                : ""
            }
            aria-current={
              location.pathname === "/account" || location.pathname === "/orders"
                ? "page"
                : undefined
            }
          >
            <FaUser aria-hidden="true" />
            <span>Profile</span>
          </Link>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
