import { useState, useEffect } from 'react';
import PublicView from './PublicView';
import AdminView from './AdminView';

export default function App() {
  // Master Architecture Data Management States
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [systemLog, setSystemLog] = useState("System online. Fetch complete.");
  
  // Dynamic View View Tracker (true = Admin View, false = Public View)
  const [isAdminMode, setIsAdminMode] = useState(false);

  // Form states for creating products
  const [newTitle, setNewTitle] = useState('');
  const [newPrice, setNewPrice] = useState('');

  // 1. [READ] Operation (Shared Database Pull)
  useEffect(() => {
    const fetchMasterPayload = async () => {
      try {
        const response = await fetch('https://fakestoreapi.com/products?limit=8');
        if (!response.ok) throw new Error('Failed to load initial API catalog bundle.');
        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchMasterPayload();
  }, []);

  // 2. [CREATE] Operation (HTTP POST)
  const handleCreate = async (e) => {
    e.preventDefault();
    if (!newTitle || !newPrice) return alert("Please specify both Title and Price metrics.");

    setSystemLog("POST: Dispatching object data map package to server endpoints...");
    try {
      const response = await fetch('https://fakestoreapi.com/products', {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newTitle, price: parseFloat(newPrice), image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500', category: 'Accessories' })
      });
      if (!response.ok) throw new Error('POST operation transmission failed.');
      const verifiedItem = await response.json();
      
      // Update our single source of truth array locally
      setProducts([verifiedItem, ...products]);
      setSystemLog(`POST Success! Server assigned ID: ${verifiedItem.id}. Item appended into master pipeline.`);
      setNewTitle('');
      setNewPrice('');
    } catch (err) {
      setSystemLog(`POST Error: ${err.message}`);
    }
  };

  // 3. [UPDATE] Operation (HTTP PUT)
  const handleUpdate = async (id) => {
    const updatedPrice = prompt("Input updated retail price parameters:");
    if (!updatedPrice || isNaN(updatedPrice)) return alert("Value entry must map to a number format.");

    setSystemLog(`PUT: Amending record parameters on product ID #${id}...`);
    try {
      const response = await fetch(`https://fakestoreapi.com/products/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ price: parseFloat(updatedPrice) })
      });
      if (!response.ok) throw new Error('PUT modifications declined.');
      
      // Update state locally
      setProducts(products.map(p => p.id === id ? { ...p, price: parseFloat(updatedPrice) } : p));
      setSystemLog(`PUT Success! Server synchronized ID #${id}. Local views adjusted.`);
    } catch (err) {
      setSystemLog(`PUT Error: ${err.message}`);
    }
  };

  // 4. [DELETE] Operation (HTTP DELETE)
  const handleDelete = async (id) => {
    if (!confirm(`Confirm hard deletion profile sequence for record ID #${id}?`)) return;

    setSystemLog(`DELETE: Sending drop instruction for record ID #${id}...`);
    try {
      const response = await fetch(`https://fakestoreapi.com/products/${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error('DELETE tracking drop handshake failed.');
      
      // Remove item from our array state
      setProducts(products.filter(p => p.id !== id));
      setSystemLog(`DELETE Success! Object ID #${id} unlinked from cloud structure and local views.`);
    } catch (err) {
      setSystemLog(`DELETE Error: ${err.message}`);
    }
  };

  if (loading) return <div style={styles.fallback}>📡 Synchronizing Global App Pipeline...</div>;
  if (error) return <div style={styles.fallbackError}>⚠️ Core Data Route Blocked: {error}</div>;

  return (
    <div style={styles.globalWrapper}>
      {/* Dynamic View Mode Toggle Switch Controller */}
      <div style={styles.navBar}>
        <div style={styles.brand}>Amora Enterprise Hub</div>
        <button 
          onClick={() => setIsAdminMode(!isAdminMode)} 
          style={isAdminMode ? styles.toggleBtnAdmin : styles.toggleBtnPublic}
        >
          {isAdminMode ? "🔄 Switch to Public Storefront View" : "🛠️ Switch to Admin Management View"}
        </button>
      </div>

      <main style={styles.mainContent}>
        {isAdminMode ? (
          <AdminView 
            products={products}
            systemLog={systemLog}
            newTitle={newTitle}
            setNewTitle={setNewTitle}
            newPrice={newPrice}
            setNewPrice={setNewPrice}
            onCreate={handleCreate}
            onUpdate={handleUpdate}
            onDelete={handleDelete}
          />
        ) : (
          <PublicView products={products} />
        )}
      </main>
    </div>
  );
}

const styles = {
  globalWrapper: { minHeight: '100vh', backgroundColor: '#f8fafc', paddingBottom: '60px' },
  navBar: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#0f172a', padding: '15px 30px', color: '#fff', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' },
  brand: { fontWeight: 'bold', fontSize: '18px', letterSpacing: '0.5px' },
  toggleBtnPublic: { backgroundColor: '#0284c7', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s' },
  toggleBtnAdmin: { backgroundColor: '#4f46e5', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s' },
  mainContent: { padding: '40px 20px' },
  fallback: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontSize: '18px', fontFamily: 'sans-serif', color: '#475569' },
  fallbackError: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontSize: '18px', fontFamily: 'sans-serif', color: '#ef4444', fontWeight: 'bold' }
};
import React from 'react';
import FakeStore from './FakeStore';

function App() {
  return (
    <div style={{ backgroundColor: '#f5f6f9', minHeight: '100vh', padding: '25px 10px' }}>
      <header style={{ textAlign: 'center', marginBottom: '25px', fontFamily: 'sans-serif' }}>
        <h1 style={{ color: '#FF7300', margin: 0, fontWeight: '700', letterSpacing: '-0.5px' }}>
          🛒 Fake Store
        </h1>
        <p style={{ color: '#555', margin: '6px 0 0 0', fontSize: '14px' }}>
          Global Wholesaler Distribution Framework
        </p>
      </header>
      
      <FakeStore />
    </div>
  );
}

export default App;