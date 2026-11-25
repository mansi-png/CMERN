import React, { useState, useEffect } from "react";
import "./style.css";

const products = [
  {
    id: 1,
    name: "Samsung Galaxy S24",
    category: "Mobiles",
    price: 45999,
    oldPrice: 79999,
    rating: 4.5,
    reviews: 2451,
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=500&q=80",
    description: "Premium smartphone with excellent display and camera.",
  },
  {
    id: 2,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 1499,
    oldPrice: 3999,
    rating: 4.3,
    reviews: 1240,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80",
    description: "Wireless headphones with powerful sound and comfort.",
  },
  {
    id: 3,
    name: "Casual Sneakers",
    category: "Fashion",
    price: 1299,
    oldPrice: 2999,
    rating: 4.2,
    reviews: 860,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80",
    description: "Stylish sneakers for everyday wear.",
  },
  {
    id: 4,
    name: "Smart Watch",
    category: "Electronics",
    price: 1999,
    oldPrice: 4999,
    rating: 4.4,
    reviews: 1700,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80",
    description: "Smart watch with fitness and health tracking features.",
  },
  {
    id: 5,
    name: "Skin Care Essentials",
    category: "Beauty",
    price: 699,
    oldPrice: 1499,
    rating: 4.1,
    reviews: 750,
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=500&q=80",
    description: "Daily skincare essentials for your beauty routine.",
  },
  {
    id: 6,
    name: "Modern Table Lamp",
    category: "Home",
    price: 899,
    oldPrice: 1999,
    rating: 4.3,
    reviews: 430,
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=500&q=80",
    description: "Elegant modern lamp for your home decor.",
  },
  {
    id: 7,
    name: "Gaming Laptop",
    category: "Electronics",
    price: 65999,
    oldPrice: 89999,
    rating: 4.6,
    reviews: 980,
    image:
      "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=500&q=80",
    description: "Powerful laptop for gaming and productivity.",
  },
  {
    id: 8,
    name: "Travel Backpack",
    category: "Fashion",
    price: 999,
    oldPrice: 2499,
    rating: 4.0,
    reviews: 670,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=500&q=80",
    description: "Spacious backpack for travel and daily use.",
  },
];

const categories = [
  { name: "For You", icon: "🛍️" },
  { name: "Fashion", icon: "👕" },
  { name: "Mobiles", icon: "📱" },
  { name: "Electronics", icon: "💻" },
  { name: "Beauty", icon: "🧴" },
  { name: "Home", icon: "🏠" },
  { name: "Appliances", icon: "📺" },
  { name: "Toys", icon: "🧸" },
  { name: "Sports", icon: "🏏" },
  { name: "Furniture", icon: "🛋️" },
];

