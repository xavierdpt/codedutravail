import { useEffect, useState } from 'react';

export default function App() {
  const [status, setStatus] = useState('…');

  useEffect(() => {
    fetch('/api/health')
      .then((res) => res.json())
      .then((data) => setStatus(data.status))
      .catch(() => setStatus('unreachable'));
  }, []);

  return (
    <main className="app">
      <h1>Code du travail</h1>
      <p>
        Server status: <strong>{status}</strong>
      </p>
    </main>
  );
}
