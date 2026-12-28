import React, { useState, useEffect, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import "./Profile.css";

const TBC_LOGO_SRC =
  "data:image/png;base64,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";

function readLocalUser() {
  try {
    return JSON.parse(localStorage.getItem("apios_user")) || null;
  } catch {
    return null;
  }
}

function readLocalCart() {
  try {
    return JSON.parse(localStorage.getItem("apios_cart")) || [];
  } catch {
    return [];
  }
}

function readLocalOrders(email) {
  try {
    const allOrders = JSON.parse(localStorage.getItem("apios_orders")) || [];
    if (!email) return allOrders;
    return allOrders.filter((o) => o.email === email);
  } catch {
    return [];
  }
}

export default function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(() => readLocalUser());
  const [orders, setOrders] = useState(() => readLocalOrders(readLocalUser()?.email));
  const [cart] = useState(() => readLocalCart());

  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [address, setAddress] = useState(user?.address || "");
  const [scentPref, setScentPref] = useState(user?.scentPref || "");

  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2400);
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("apios_token");
    if (!user && !token) {
      navigate("/auth", { replace: true });
    }
  }, [user, navigate]);

  useEffect(() => {
    let active = true;

    const loadRemoteProfileAndOrders = async () => {
      const token = localStorage.getItem("apios_token");
      if (!token) return;

      try {
        const [userRes, ordersRes] = await Promise.all([
          api.get("/users/me"),
          api.get("/orders/my"),
        ]);

        if (!active) return;

        if (userRes?.data) {
          const remoteUser = userRes.data.user || userRes.data;
          setUser(remoteUser);
          setName(remoteUser.name || "");
          setPhone(remoteUser.phone || "");
          setAddress(remoteUser.address || "");
          setScentPref(remoteUser.scentPref || "");
          localStorage.setItem("apios_user", JSON.stringify(remoteUser));
        }

        if (Array.isArray(ordersRes?.data)) {
          setOrders(ordersRes.data);
        } else if (Array.isArray(ordersRes?.data?.orders)) {
          setOrders(ordersRes.data.orders);
        }
      } catch {
        // Fallback: რჩება localStorage-ის მონაცემები, თუ Back-End ჯერ არ არის ჩართული
      }
    };

    loadRemoteProfileAndOrders();
    return () => {
      active = false;
    };
  }, []);

  const handleAvatarChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async () => {
      const avatarDataUrl = reader.result;
      const updated = { ...(readLocalUser() || {}), avatar: avatarDataUrl };
      localStorage.setItem("apios_user", JSON.stringify(updated));
      setUser(updated);

      try {
        await api.patch("/users/me", { avatar: avatarDataUrl });
      } catch {
        // ლოკალურად უკვე შენახულია
      }
      showToast("პროფილის ფოტო განახლდა!");
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);

    const payload = {
      name: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      scentPref,
    };

    const updated = { ...(readLocalUser() || {}), ...payload };
    localStorage.setItem("apios_user", JSON.stringify(updated));
    setUser(updated);

    try {
      const { data } = await api.patch("/users/me", payload);
      const serverUser = data?.user || data;
      if (serverUser && typeof serverUser === "object") {
        const merged = { ...updated, ...serverUser };
        localStorage.setItem("apios_user", JSON.stringify(merged));
        setUser(merged);
      }
    } catch {
      // Fallback ლოკალურად უკვე შესრულდა
    } finally {
      setSaving(false);
    }

    showToast("მონაცემები წარმატებით შეინახა!");
  };

  const handleLogout = () => {
    localStorage.removeItem("apios_user");
    localStorage.removeItem("apios_token");
    navigate("/auth");
  };

  const totalSpent = orders.reduce((sum, o) => sum + Number(o.total || 0), 0);
  const displayName = user?.name || "მომხმარებელი";
  const displayEmail = user?.email || "";
  const avatarInitial = displayName.charAt(0).toUpperCase() || "A";
  const orderedOrders = [...orders].reverse();

  return (
    <div className="apios-profile">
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
              <Link to="/cart">კალათა ({cart.length})</Link>
            </li>
            <li>
              <Link to="/profile" className="active">
                პროფილი
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      <main className="container">
        <div className="page-header">
          <h1>ჩემი პროფილი</h1>
          <p>მართე შენი პირადი მონაცემები, ფოტო და შეკვეთების ისტორია</p>
        </div>

        <div className="profile-grid">
          <aside className="panel profile-sidebar">
            <div className="avatar-wrapper">
              <div className="avatar-img">
                {user?.avatar ? (
                  <img src={user.avatar} alt="Profile Photo" />
                ) : (
                  avatarInitial
                )}
              </div>
            </div>

            <label htmlFor="avatar-input" className="upload-label">
              ფოტოს დამატება / შეცვლა
            </label>
            <input
              type="file"
              id="avatar-input"
              accept="image/*"
              onChange={handleAvatarChange}
            />

            <h3 className="user-name">{displayName}</h3>
            <p className="user-email">{displayEmail}</p>

            <button
              type="button"
              className="logout-btn"
              onClick={handleLogout}
            >
              ანგარიშიდან გამოსვლა
            </button>
          </aside>

          <div className="right-column">
            <section className="stats-row">
              <div className="stat-card">
                <div className="stat-value">{orders.length}</div>
                <div className="stat-label">შეკვეთა</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">${totalSpent.toFixed(2)}</div>
                <div className="stat-label">სულ დახარჯული</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{cart.length}</div>
                <div className="stat-label">კალათაში</div>
              </div>
            </section>

            <section className="panel">
              <h2>პირადი მონაცემები</h2>
              <form onSubmit={handleSaveProfile}>
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="profile-name">სახელი და გვარი</label>
                    <input
                      type="text"
                      id="profile-name"
                      placeholder="მაგ: დავით კაპანაძე"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="profile-phone">ტელეფონის ნომერი</label>
                    <input
                      type="tel"
                      id="profile-phone"
                      placeholder="599 12 34 56"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>

                  <div className="form-group full-width">
                    <label htmlFor="profile-address">მიწოდების მისამართი</label>
                    <input
                      type="text"
                      id="profile-address"
                      placeholder="ქალაქი, ქუჩა, ბინა"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                    />
                  </div>

                  <div className="form-group full-width">
                    <label htmlFor="scent-pref">საყვარელი არომატის ტიპი</label>
                    <select
                      id="scent-pref"
                      value={scentPref}
                      onChange={(e) => setScentPref(e.target.value)}
                    >
                      <option value="">აირჩიე...</option>
                      <option value="ტკბილი / ვანილი">ტკბილი / ვანილი</option>
                      <option value="ხის / თამბაქო">ხის / თამბაქო</option>
                      <option value="ციტრუსის / სუფთა">ციტრუსის / სუფთა</option>
                      <option value="ყვავილოვანი / ნაზი">ყვავილოვანი / ნაზი</option>
                    </select>
                  </div>
                </div>

                <button type="submit" className="save-btn" disabled={saving}>
                  {saving ? "ინახება..." : "ცვლილებების შენახვა"}
                </button>
              </form>
            </section>

            <section className="panel">
              <h2>შეკვეთების ისტორია</h2>
              <div className="orders-list">
                {orderedOrders.length === 0 ? (
                  <div className="empty-orders">
                    ჯერ არ გაქვს გაფორმებული შეკვეთა.
                  </div>
                ) : (
                  orderedOrders.map((order) => (
                    <div className="order-card" key={order._id || order.id}>
                      <div className="order-info">
                        <h4>შეკვეთა #{order.id || order._id}</h4>
                        <p>
                          {order.date || ""} · {order.payment || ""} ·{" "}
                          {Array.isArray(order.items) ? order.items.length : 0} სუნამო
                        </p>
                      </div>
                      <div className="order-meta">
                        <div className="order-price">
                          ${Number(order.total || 0).toFixed(2)}
                        </div>
                        <span className="order-status">
                          {order.status || "გაფორმებულია"}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </section>
          </div>
        </div>
      </main>

      {toast && <div className="toast">{toast}</div>}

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