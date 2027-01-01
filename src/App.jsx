
import React, { useEffect, useMemo, useState } from "react";

const initialProducts = [
  { id: 1, name: "कॉटन टी-शर्ट", price: 499, icon: "👕", category: "Fashion" },
  { id: 2, name: "वायरलेस हेडफोन", price: 1299, icon: "🎧", category: "Electronics" },
  { id: 3, name: "टेबल लैंप", price: 699, icon: "💡", category: "Home" },
  { id: 4, name: "बैकपैक", price: 899, icon: "🎒", category: "Fashion" },
  { id: 5, name: "स्मार्ट वॉच", price: 1599, icon: "⌚", category: "Electronics" }
];

const readStore = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

export default function App() {
  const [user, setUser] = useState(() => localStorage.getItem("shopUser") || "");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState("home");

  const [products, setProducts] = useState(() =>
    readStore("shopProducts", initialProducts)
  );
  const [cart, setCart] = useState(() => readStore("shopCart", []));
  const [orders, setOrders] = useState(() => readStore("shopOrders", []));

  const [address, setAddress] = useState(() =>
    readStore("shopAddress", {
      house: "",
      full: "",
      city: "",
      state: "",
      pin: ""
    })
  );

  const [photo, setPhoto] = useState("");
  const savedSettings = readStore("shopSettings", {});
  const [codEnabled, setCodEnabled] = useState(savedSettings.codEnabled ?? true);
  const [advanceRequired, setAdvanceRequired] = useState(savedSettings.advanceRequired ?? true);
  const [advanceMode, setAdvanceMode] = useState(savedSettings.advanceMode || "percent");
  const [advanceValue, setAdvanceValue] = useState(savedSettings.advanceValue ?? 20);
  const [deliveryCharge, setDeliveryCharge] = useState(savedSettings.deliveryCharge ?? 40);
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    icon: "🛍️"
  });

  useEffect(() => {
    localStorage.setItem("shopProducts", JSON.stringify(products));
    localStorage.setItem("shopCart", JSON.stringify(cart));
    localStorage.setItem("shopOrders", JSON.stringify(orders));
    localStorage.setItem("shopAddress", JSON.stringify(address));
    localStorage.setItem("shopSettings", JSON.stringify({ codEnabled, advanceRequired, advanceMode, advanceValue, deliveryCharge }));
  }, [products, cart, orders, address, codEnabled, advanceRequired, advanceMode, advanceValue, deliveryCharge]);

  const total = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart]
  );

  const advanceAmount = advanceRequired && codEnabled
    ? (advanceMode === "percent"
      ? Math.min(total, Math.round(total * advanceValue / 100))
      : Math.min(total, Math.max(0, Number(advanceValue))))
    : 0;

  const remaining = total + Number(deliveryCharge) - advanceAmount;

  const filtered = products.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const addToCart = (product) => {
    setCart(current => {
      const found = current.find(item => item.id === product.id);

      if (found) {
        return current.map(item =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }

      return [...current, { ...product, qty: 1 }];
    });

    alert("Product Cart में जोड़ दिया गया!");
  };

  const changeQty = (id, amount) => {
    setCart(current =>
      current
        .map(item =>
          item.id === id
            ? { ...item, qty: item.qty + amount }
            : item
        )
        .filter(item => item.qty > 0)
    );
  };

  const login = () => {
    if (!name.trim()) {
      alert("कृपया अपना नाम लिखें");
      return;
    }

    localStorage.setItem("shopUser", name.trim());
    setUser(name.trim());
    setPage("home");
  };

  const voiceSearch = () => {
    const Speech =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!Speech) {
      alert("इस Browser में Voice Search उपलब्ध नहीं है।");
      return;
    }

    const recognition = new Speech();
    recognition.lang = "hi-IN";
    recognition.onresult = event => {
      setSearch(event.results[0][0].transcript);
    };
    recognition.start();
  };

  const choosePhoto = event => {
    const file = event.target.files?.[0];
    if (file) {
      setPhoto(URL.createObjectURL(file));
    }
  };

  const placeOrder = () => {
    if (!user) {
      alert("पहले Login करें");
      setPage("login");
      return;
    }

    if (!cart.length) {
      alert("आपका Cart खाली है");
      return;
    }

    if (
      !mobile.trim() ||
      !address.full.trim() ||
      !address.city.trim() ||
      !address.state.trim() ||
      !address.pin.trim()
    ) {
      alert("कृपया Mobile और पूरा Delivery Address भरें");
      return;
    }

    const order = {
      id: Date.now(),
      customer: user,
      mobile,
      items: cart,
      total: total + Number(deliveryCharge),
      advance: advanceAmount,
      cod: codEnabled ? remaining : 0,
      address: { ...address },
      date: new Date().toLocaleString("hi-IN"),
      status: "Demo Order"
    };

    setOrders(current => [order, ...current]);
    setCart([]);
    setPage("orders");
    alert("Demo Order बनाया गया!");
  };

  const addProduct = () => {
    if (!newProduct.name.trim() || Number(newProduct.price) <= 0) {
      alert("Product का नाम और सही Price भरें");
      return;
    }

    setProducts(current => [
      ...current,
      {
        id: Date.now(),
        name: newProduct.name,
        price: Number(newProduct.price),
        icon: newProduct.icon,
        category: "Other"
      }
    ]);

    setNewProduct({ name: "", price: "", icon: "🛍️" });
    alert("Product जोड़ दिया गया");
  };

  const card = {
    background: "white",
    padding: 16,
    margin: "12px 0",
    borderRadius: 12,
    boxShadow: "0 2px 8px #ddd"
  };

  const button = {
    background: "#2874f0",
    color: "white",
    border: 0,
    padding: "10px 14px",
    borderRadius: 7,
    margin: 4,
    cursor: "pointer"
  };

  const field = {
    display: "block",
    width: "100%",
    padding: 12,
    margin: "9px 0",
    boxSizing: "border-box",
    border: "1px solid #ccc",
    borderRadius: 7
  };

  return (
    <div style={{
      fontFamily: "Arial, sans-serif",
      background: "#f1f3f6",
      minHeight: "100vh",
      padding: 14
    }}>
      <header style={{
        background: "#2874f0",
        color: "white",
        padding: 18,
        borderRadius: 12
      }}>
        <h1>🛍️ ShopKart</h1>
        <p>आपकी अपनी ऑनलाइन शॉपिंग वेबसाइट</p>

        <div>
          {["home", "cart", "orders", "login"].map(item => (
            <button
              key={item}
              style={button}
              onClick={() => setPage(item)}
            >
              {{
                home: "Home",
                cart: `Cart (${cart.reduce((s, p) => s + p.qty, 0)})`,
                orders: "My Orders",
                login: "Login"
              }[item]}
            </button>
          ))}
        </div>
      </header>

      <p>नमस्ते, {user || "Guest"}!</p>

      {page === "home" && (
        <>
          <h2>हमारे Products</h2>

          <input
            style={field}
            placeholder="प्रोडक्ट खोजें..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <button style={button} onClick={voiceSearch}>
            🎤 Voice Search
          </button>

          <label style={{ display: "block", margin: 12 }}>
            📷 Camera / Product Photo
            <input
              type="file"
              accept="image/*"
              capture="environment"
              onChange={choosePhoto}
              style={field}
            />
          </label>

          {photo && (
            <img
              src={photo}
              alt="Selected product"
              style={{ width: 150, borderRadius: 10 }}
            />
          )}

          {filtered.map(product => (
            <div key={product.id} style={card}>
              <h2>{product.icon} {product.name}</h2>
              <p>{product.category}</p>
              <h3>₹{product.price}</h3>

              <button
                style={button}
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </button>

              <button
                style={button}
                onClick={() => {
                  addToCart(product);
                  setPage("cart");
                }}
              >
                Buy Now
              </button>
            </div>
          ))}

          {filtered.length === 0 && <p>कोई Product नहीं मिला।</p>}
        </>
      )}

      {page === "login" && (
        <div style={card}>
          <h2>Login / Sign Up</h2>

          <input
            style={field}
            placeholder="अपना नाम लिखें"
            value={name}
            onChange={e => setName(e.target.value)}
          />

          <button style={button} onClick={login}>
            Continue
          </button>
        </div>
      )}

      {page === "cart" && (
        <div style={card}>
          <h2>🛒 आपका Cart</h2>

          {cart.map(item => (
            <div key={item.id} style={{ borderBottom: "1px solid #ddd" }}>
              <p>{item.icon} {item.name} - ₹{item.price}</p>

              <button
                style={button}
                onClick={() => changeQty(item.id, -1)}
              >
                -
              </button>

              {item.qty}

              <button
                style={button}
                onClick={() => changeQty(item.id, 1)}
              >
                +
              </button>
            </div>
          ))}

          <h3>Total: ₹{total}</h3>

          <button
            style={button}
            onClick={() => setPage("checkout")}
          >
            Checkout
          </button>
        </div>
      )}

      {page === "checkout" && (
        <div style={card}>
          <h2>📦 Checkout</h2>
          <p>Customer: {user}</p>

          <input
            style={field}
            placeholder="Mobile Number"
            value={mobile}
            onChange={e => setMobile(e.target.value)}
          />

          <input
            style={field}
            placeholder="House / Flat Number (Optional)"
            value={address.house}
            onChange={e =>
              setAddress({ ...address, house: e.target.value })
            }
          />

          <textarea
            style={field}
            placeholder="पूरा Address"
            value={address.full}
            onChange={e =>
              setAddress({ ...address, full: e.target.value })
            }
          />

          <input
            style={field}
            placeholder="City"
            value={address.city}
            onChange={e =>
              setAddress({ ...address, city: e.target.value })
            }
          />

          <input
            style={field}
            placeholder="State"
            value={address.state}
            onChange={e =>
              setAddress({ ...address, state: e.target.value })
            }
          />

          <input
            style={field}
            placeholder="PIN Code"
            value={address.pin}
            onChange={e =>
              setAddress({ ...address, pin: e.target.value })
            }
          />

          <h3>Product Total: ₹{total}</h3>
          <p>Delivery Charge: ₹{deliveryCharge}</p>
          <h3>Grand Total: ₹{total + Number(deliveryCharge)}</h3>
          <p>Advance (Demo): ₹{advanceAmount}</p>
          <p>{codEnabled ? `बाकी COD (Demo): ₹${remaining}` : "Cash on Delivery बंद है।"}</p>

          <button style={button} onClick={placeOrder}>
            Place Demo Order
          </button>
        </div>
      )}

      {page === "orders" && (
        <div style={card}>
          <h2>📋 My Orders</h2>

          {orders.map(order => (
            <div key={order.id} style={card}>
              <b>Order #{order.id}</b>
              <p>₹{order.total}</p>
              <p>Advance: ₹{order.advance}</p>
              <p>COD: ₹{order.cod}</p>
              <p>Status: {order.status}</p>
              <p>{order.date}</p>
            </div>
          ))}

          {orders.length === 0 && <p>अभी कोई Order नहीं है।</p>}
        </div>
      )}

      {page === "admin" && (
        <div style={card}>
          <h2>⚙️ Admin Settings (Demo)</h2>

          <h3>COD Settings</h3>
          <label style={{ display: "block", margin: "10px 0" }}>
            <input type="checkbox" checked={codEnabled} onChange={e => setCodEnabled(e.target.checked)} /> Cash on Delivery चालू रखें
          </label>
          <label style={{ display: "block", margin: "10px 0" }}>
            <input type="checkbox" checked={advanceRequired} onChange={e => setAdvanceRequired(e.target.checked)} /> COD पर Advance Payment जरूरी करें
          </label>
          <p>Advance की रकम नीचे Percentage या Fixed Amount से सेट करें। 50% की कोई fixed setting नहीं है।</p>
          <h3>Advance Payment Settings</h3>

          <select
            style={field}
            value={advanceMode}
            onChange={e => setAdvanceMode(e.target.value)}
          >
            <option value="percent">Percentage (%)</option>
            <option value="fixed">Fixed Amount (₹)</option>
          </select>

          <input
            style={field}
            type="number"
            min="0"
            value={advanceValue}
            onChange={e => setAdvanceValue(Number(e.target.value))}
          />

          <label>Delivery Charge (₹)</label>
          <input
            style={field}
            type="number"
            min="0"
            value={deliveryCharge}
            onChange={e => setDeliveryCharge(Number(e.target.value))}
          />

          <h3>नया Product जोड़ें</h3>

          <input
            style={field}
            placeholder="Product Name"
            value={newProduct.name}
            onChange={e =>
              setNewProduct({ ...newProduct, name: e.target.value })
            }
          />

          <input
            style={field}
            type="number"
            placeholder="Price"
            value={newProduct.price}
            onChange={e =>
              setNewProduct({ ...newProduct, price: e.target.value })
            }
          />

          <button style={button} onClick={addProduct}>
            Add Product
          </button>

          <h3>Total Demo Orders: {orders.length}</h3>
          <h3>Total Products: {products.length}</h3>
        </div>
      )}

      <hr />

      <button style={button} onClick={() => setPage("admin")}>
        ⚙️ Admin Settings
      </button>

      <p style={{ textAlign: "center" }}>ShopKart © 2026</p>
    </div>
  );
}
