import { useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaBoxOpen, FaShoppingCart } from "react-icons/fa";

function Account() {
  const [email, setEmail] = useState("");
  const [previewEmail, setPreviewEmail] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setPreviewEmail(email.trim());
  };

  return (
    <main className="account-page">
      <div className="page-container">
        <header className="account-page-heading">
          <p className="section-eyebrow">Your ShopEase profile</p>
          <h1>Login / Account</h1>
          <p>
            This is a local demo preview. No password, account, or personal
            information is sent to a server or saved.
          </p>
        </header>

        <div className="account-page-grid">
          <section className="account-panel" aria-labelledby="account-preview-title">
            <h2 id="account-preview-title">Preview your account</h2>
            <p>
              Enter an email to preview the signed-in state. Real account
              authentication is not connected in this demo.
            </p>
            <form className="account-preview-form" onSubmit={handleSubmit}>
              <label htmlFor="account-preview-email">Email address</label>
              <input
                id="account-preview-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                required
              />
              <button type="submit" className="button-primary">
                Continue in demo <FaArrowRight aria-hidden="true" />
              </button>
            </form>
            {previewEmail && (
              <p className="account-preview-status" role="status">
                Demo preview active for {previewEmail}. This is not a real
                sign-in.
              </p>
            )}
          </section>

          <aside className="account-shortcuts" aria-label="Shopping shortcuts">
            <Link to="/orders">
              <FaBoxOpen aria-hidden="true" />
              <span>
                <strong>My Orders</strong>
                <small>View demo order history</small>
              </span>
              <FaArrowRight aria-hidden="true" />
            </Link>
            <Link to="/cart">
              <FaShoppingCart aria-hidden="true" />
              <span>
                <strong>Shopping Cart</strong>
                <small>Review your cart items</small>
              </span>
              <FaArrowRight aria-hidden="true" />
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default Account;
