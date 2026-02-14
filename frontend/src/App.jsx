import { useState, useEffect } from 'react';

function App() {
  const [data, setData] = useState([]);

  const fetchData = async () => {
    const r = await fetch('/api/spoc/classifications');
    setData(await r.json());
  };

  useEffect(() => { fetchData(); }, []);

  const classify = async () => {
    await fetch('/api/spoc/classify', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({}) });
    fetchData();
  };

  return (
    <div style={{ padding: '2rem', maxWidth: 800, margin: '0 auto' }}>
      <header style={{ marginBottom: '2rem', borderBottom: '2px solid #fc3d21', paddingBottom: '1rem' }}>
        <h1 style={{ margin: 0 }}>🌍 SPOC</h1>
        <p style={{ margin: '0.25rem 0 0', color: '#8b92a8' }}>Soil Property and Object Classification</p>
      </header>

      <button onClick={classify} style={{ padding: '0.5rem 1rem', background: '#0b3d91', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer', marginBottom: '2rem' }}>Classify Sample</button>

      {data.slice(0, 5).map(c => (
        <div key={c.id} style={{ background: '#12162e', border: '1px solid #1e2749', borderRadius: 6, padding: '1rem', marginBottom: '0.5rem' }}>
          <div><strong>{c.id}</strong> · {c.imageId}</div>
          <div>Soil: {c.soil?.type} ({c.soil?.confidence}%)</div>
          <div>Object: {c.object?.type} ({c.object?.confidence}%)</div>
        </div>
      ))}
    </div>
  );
}

export default App;
