
import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import {
  FaChevronDown,
  FaList,
  FaSlidersH,
  FaTh,
  FaTimes,
} from "react-icons/fa";
import products, { productCategories } from "../data/products";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/useCart";
import "./Products.css";

const catalogViewStateByLocationKey = new Map();
const sortOptions = [
  { value: "default", label: "Sort: Popular", desktopLabel: "Sort By" },
  { value: "low", label: "Price: Low to High", desktopLabel: "Price: Low to High" },
  { value: "high", label: "Price: High to Low", desktopLabel: "Price: High to Low" },
  { value: "name", label: "Name: A to Z", desktopLabel: "Name: A to Z" },
  {
    value: "discount",
    label: "Discount: High to Low",
    desktopLabel: "Discount: High to Low",
  },
];

function Products() {
  const { wishlistIds } = useCart();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [isCategoryMenuOpen, setIsCategoryMenuOpen] = useState(false);
  const [isSortMenuOpen, setIsSortMenuOpen] = useState(false);
  const sortMenuRef = useRef(null);
  const [isListView, setIsListView] = useState(
    () => catalogViewStateByLocationKey.get(location.key)?.isListView ?? false
  );
  const [visibleProductCount, setVisibleProductCount] = useState(
    () =>
      catalogViewStateByLocationKey.get(location.key)?.visibleProductCount ??
      16
  );
  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "All";
  const sort = searchParams.get("sort") || "default";
  const selectedSortOption =
    sortOptions.find((option) => option.value === sort) ?? sortOptions[0];
  const wishlistOnly = searchParams.get("wishlist") === "true";
  const normalizedSearch = search.trim().toLowerCase();
  const activeFilterCount =
    Number(Boolean(normalizedSearch)) +
    Number(category !== "All") +
    Number(wishlistOnly);

  useEffect(() => {
    catalogViewStateByLocationKey.set(location.key, {
      isListView,
      visibleProductCount,
    });
  }, [isListView, location.key, visibleProductCount]);

  useEffect(() => {
    if (!isFiltersOpen && !isSortMenuOpen) {
      return undefined;
    }

    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setIsFiltersOpen(false);
        setIsCategoryMenuOpen(false);
        setIsSortMenuOpen(false);
      }
    };

    const closeOnOutsidePointer = (event) => {
      if (!sortMenuRef.current?.contains(event.target)) {
        setIsSortMenuOpen(false);
      }
    };

    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutsidePointer);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
    };
  }, [isFiltersOpen, isSortMenuOpen]);

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(normalizedSearch) ||
        product.category.toLowerCase().includes(normalizedSearch);

      const matchesCategory =
        category === "All" || product.category === category;
      const matchesWishlist =
        !wishlistOnly || wishlistIds.includes(product.id);

      return matchesSearch && matchesCategory && matchesWishlist;
    });

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === "discount") {
      result.sort((a, b) => {
        const discountA =
          a.oldPrice > a.price ? (a.oldPrice - a.price) / a.oldPrice : 0;
        const discountB =
          b.oldPrice > b.price ? (b.oldPrice - b.price) / b.oldPrice : 0;

        return discountB - discountA;
      });
    }

    return result;
  }, [normalizedSearch, category, sort, wishlistOnly, wishlistIds]);

  const handleCategoryChange = (value) => {
    const updatedSearchParams = new URLSearchParams(searchParams);

    if (value === "All") {
      updatedSearchParams.delete("category");
    } else {
      updatedSearchParams.set("category", value);
    }

    setSearchParams(updatedSearchParams);
  };

  const handleSearchChange = (value) => {
    const updatedSearchParams = new URLSearchParams(searchParams);

    if (value) {
      updatedSearchParams.set("search", value);
    } else {
      updatedSearchParams.delete("search");
    }

    setSearchParams(updatedSearchParams, { replace: true });
  };

  const handleSortChange = (value) => {
    const updatedSearchParams = new URLSearchParams(searchParams);

    if (value === "default") {
      updatedSearchParams.delete("sort");
    } else {
      updatedSearchParams.set("sort", value);
    }

    setSearchParams(updatedSearchParams);
  };

  const clearFilters = () => {
    setIsCategoryMenuOpen(false);
    setSearchParams(wishlistOnly ? { wishlist: "true" } : {});
  };

  return (
    <section className="catalog-page max-w-7xl mx-auto px-6 py-12">

      <div className="catalog-page-heading mb-10">
        <p className="text-blue-600 font-semibold">EXPLORE OUR COLLECTION</p>
        <h1 className="text-4xl font-bold mt-2">
          {wishlistOnly ? "Your Wishlist" : "All Products"}
        </h1>
        <p className="text-gray-500 mt-3">
          {wishlistOnly
            ? "Your saved products, all in one place."
            : "Find the perfect products for your lifestyle."}
        </p>
      </div>

      <div className="catalog-mobile-controls">
        <div className="catalog-mobile-control-row">
          <button
            type="button"
            className="catalog-filter-trigger"
            onClick={() => setIsFiltersOpen(true)}
            aria-haspopup="dialog"
          >
            <FaSlidersH aria-hidden="true" />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="catalog-filter-count">{activeFilterCount}</span>
            )}
          </button>

          <div className="catalog-mobile-sort" ref={sortMenuRef}>
            <button
              type="button"
              className="catalog-mobile-sort-trigger"
              aria-label={`Sort products: ${selectedSortOption.label}`}
              aria-haspopup="listbox"
              aria-expanded={isSortMenuOpen}
              aria-controls="catalog-sort-options"
              onClick={() => setIsSortMenuOpen((isOpen) => !isOpen)}
            >
              <span>{selectedSortOption.label}</span>
              <FaChevronDown aria-hidden="true" />
            </button>
            {isSortMenuOpen && (
              <div
                className="catalog-mobile-sort-menu"
                id="catalog-sort-options"
                role="listbox"
                aria-label="Sort products"
              >
                {sortOptions.map((option) => {
                  const isSelected = sort === option.value;

                  return (
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      className={isSelected ? "is-selected" : ""}
                      key={option.value}
                      onClick={() => {
                        handleSortChange(option.value);
                        setIsSortMenuOpen(false);
                      }}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="catalog-view-toggle" role="group" aria-label="Product layout">
            <button
              type="button"
              onClick={() => setIsListView(false)}
              className={!isListView ? "is-active" : ""}
              aria-label="Grid view"
              aria-pressed={!isListView}
            >
              <FaTh aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setIsListView(true)}
              className={isListView ? "is-active" : ""}
              aria-label="List view"
              aria-pressed={isListView}
            >
              <FaList aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="catalog-mobile-result-row">
          <span>
            Showing {Math.min(visibleProductCount, filteredProducts.length)} of{" "}
            {filteredProducts.length} items
          </span>
          {activeFilterCount > 0 && (
            <button type="button" onClick={clearFilters}>
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Search and Filters */}
      <div className="catalog-desktop-filter-panel bg-white shadow-sm rounded-2xl p-5 mb-8 grid grid-cols-1 md:grid-cols-3 gap-5">

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => handleSearchChange(e.target.value)}
          className="border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-400"
        />

        <select
          value={category}
          onChange={(e) => handleCategoryChange(e.target.value)}
          className="border border-gray-300 rounded-xl px-4 py-3 outline-none"
        >
          <option value="All">All Categories</option>
          {productCategories.map((productCategory) => (
            <option value={productCategory} key={productCategory}>
              {productCategory}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => handleSortChange(e.target.value)}
          className="border border-gray-300 rounded-xl px-4 py-3 outline-none"
        >
          {sortOptions.map((option) => (
            <option value={option.value} key={option.value}>
              {option.desktopLabel}
            </option>
          ))}
        </select>

      </div>

      <div className="catalog-desktop-result-row flex justify-between items-center mb-7">
        <h2 className="text-xl font-semibold">
          Products ({filteredProducts.length})
        </h2>

        <button
          onClick={clearFilters}
          className="text-blue-600 font-medium"
        >
          Clear Filters
        </button>
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (

        <div
          className={`catalog-product-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7${isListView ? " catalog-product-grid--list" : ""}`}
        >

          {filteredProducts.map((product, index) => (
            <div
              className={`catalog-product-item${index >= visibleProductCount ? " is-mobile-hidden" : ""}`}
              key={product.id}
            >
              <ProductCard
                product={product}
              />
            </div>
          ))}

        </div>

      ) : (

        <div className="catalog-empty-state text-center py-20">
          <h2 className="text-2xl font-bold">
            {wishlistOnly ? "Your wishlist is empty" : "No Products Found"}
          </h2>
          <p className="text-gray-500 mt-3">
            {wishlistOnly
              ? "Save products with the heart button and they will appear here."
              : "Try searching with a different product name."}
          </p>
        </div>

      )}

      {filteredProducts.length > visibleProductCount && (
        <button
          type="button"
          className="catalog-load-more"
          onClick={() =>
            setVisibleProductCount((currentCount) =>
              Math.min(currentCount + 12, filteredProducts.length)
            )
          }
        >
          Load more products ({filteredProducts.length - visibleProductCount} remaining)
        </button>
      )}

      {isFiltersOpen && (
        <div
          className="catalog-filter-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setIsFiltersOpen(false);
              setIsCategoryMenuOpen(false);
            }
          }}
        >
          <section
            className="catalog-filter-sheet"
            role="dialog"
            aria-modal="true"
            aria-labelledby="catalog-filter-title"
          >
            <div className="catalog-filter-sheet-header">
              <h2 id="catalog-filter-title">Filters</h2>
              <button
                type="button"
                onClick={() => {
                  setIsFiltersOpen(false);
                  setIsCategoryMenuOpen(false);
                }}
                aria-label="Close filters"
              >
                <FaTimes aria-hidden="true" />
              </button>
            </div>
            <label>
              Search products
              <input
                type="search"
                placeholder="Search products..."
                value={search}
                onChange={(e) => handleSearchChange(e.target.value)}
              />
            </label>
            <div className="catalog-filter-sheet-category">
              <span>Category</span>
              <button
                type="button"
                className="catalog-category-trigger"
                aria-label="Choose category"
                aria-haspopup="listbox"
                aria-expanded={isCategoryMenuOpen}
                aria-controls="catalog-category-options"
                onClick={() =>
                  setIsCategoryMenuOpen((isOpen) => !isOpen)
                }
              >
                <span>{category === "All" ? "All Categories" : category}</span>
                <FaChevronDown aria-hidden="true" />
              </button>
              {isCategoryMenuOpen && (
                <div
                  className="catalog-category-options"
                  id="catalog-category-options"
                  role="listbox"
                  aria-label="Product categories"
                >
                  {["All", ...productCategories].map((productCategory) => {
                    const isSelected = category === productCategory;

                    return (
                      <button
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        className={isSelected ? "is-selected" : ""}
                        key={productCategory}
                        onClick={() => {
                          handleCategoryChange(productCategory);
                          setIsCategoryMenuOpen(false);
                        }}
                      >
                        {productCategory === "All"
                          ? "All Categories"
                          : productCategory}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
            <div className="catalog-filter-sheet-actions">
              <button type="button" onClick={clearFilters}>
                Clear all
              </button>
              <button
                type="button"
                className="catalog-filter-apply"
                onClick={() => {
                  setIsFiltersOpen(false);
                  setIsCategoryMenuOpen(false);
                }}
              >
                Show {filteredProducts.length} products
              </button>
            </div>
          </section>
        </div>
      )}

    </section>
  );
}

export default Products;