const banners = [
  {
    title: "BIGGEST SALE OF THE YEAR",
    subtitle: "Up to 80% OFF on Electronics",
    background: "banner-blue",
    emoji: "💻",
    button: "Shop Now",
  },
  {
    title: "FASHION FESTIVAL",
    subtitle: "Trending styles starting ₹299",
    background: "banner-pink",
    emoji: "👟",
    button: "Explore Fashion",
  },
  {
    title: "SMARTPHONE BONANZA",
    subtitle: "Amazing deals on top brands",
    background: "banner-orange",
    emoji: "📱",
    button: "Buy Now",
  },
];

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("For You");
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [sort, setSort] = useState("default");

  const [bannerIndex, setBannerIndex] = useState(0);
  const [toast, setToast] = useState("");

  const [showCart, setShowCart] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);

  const [selectedProduct, setSelectedProduct] = useState(null);

  // Banner autoplay
  useEffect(() => {
    const timer = setInterval(() => {
      setBannerIndex((prev) => (prev + 1) % banners.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  // Toast notification
  const showToast = (message) => {
    setToast(message);

    setTimeout(() => {
      setToast("");
    }, 2500);
  };

  // Add product to cart
  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);

      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });

    showToast("🛒 Product added to cart!");
  };

  // Increase quantity
  const increaseQuantity = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease quantity
  const decreaseQuantity = (id) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove from cart
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
    showToast("Product removed from cart");
  };

  // Wishlist
  const toggleWishlist = (product) => {
    const exists = wishlist.some((item) => item.id === product.id);

    if (exists) {
      setWishlist((prev) =>
        prev.filter((item) => item.id !== product.id)
      );
      showToast("Removed from wishlist");
    } else {
      setWishlist((prev) => [...prev, product]);
      showToast("❤️ Added to wishlist");
    }
  };

  // Filtering
  let filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.category.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "For You" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  // Sorting
  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  if (sort === "rating") {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  }

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const totalSavings = cart.reduce(
    (total, item) =>
      total + (item.oldPrice - item.price) * item.quantity,
    0
  );

  const currentBanner = banners[bannerIndex];

  return (
    <div className="app">

      {/* HEADER */}
      <header className="header">

        <div
          className="logo"
          onClick={() => {
            setCategory("For You");
            setSearch("");
          }}
        >
          <h1>Flipkart</h1>
          <small>Explore <b>Plus ✦</b></small>
        </div>

        <div className="search-box">
          <span>🔍</span>

          <input
            placeholder="Search for Products, Brands and More"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCategory("For You");
            }}
          />

          {search && (
            <button onClick={() => setSearch("")}>✕</button>
          )}
        </div>

        <button
          className="header-btn login-header"
          onClick={() => setShowLogin(true)}
        >
          👤 Login
        </button>

        <button className="header-btn more-header">
          More⌄
        </button>

        <button
          className="header-btn cart-header"
          onClick={() => setShowCart(true)}
        >
          🛒 Cart
          <span className="cart-badge">{cartCount}</span>
        </button>

      </header>

      {/* LOCATION */}
      <div className="location-bar">
        📍 Deliver to <strong>Mathura, Uttar Pradesh</strong>
        <span>⌄</span>
      </div>

      {/* CATEGORY BAR */}
      <div className="category-bar">

        {categories.map((item) => (
          <div
            key={item.name}
            className={`category-item ${
              category === item.name ? "selected" : ""
            }`}
            onClick={() => {
              setCategory(item.name);
              setSearch("");
            }}
          >
            <div className="category-emoji">{item.icon}</div>
            <span>{item.name}</span>
          </div>
        ))}

      </div>

      {/* BANNER SLIDER */}
      <section className="banner-wrapper">

        <div className={`main-banner ${currentBanner.background}`}>

          <div className="banner-text">
            <span className="banner-label">LIMITED TIME OFFER</span>

            <h1>{currentBanner.title}</h1>

            <p>{currentBanner.subtitle}</p>

            <button
              onClick={() => {
                setCategory("For You");
                document
                  .getElementById("products")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              {currentBanner.button} →
            </button>
          </div>

          <div className="banner-emoji">
            {currentBanner.emoji}
          </div>

          <button
            className="banner-arrow left"
            onClick={() =>
              setBannerIndex(
                (bannerIndex - 1 + banners.length) % banners.length
              )
            }
          >
            ❮
          </button>

          <button
            className="banner-arrow right"
            onClick={() =>
              setBannerIndex((bannerIndex + 1) % banners.length)
            }
          >
            ❯
          </button>

        </div>

        <div className="banner-dots">
          {banners.map((_, index) => (
            <span
              key={index}
              className={bannerIndex === index ? "dot active-dot" : "dot"}
              onClick={() => setBannerIndex(index)}
            />
          ))}
        </div>

      </section>

      {/* QUICK OFFERS */}
      <section className="offers">

        <div className="offer-card">
          <span>⚡</span>
          <div>
            <h3>Super Deals</h3>
            <p>Big discounts every day</p>
          </div>
        </div>

        <div className="offer-card">
          <span>🚚</span>
          <div>
            <h3>Free Delivery</h3>
            <p>On selected products</p>
          </div>
        </div>

        <div className="offer-card">
          <span>💳</span>
          <div>
            <h3>Bank Offers</h3>
            <p>Extra savings available</p>
          </div>
        </div>

        <div className="offer-card">
          <span>↩️</span>
          <div>
            <h3>Easy Returns</h3>
            <p>Hassle-free returns</p>
          </div>
        </div>

      </section>

      {/* PRODUCTS */}
      <section className="products-container" id="products">

        <div className="products-heading">

          <div>
            <h2>
              {search
                ? `Search results for "${search}"`
                : category === "For You"
                ? "Deals For You"
                : `${category} Products`}
            </h2>

            <p>{filteredProducts.length} products available</p>
          </div>

          <div className="sort-box">
            <label>Sort by:</label>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="default">Recommended</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>

        </div>

        <div className="product-grid">

          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => {
              const isWishlisted = wishlist.some(
                (item) => item.id === product.id
              );

              const discount = Math.round(
                ((product.oldPrice - product.price) / product.oldPrice) * 100
              );

              return (
                <div className="product-card" key={product.id}>

                  <button
                    className={`wishlist-btn ${
                      isWishlisted ? "wish-active" : ""
                    }`}
                    onClick={() => toggleWishlist(product)}
                  >
                    {isWishlisted ? "❤️" : "♡"}
                  </button>

                  <div
                    className="product-image"
                    onClick={() => setSelectedProduct(product)}
                  >
                    <img src={product.image} alt={product.name} />

                    <span className="discount-tag">
                      {discount}% OFF
                    </span>
                  </div>

                  <div className="product-info">

                    <h3
                      onClick={() => setSelectedProduct(product)}
                    >
                      {product.name}
                    </h3>

                    <div className="rating">
                      ⭐ {product.rating}
                      <span>({product.reviews})</span>
                    </div>

                    <div className="price">
                      ₹{product.price.toLocaleString("en-IN")}
                      <del>
                        ₹{product.oldPrice.toLocaleString("en-IN")}
                      </del>
                    </div>

                    <p className="saving">
                      Save ₹
                      {(product.oldPrice - product.price).toLocaleString(
                        "en-IN"
                      )}
                    </p>

                    <button
                      className="add-cart-btn"
                      onClick={() => addToCart(product)}
                    >
                      🛒 Add to Cart
                    </button>

                  </div>

                </div>
              );
            })
          ) : (
            <div className="empty-search">
              <div>🔍</div>
              <h2>No products found</h2>
              <p>Try searching with a different name.</p>

              <button
                onClick={() => {
                  setSearch("");
                  setCategory("For You");
                }}
              >
                Show All Products
              </button>
            </div>
          )}

        </div>

      </section>

      {/* FOOTER */}
      <footer className="footer">

        <div className="footer-columns">

          <div>
            <h3>ABOUT</h3>
            <p>About Us</p>
            <p>Careers</p>
            <p>Contact Us</p>
          </div>

          <div>
            <h3>HELP</h3>
            <p>Payments</p>
            <p>Shipping</p>
            <p>Returns</p>
          </div>

          <div>
            <h3>CONSUMER POLICY</h3>
            <p>Privacy</p>
            <p>Terms</p>
            <p>Security</p>
          </div>

          <div>
            <h3>FOLLOW US</h3>
            <p>Instagram</p>
            <p>Facebook</p>
            <p>Twitter</p>
          </div>

        </div>

        <div className="footer-bottom">
          <h2>Flipkart</h2>
          <p>© 2026 Flipkart UI Clone | React Project</p>
        </div>

      </footer>

      {/* TOAST */}
      {toast && (
        <div className="toast">
          {toast}
        </div>
      )}

      {/* PRODUCT DETAILS MODAL */}
      {selectedProduct && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="product-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-modal"
              onClick={() => setSelectedProduct(null)}
            >
              ✕
            </button>

            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
            />

            <div className="modal-details">
              <h2>{selectedProduct.name}</h2>

              <div className="rating">
                ⭐ {selectedProduct.rating} | {selectedProduct.reviews} Reviews
              </div>

              <h1>
                ₹{selectedProduct.price.toLocaleString("en-IN")}
              </h1>

              <del>
                ₹{selectedProduct.oldPrice.toLocaleString("en-IN")}
              </del>

              <p>{selectedProduct.description}</p>

              <button
                className="add-cart-btn"
                onClick={() => addToCart(selectedProduct)}
              >
                🛒 Add to Cart
              </button>

              <button
                className="buy-btn"
                onClick={() => {
                  addToCart(selectedProduct);
                  setSelectedProduct(null);
                  setShowCart(true);
                }}
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CART DRAWER */}
      {showCart && (
        <div
          className="drawer-overlay"
          onClick={() => setShowCart(false)}
        >
          <div
            className="cart-drawer"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="drawer-header">
              <h2>🛒 My Cart ({cartCount})</h2>

              <button onClick={() => setShowCart(false)}>
                ✕
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <div>🛒</div>
                <h2>Your cart is empty</h2>
                <p>Add products to start shopping.</p>

                <button onClick={() => setShowCart(false)}>
                  Continue Shopping
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items">

                  {cart.map((item) => (
                    <div className="cart-item" key={item.id}>

                      <img src={item.image} alt={item.name} />

                      <div className="cart-item-info">
                        <h3>{item.name}</h3>

                        <strong>
                          ₹{item.price.toLocaleString("en-IN")}
                        </strong>

                        <div className="quantity">
                          <button
                            onClick={() => decreaseQuantity(item.id)}
                          >
                            −
                          </button>

                          <span>{item.quantity}</span>

                          <button
                            onClick={() => increaseQuantity(item.id)}
                          >
                            +
                          </button>
                        </div>

                        <button
                          className="remove-item"
                          onClick={() => removeFromCart(item.id)}
                        >
                          Remove
                        </button>

                      </div>

                    </div>
                  ))}

                </div>

                <div className="cart-summary">

                  <h3>PRICE DETAILS</h3>

                  <div>
                    <span>Total Savings</span>
                    <strong className="green">
                      - ₹{totalSavings.toLocaleString("en-IN")}
                    </strong>
                  </div>

                  <div>
                    <span>Delivery Charges</span>
                    <strong className="green">FREE</strong>
                  </div>

                  <div className="total-row">
                    <span>Total Amount</span>
                    <strong>
                      ₹{cartTotal.toLocaleString("en-IN")}
                    </strong>
                  </div>

                  <button
                    className="checkout-btn"
                    onClick={() => {
                      setShowCart(false);
                      setShowCheckout(true);
                    }}
                  >
                    PLACE ORDER
                  </button>

                </div>
              </>
            )}

          </div>
        </div>
      )}

      {/* LOGIN MODAL */}
      {showLogin && (
        <div
          className="modal-overlay"
          onClick={() => setShowLogin(false)}
        >
          <div
            className="login-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-modal"
              onClick={() => setShowLogin(false)}
            >
              ✕
            </button>

            <h1>Welcome to Flipkart</h1>
            <p>Login to get the best shopping experience.</p>

            <input
              type="text"
              placeholder="Enter mobile number"
              maxLength="10"
            />

            <button
              className="checkout-btn"
              onClick={() =>
                showToast("Demo login interface")
              }
            >
              Continue
            </button>

            <small>
              By continuing, you agree to our Terms & Privacy Policy.
            </small>
          </div>
        </div>
      )}

      {/* CHECKOUT */}
      {showCheckout && (
        <div
          className="modal-overlay"
          onClick={() => setShowCheckout(false)}
        >
          <div
            className="checkout-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-modal"
              onClick={() => setShowCheckout(false)}
            >
              ✕
            </button>

            <div className="checkout-success-icon">
              📦
            </div>

            <h1>Order Summary</h1>

            <p>{cartCount} items in your order</p>

            <h2>
              ₹{cartTotal.toLocaleString("en-IN")}
            </h2>

            <p className="demo-note">
              This is a demo checkout. No real payment will be processed.
            </p>

            <button
              className="checkout-btn"
              onClick={() => {
                setCart([]);
                setShowCheckout(false);
                showToast("Demo order placed successfully! 🎉");
              }}
            >
              Confirm Demo Order
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;