import { Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaArrowRight,
  FaMinus,
  FaPlus,
  FaShoppingCart,
  FaTrash,
} from "react-icons/fa";
import { useCart } from "../context/useCart";
import { productImageMap } from "../data/imageMap";

function formatPrice(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function Cart() {
  const { cart, cartCount, removeFromCart, updateQuantity, total } = useCart();
  const subtotal = cart.reduce(
    (sum, item) => sum + Math.max(item.price, item.oldPrice ?? item.price) * item.quantity,
    0
  );
  const discount = cart.reduce(
    (sum, item) => sum + Math.max(0, (item.oldPrice ?? item.price) - item.price) * item.quantity,
    0
  );
  const shipping = 0;
  const orderTotal = total + shipping;

  return (
    <main className="cart-page">
      <header className="cart-header">
        <div>
          <div className="cart-title-row">
            <h1>Shopping Cart</h1>
            <span className="cart-item-count">
              {cartCount} {cartCount === 1 ? "item" : "items"}
            </span>
          </div>
          <p>Review your items and complete your order.</p>
        </div>

        <Link to="/products" className="cart-continue-link">
          <FaArrowLeft aria-hidden="true" />
          Continue shopping
        </Link>
      </header>

      {cart.length === 0 ? (
        <section className="cart-empty-state" aria-labelledby="cart-empty-title">
          <div className="cart-empty-icon">
            <FaShoppingCart aria-hidden="true" />
          </div>
          <h2 id="cart-empty-title">Your cart is currently empty</h2>
          <p>Looks like you haven't found your favourites yet. There are plenty of great finds waiting for you.</p>
          <Link to="/products" className="button-primary cart-empty-button">
            Continue shopping <FaArrowRight aria-hidden="true" />
          </Link>
        </section>
      ) : (
        <div className="cart-layout">
          <section className="cart-items" aria-label="Products in your cart">
            {cart.map((item) => (
              <article className="cart-item" key={item.id}>
                <Link to={`/product/${item.id}`} className="cart-item-image-link">
                <img
                  className="cart-item-image"
                  src={productImageMap[item.id].src}
                  alt={item.name}
                />
              </Link>
                <div className="cart-item-info">
                  <p className="cart-item-category">{item.category}</p>
                  <h2>
                    <Link to={`/product/${item.id}`} className="cart-product-link">
                      {item.name}
                    </Link>
                  </h2>
                  <p className="cart-unit-price">{formatPrice(item.price)} <span>each</span></p>
                </div>

                <div className="cart-quantity" aria-label={`Quantity for ${item.name}`}>
                  <button
                    type="button"
                    className="quantity-button"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                    aria-label={`Decrease quantity of ${item.name}`}
                  >
                    <FaMinus aria-hidden="true" />
                  </button>
                  <span className="quantity-value" aria-live="polite">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    className="quantity-button"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    aria-label={`Increase quantity of ${item.name}`}
                  >
                    <FaPlus aria-hidden="true" />
                  </button>
                </div>

                <div className="cart-item-subtotal">
                  <span>Item total</span>
                  <strong>{formatPrice(item.price * item.quantity)}</strong>
                </div>

                <button
                  type="button"
                  className="cart-remove-button"
                  onClick={() => removeFromCart(item.id)}
                  aria-label={`Remove ${item.name} from cart`}
                  title={`Remove ${item.name}`}
                >
                  <FaTrash aria-hidden="true" />
                </button>
              </article>
            ))}
          </section>

          <aside className="order-summary" aria-labelledby="order-summary-title">
            <h2 id="order-summary-title">Order summary</h2>
            <p className="summary-item-count">
              {cartCount} {cartCount === 1 ? "item" : "items"} in your order
            </p>

            <div className="summary-rows" aria-live="polite">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="summary-row summary-discount">
                  <span>Product savings</span>
                  <span>−{formatPrice(discount)}</span>
                </div>
              )}
              <div className="summary-row">
                <span>Shipping</span>
                <span className="summary-free">FREE</span>
              </div>
            </div>

            <div className="summary-total">
              <span>Total</span>
              <strong>{formatPrice(orderTotal)}</strong>
            </div>

            <p className="summary-note">Free shipping on every order. No payment is collected in this demo.</p>
            <button
              type="button"
              onClick={() => alert("Thank you! Checkout is a demo feature.")}
              className="checkout-button"
            >
              Proceed to Checkout <FaArrowRight aria-hidden="true" />
            </button>
            <Link to="/products" className="summary-continue-link">
              Continue shopping
            </Link>
          </aside>
        </div>
      )}
    </main>
  );
}

export default Cart;
