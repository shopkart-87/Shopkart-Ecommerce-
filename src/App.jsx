
import React, { useState } from "react";

export default function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [photo, setPhoto] = useState("");
  const [admin, setAdmin] = useState(false);

  const products = [
    { id: 1, name: "कॉटन टी-शर्ट", price: 499, icon: "👕" },
    { id: 2, name: "वायरलेस हेडफोन", price: 1299, icon: "🎧" },
    { id: 3, name: "टेबल लैंप", price: 699, icon: "💡" },
    { id: 4, name: "बैकपैक", price: 899, icon: "🎒" }
  ];

  const add = (product) =>
    setCart([...cart, product]);

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1>🛍️ ShopKart</h1>
      <p>आपकी अपनी ऑनलाइन शॉपिंग वेबसाइट</p>

      <input
        placeholder="प्रोडक्ट खोजें..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <h2>प्रोडक्ट्स</h2>

      {filtered.map(p => (
        <div key={p.id} style={{
          padding: 15,
          margin: 10,
          border: "1px solid #ddd",
          borderRadius: 10
        }}>
          <h2>{p.icon} {p.name}</h2>
          <b>₹{p.price}</b>
          <br /><br />
          <button onClick={() => add(p)}>
            Add to Cart
          </button>
          <button onClick={() => {
            add(p);
            alert("प्रोडक्ट कार्ट में जुड़ गया");
          }}>
            Buy Now
          </button>
        </div>
      ))}

      <h2>🛒 Cart ({cart.length})</h2>
      {cart.map((p, i) => (
        <p key={i}>{p.name} — ₹{p.price}</p>
      ))}

      <h3>
        कुल: ₹{cart.reduce((s, p) => s + p.price, 0)}
      </h3>

      <h2>📷 प्रोडक्ट फोटो</h2>
      <label>
        गैलरी या कैमरा से फोटो चुनें
        <input
          type="file"
          accept="image/*"
          onChange={e => {
            if (e.target.files[0])
              setPhoto(URL.createObjectURL(e.target.files[0]));
          }}
        />
      </label>
      {photo && <img src={photo} alt="चुनी फोटो" width="150" />}

      <hr />

      <button onClick={() => setAdmin(!admin)}>
        Admin Settings
      </button>

      {admin && (
        <div>
          <h2>Admin Dashboard</h2>
          <p>Advance Payment और COD की वास्तविक सेटिंग के लिए सुरक्षित Backend अभी जोड़ना बाकी है।</p>
        </div>
      )}

      <p>ShopKart © 2026</p>
    </div>
  );
}
