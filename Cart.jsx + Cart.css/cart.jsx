import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import "./Cart.css";

const TBC_LOGO_SRC =
  "data:image/png;base64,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";

export default function Cart() {
  const navigate = useNavigate();

  const currentUser = (() => {
    try {
      return JSON.parse(localStorage.getItem("apios_user")) || null;
    } catch {
      return null;
    }
  })();

  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("apios_cart")) || [];
    } catch {
      return [];
    }
  });

  const [fullName, setFullName] = useState(currentUser?.name || "");
  const [phone, setPhone] = useState(currentUser?.phone || "");
  const [address, setAddress] = useState(currentUser?.address || "");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null);
  const [modalData, setModalData] = useState(null);

  useEffect(() => {
    localStorage.setItem("apios_cart", JSON.stringify(cart));
  }, [cart]);

  const showToast = (message, isWarning = false) => {
    setToast({ message, isWarning });
    setTimeout(() => setToast(null), 2600);
  };

  const handleCardNumberChange = (e) => {
    const digits = e.target.value.replace(/\D/g, "").slice(0, 16);
    setCardNumber(digits.replace(/(.{4})/g, "$1 ").trim());
  };

  const handleCardExpiryChange = (e) => {
    let digits = e.target.value.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 3) {
      digits = `${digits.slice(0, 2)}/${digits.slice(2)}`;
    }
    setCardExpiry(digits);
  };

  const handleCardCvvChange = (e) => {
    setCardCvv(e.target.value.replace(/\D/g, "").slice(0, 3));
  };

  const handleRemoveFromCart = (index) => {
    setCart((prev) => prev.filter((_, idx) => idx !== index));
    showToast("სუნამო წაიშალა კალათიდან");
  };

  const total = cart.reduce((sum, item) => sum + Number(item.price || 0), 0);
  const isCard = paymentMethod === "card";

  const handleCheckout = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("apios_token");
    if (!token && !currentUser) {
      showToast("შეკვეთისთვის ჯერ გაიარეთ ავტორიზაცია!", true);
      setTimeout(() => navigate("/auth"), 1400);
      return;
    }

    if (cart.length === 0) return;

    const orderPayload = {
      customer: fullName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      payment: isCard ? "ბარათით (გადახდილია)" : "ნაღდით (კურიერთან)",
      items: cart.map((item) => ({
        productId: item._id || item.id,
        brand: item.brand,
        name: item.name,
        price: Number(item.price),
        image: item.image,
      })),
      total,
      status: "გაფორმებულია",
    };

    setSubmitting(true);
    let savedOrder = null;

    try {
      const { data } = await api.post("/orders", orderPayload);
      savedOrder = data?.order || data;
    } catch {
      // Fallback ლოკალურ ისტორიაში, თუ Back-End ჯერ არ არის ჩართული
      const existingOrders = JSON.parse(localStorage.getItem("apios_orders")) || [];
      savedOrder = {
        ...orderPayload,
        id: Math.floor(10000 + Math.random() * 90000),
        email: currentUser?.email || "",
        date: new Date().toLocaleDateString("ka-GE"),
      };
      existingOrders.push(savedOrder);
      localStorage.setItem("apios_orders", JSON.stringify(existingOrders));
    } finally {
      setSubmitting(false);
    }

    const orderId = savedOrder?.id || savedOrder?._id || Math.floor(10000 + Math.random() * 90000);
    setCart([]);
    localStorage.setItem("apios_cart", JSON.stringify([]));

    setPhone("");
    setAddress("");
    setCardNumber("");
    setCardExpiry("");
    setCardCvv("");

    setModalData({
      title: isCard ? "გადახდა წარმატებით დადასტურდა!" : "შეკვეთა გაფორმებულია!",
      text: `მადლობა, ${orderPayload.customer}! თქვენი შეკვეთა ($${total.toFixed(
        2
      )}) მიღებულია და მალე მოგივათ მისამართზე: ${orderPayload.address}.`,
      orderId: `შეკვეთა #${orderId}`,
    });
  };

  return (
    <div className="apios-cart">
      <nav className="navbar">
        <div className="nav-container">
          <div className="brand-group">
            <Link to="/" className="logo-text">
              APIOS
            </Link>
            <a
              href="https://www.tbceducation.ge/"
              target="_blank"
              rel="noopener noreferrer"
              className="tbc-logo-box"
            >
              <img src={TBC_LOGO_SRC} alt="TBC Logo" />
            </a>
          </div>

          <ul className="nav-links">
            <li>
              <Link to="/">მთავარი</Link>
            </li>
            <li>
              <Link to="/shop">მაღაზია</Link>
            </li>
            <li>
              <Link to="/ai">AI კონსულტანტი</Link>
            </li>
            <li>
              <Link to="/auth">ავტორიზაცია</Link>
            </li>
            <li>
              <Link to="/cart" className="active">
                კალათა ({cart.length})
              </Link>
            </li>
            <li>
              <Link to="/profile">პროფილი</Link>
            </li>
          </ul>
        </div>
      </nav>

      <main className="container">
        <div className="page-header">
          <h1>შენი კალათა</h1>
          <p>გადაამოწმე არჩეული სუნამოები და გააფორმე საბოლოო შეკვეთა</p>
        </div>

        <div className="checkout-grid">
          <section className="panel">
            <h2>დამატებული სუნამოები</h2>
            <div className="cart-list">
              {cart.length === 0 ? (
                <div className="empty-cart">
                  <p>შენი კალათა ცარიელია.</p>
                  <Link to="/shop">მაღაზიაში გადასვლა</Link>
                </div>
              ) : (
                cart.map((item, index) => (
                  <div className="cart-item" key={`${item._id || item.id || item.name}-${index}`}>
                    <div className="cart-item-img">
                      <img src={item.image} alt={item.name} />
                    </div>
                    <div className="cart-item-info">
                      <div className="brand">{item.brand}</div>
                      <h3>{item.name}</h3>
                      <div className="item-price">${Number(item.price).toFixed(2)}</div>
                    </div>
                    <button
                      type="button"
                      className="remove-btn"
                      onClick={() => handleRemoveFromCart(index)}
                    >
                      წაშლა
                    </button>
                  </div>
                ))
              )}
            </div>
          </section>

          <section className="panel">
            <h2>საბოლოო ყიდვა</h2>
            <form onSubmit={handleCheckout}>
              <div className="form-group">
                <label htmlFor="full-name">სახელი და გვარი</label>
                <input
                  type="text"
                  id="full-name"
                  placeholder="მაგ: დავით კაპანაძე"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">ტელეფონის ნომერი</label>
                <input
                  type="tel"
                  id="phone"
                  placeholder="599 12 34 56"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="address">საცხოვრებელი მისამართი</label>
                <input
                  type="text"
                  id="address"
                  placeholder="ქალაქი, ქუჩა, ბინა"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="payment-method">გადახდის მეთოდი</label>
                <select
                  id="payment-method"
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                >
                  <option value="card">ბარათით გადახდა (ონლაინ)</option>
                  <option value="cash">კურიერთან გადახდა (ნაღდით)</option>
                </select>
              </div>

              {isCard && (
                <div className="card-details">
                  <div className="form-group">
                    <label htmlFor="card-number">ბარათის ნომერი</label>
                    <input
                      type="text"
                      id="card-number"
                      placeholder="0000 0000 0000 0000"
                      maxLength={19}
                      inputMode="numeric"
                      value={cardNumber}
                      onChange={handleCardNumberChange}
                      required={isCard}
                    />
                  </div>

                  <div className="card-row">
                    <div className="form-group">
                      <label htmlFor="card-expiry">ვადა</label>
                      <input
                        type="text"
                        id="card-expiry"
                        placeholder="MM/YY"
                        maxLength={5}
                        inputMode="numeric"
                        value={cardExpiry}
                        onChange={handleCardExpiryChange}
                        required={isCard}
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="card-cvv">CVV</label>
                      <input
                        type="text"
                        id="card-cvv"
                        placeholder="123"
                        maxLength={3}
                        inputMode="numeric"
                        value={cardCvv}
                        onChange={handleCardCvvChange}
                        required={isCard}
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="summary-row">
                <span>პროდუქტების რაოდენობა</span>
                <span>{cart.length} ცალი</span>
              </div>
              <div className="summary-row">
                <span>მიწოდება</span>
                <span>უფასო</span>
              </div>
              <div className="summary-total">
                <span>ჯამური ფასი</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <button
                type="submit"
                className="checkout-btn"
                disabled={cart.length === 0 || submitting}
              >
                {submitting
                  ? "მუშავდება..."
                  : isCard
                  ? "გადახდის დადასტურება"
                  : "ყიდვის დადასტურება"}
              </button>
            </form>
          </section>
        </div>
      </main>

      {modalData && (
        <div className="modal-overlay show">
          <div className="modal-card">
            <div className="modal-icon">✓</div>
            <h2>{modalData.title}</h2>
            <p>{modalData.text}</p>
            <div className="order-badge">{modalData.orderId}</div>
            <div className="modal-actions">
              <Link
                to="/"
                className="modal-btn-primary"
                onClick={() => setModalData(null)}
              >
                მთავარ გვერდზე
              </Link>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className={`toast ${toast.isWarning ? "warning" : ""}`}>
          {toast.message}
        </div>
      )}

      <footer className="site-footer">
        <div className="footer-line" />
        <div className="footer-content">
          <div className="footer-col">
            <h4>ჩვენი სამუშაო ადგილი</h4>
            <p>თბილისი, ტექნოპარკის ინოვაციების ცენტრი.</p>
          </div>
          <div className="footer-col">
            <h4>პროექტზე მუშაობდნენ</h4>
            <p>დავით კაპანაძე და TBC ტექ სკოლა</p>
          </div>
        </div>
      </footer>
    </div>
  );
}