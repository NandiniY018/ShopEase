import { Link } from "react-router-dom";
import { FaArrowRight, FaBoxOpen } from "react-icons/fa";

function Orders() {
  return (
    <main className="account-page">
      <div className="page-container">
        <header className="account-page-heading">
          <p className="section-eyebrow">Your ShopEase profile</p>
          <h1>My Orders</h1>
          <p>Order history is shown here in the account demo.</p>
        </header>

        <section className="orders-empty-panel" aria-labelledby="orders-empty-title">
          <span className="orders-empty-icon" aria-hidden="true">
            <FaBoxOpen />
          </span>
          <h2 id="orders-empty-title">No orders yet</h2>
          <p>
            Checkout is a demo feature and does not create real orders. Your
            cart and product browsing still work as usual.
          </p>
          <Link to="/products" className="button-primary">
            Explore products <FaArrowRight aria-hidden="true" />
          </Link>
        </section>
      </div>
    </main>
  );
}

export default Orders;
