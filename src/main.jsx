import { createRoot } from "react-dom/client";
import { useEffect, useState } from "react";

function App() {
  const [status, setStatus] = useState("checking...");
  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL || "http://localhost:3000"}/health`)
      .then((r) => r.json())
      .then((d) => setStatus(d.status))
      .catch(() => setStatus("not reachable"));
  }, []);
  return (
    <main>
      <h1>Parfuntish Gifting</h1>
      <p>API status: {status}</p>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
