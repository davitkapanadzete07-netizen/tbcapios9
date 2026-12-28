import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios"; // თუ ჯერ Back-End არ გაქვს, ქვემოთ fallback-იც მუშაობს
import "./Home.css";

const FALLBACK_PRODUCTS = [
  {
    id: 1,
    brand: "Jean Paul Gaultier",
    name: "LE MALE ELIXIR",
    gender: "men",
    genderLabel: "კაცი",
    desc: "თაფლის, თამბაქოსა და ვანილის მდიდრული კომპოზიცია.",
    price: 145.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlsAfNDyAjEcU6ZGfvHA5ydNtVd7JUBdI_lNytceOPtw&s=10",
  },
  {
    id: 2,
    brand: "Emporio Armani",
    name: "STRONGER WITH YOU INTENSELY",
    gender: "men",
    genderLabel: "კაცი",
    desc: "ვარდისფერი წიწაკის, ტოფისა და ვანილის თბილი, ინტენსიური სურნელი.",
    price: 135.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGGmSslsLVyRXhH8F7yc5Q3drjLVA_3oz0XrcEteaxHA&s=10",
  },
  {
    id: 3,
    brand: "Yves Saint Laurent",
    name: "LIBRE EDP",
    gender: "women",
    genderLabel: "ქალი",
    desc: "ფრანგული ლავანდის, ფორთოხლის ყვავილისა და ვანილის ჰარმონია.",
    price: 140.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRistEsmaqTJRjB4j0catFhvD9yt4KmtR_k-pKQ35E6-A&s=10",
  },
  {
    id: 4,
    brand: "Lancôme",
    name: "LA VIE EST BELLE",
    gender: "women",
    genderLabel: "ქალი",
    desc: "ირისის, ჟასმინისა და ტკბილი პრალინეს დახვეწილი, ქალური შლეიფი.",
    price: 135.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQE0f7MYwqBpevBJE-PqCF4QAns8uuQH5qsnBFbIyeepQ&s=10",
  },
];

const TBC_LOGO_SRC =
  "data:image/png;base64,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";

export default function Home() {
  const navigate = useNavigate();

  const [products, setProducts] = useState(FALLBACK_PRODUCTS);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("apios_cart")) || [];
    } catch {
      return [];
    }
  });
  const [toast, setToast] = useState(null);

  useEffect(() => {
    localStorage.setItem("apios_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    let active = true;
    const fetchFeatured = async () => {
      setLoading(true);
      setError("");
      try {
        const { data } = await api.get("/products?limit=4");
        if (active && Array.isArray(data) && data.length > 0) {
          setProducts(data);
        }
      } catch {
        if (active) {
          setError("სერვერთან დაკავშირება ვერ მოხერხდა — ნაჩვენებია ლოკალური რჩეულები.");
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchFeatured();
    return () => {
      active = false;
    };
  }, []);

  const showToast = (message, isWarning = false) => {
    setToast({ message, isWarning });
    setTimeout(() => setToast(null), 2400);
  };

  const handleAddToCart = (product) => {
    const token = localStorage.getItem("apios_token");
    const user = JSON.parse(localStorage.getItem("apios_user") || "null");

    if (!token && !user) {
      showToast("ყიდვისთვის ჯერ გაიარეთ ავტორიზაცია!", true);
      setTimeout(() => navigate("/auth"), 1500);
      return;
    }

    setCart((prev) => [...prev, product]);
    showToast(`${product.name} დაემატა კალათაში`);
  };

  return (
    <div className="apios-home">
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
              <Link to="/" className="active">
                მთავარი
              </Link>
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
              <Link to="/profile">პროფილი</Link>
            </li>
          </ul>
        </div>
      </nav>

      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-tag">Luxury Fragrance Boutique</span>
          <h1>
            აღმოაჩინე შენი <span>უნიკალური</span> სურნელი
          </h1>
          <p>
            APIOS — პარფიუმერიის პრემიუმ სივრცე, სადაც მსოფლიოს წამყვანი ბრენდების
            ორიგინალი სუნამოები ერთ სივრცეშია თავმოყრილი.
          </p>
          <div className="hero-actions">
            <a href="#collection" className="btn-primary">
              კოლექციის ნახვა
            </a>
            <Link to="/shop" className="btn-outline">
              ყველა სუნამო
            </Link>
          </div>
        </div>

        <div className="hero-spotlight">
          <span className="spotlight-label">კვირის რჩეული</span>
          <img
            src={FALLBACK_PRODUCTS[0].image}
            alt="Le Male Elixir"
          />
          <h3>LE MALE ELIXIR</h3>
          <p>$145.00</p>
        </div>
      </section>

      <section className="features-strip">
        <div className="features-box">
          <div className="feature-item">
            <h4>100% ორიგინალი</h4>
            <p>სერტიფიცირებული ბრენდული პარფიუმერია</p>
          </div>
          <div className="feature-item">
            <h4>სწრაფი მიწოდება</h4>
            <p>მთელი საქართველოს მასშტაბით</p>
          </div>
          <div className="feature-item">
            <h4>AI კონსულტანტი</h4>
            <p>პერსონალური სუნამოს შერჩევა</p>
          </div>
        </div>
      </section>

      <main className="featured-section" id="collection">
        <div className="section-header">
          <h2>ჩვენი რჩეულები</h2>
          <Link to="/shop">სრული მაღაზია →</Link>
        </div>

        {loading && <p className="status-text">იტვირთება...</p>}
        {error && <p className="status-text error">{error}</p>}

        <div className="products-grid">
          {products.map((p) => (
            <div className="product-card" key={p._id || p.id}>
              <div className="img-wrapper">
                <img src={p.image} alt={`${p.brand} ${p.name}`} />
              </div>
              <div className="card-info">
                <div className="card-top">
                  <span className="brand">{p.brand}</span>
                  <span
                    className={`gender-badge ${
                      p.gender === "women" ? "women" : ""
                    }`}
                  >
                    {p.genderLabel || (p.gender === "women" ? "ქალი" : "კაცი")}
                  </span>
                </div>
                <h3>{p.name}</h3>
                <p className="desc">{p.desc}</p>
                <div className="card-bottom">
                  <div className="price">${Number(p.price).toFixed(2)}</div>
                  <button
                    type="button"
                    className="buy-btn"
                    onClick={() => handleAddToCart(p)}
                  >
                    ყიდვა
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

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