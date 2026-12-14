
import React, { useState } from "react";

export default function App() {
  const [user, setUser] = useState(
    localStorage.getItem("shopUser") || ""
  );
  const [name, setName] = useState("");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [page, setPage] = useState("home");
  const [orders, setOrders] = useState([]);
  const [advance, setAdvance] = useState(20);
  const [address, setAddress] = useState(
    localStorage.getItem("shopAddress") || ""
  );

  const products = [
    { id: 1, name: "कॉटन टी-शर्ट", price: 499, icon: "👕" },
    { id: 2, name: "वायरलेस हेडफोन", price: 1299, icon: "🎧" },
    { id: 3, name: "टेबल लैंप", price: 699, icon: "💡" },
    { id: 4, name: "बैकपैक", price: 899, icon: "🎒" },
    { id: 5, name: "स्मार्ट वॉच", price: 1599, icon: "⌚" }
  ];

  const add = (p) => setCart([...cart, p]);
  const total = cart.reduce((s, p) => s + p.price, 0);

  const login = () => {
    if (!name.trim()) return alert("नाम लिखें");
    localStorage.setItem("shopUser", name);
    setUser(name);
    setPage("home");
  };

  const checkout = () => {
    if (!user) return alert("पहले Login करें");
    if (!address.trim()) return alert("पूरा पता लिखें");

    localStorage.setItem("shopAddress", address);
    setOrders([...orders, {
      id: Date.now(),
      items: cart,
      total,
      address
    }]);
    alert("Demo Order सफलतापूर्वक बनाया गया");
    setCart([]);
    setPage("orders");
  };

  const voiceSearch = () => {
    const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Speech) return alert("Voice search इस ब्राउज़र में उपलब्ध नहीं है");
    const recognition = new Speech();
    recognition.lang = "hi-IN";
    recognition.onresult = (e) => setSearch(e.results[0][0].transcript);
    recognition.start();
  };

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{fontFamily:"Arial", padding:16, background:"#f1f3f6", minHeight:"100vh"}}>
      <header style={{background:"#2874f0", color:"white", padding:18, borderRadius:10}}>
        <h1>🛍️ ShopKart</h1>
        <p>आपकी अपनी ऑनलाइन शॉपिंग वेबसाइट</p>
        <button onClick={() => setPage("home")}>Home</button>{" "}
        <button onClick={() => setPage("cart")}>Cart ({cart.length})</button>{" "}
        <button onClick={() => setPage("orders")}>My Orders</button>{" "}
        <button onClick={() => setPage("login")}>Login</button>
      </header>

      <p>नमस्ते {user || "Guest"}!</p>

      {page === "home" && <>
        <h2>Products</h2>
        <input placeholder="प्रोडक्ट खोजें..." value={search}
          onChange={e => setSearch(e.target.value)} />
        <button onClick={voiceSearch}>🎤 Voice Search</button>
        <label style={{display:"block", margin:12}}>
          📷 Product Photo चुनें
          <input type="file" accept="image/*" capture="environment" />
        </label>

        {filtered.map(p => (
          <div key={p.id} style={{background:"white", padding:18, margin:"12px 0", borderRadius:12}}>
            <h2>{p.icon} {p.name}</h2>
            <h3>₹{p.price}</h3>
            <button onClick={() => add(p)}>Add to Cart</button>{" "}
            <button onClick={() => {add(p); setPage("cart");}}>Buy Now</button>
          </div>
        ))}
      </>}

      {page === "login" && <>
        <h2>Login / Sign Up</h2>
        <input placeholder="अपना नाम लिखें" value={name}
          onChange={e => setName(e.target.value)} />
        <button onClick={login}>Continue</button>
      </>}

      {page === "cart" && <>
        <h2>🛒 आपका Cart</h2>
        {cart.map((p,i) => <p key={i}>{p.name} - ₹{p.price}</p>)}
        <h3>Total: ₹{total}</h3>
        <button onClick={() => setPage("checkout")}>Checkout</button>
      </>}

      {page === "checkout" && <>
        <h2>Checkout</h2>
        <p>नाम: {user}</p>
        <textarea placeholder="पूरा डिलीवरी पता लिखें"
          value={address} onChange={e => setAddress(e.target.value)}
          style={{width:"100%", minHeight:100}} />
        <h3>कुल राशि: ₹{total}</h3>
        <p>Advance (Demo): ₹{Math.round(total * advance / 100)}</p>
        <p>बाकी राशि COD (Demo): ₹{total - Math.round(total * advance / 100)}</p>
        <button onClick={checkout}>Place Demo Order</button>
      </>}

      {page === "orders" && <>
        <h2>My Orders</h2>
        {orders.map(o => <p key={o.id}>Order #{o.id} - ₹{o.total}</p>)}
        {orders.length === 0 && <p>अभी कोई ऑर्डर नहीं है।</p>}
      </>}

      {page === "admin" && <>
        <h2>Admin Settings (Demo)</h2>
        <label>Advance Payment प्रतिशत:
          <input type="number" min="0" max="100"
            value={advance} onChange={e => setAdvance(Number(e.target.value))} />
        </label>
        <h3>कुल Demo Orders: {orders.length}</h3>
      </>}

      <hr />
      <button onClick={() => setPage("admin")}>Admin Settings</button>
      <p>ShopKart © 2026</p>
    </div>
  );
}
