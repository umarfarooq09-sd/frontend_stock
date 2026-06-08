import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios
      .get("https://stock-dashboard-1-2fc2.onrender.com/stocks")
      .then((response) => {
        setStocks(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, []);

  const filteredStocks = stocks.filter((stock) =>
    stock.symbol.toLowerCase().includes(search.toLowerCase())
  );

  const up3 = stocks.filter((s) => s.changePercent > 3).length;
  const down3 = stocks.filter((s) => s.changePercent < -3).length;

  const up5 = stocks.filter((s) => s.changePercent > 5).length;
  const down5 = stocks.filter((s) => s.changePercent < -5).length;

  const up10 = stocks.filter((s) => s.changePercent > 10).length;
  const down10 = stocks.filter((s) => s.changePercent < -10).length;

  const up15 = stocks.filter((s) => s.changePercent > 15).length;
  const down15 = stocks.filter((s) => s.changePercent < -15).length;

  const up20 = stocks.filter((s) => s.changePercent > 20).length;
  const down20 = stocks.filter((s) => s.changePercent < -20).length;

  const up25 = stocks.filter((s) => s.changePercent > 25).length;
  const down25 = stocks.filter((s) => s.changePercent < -25).length;

  const topGainer = [...stocks].sort(
    (a, b) => b.changePercent - a.changePercent
  )[0];

  const topLoser = [...stocks].sort(
    (a, b) => a.changePercent - b.changePercent
  )[0];

  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f4f6f9",
        minHeight: "100vh",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          color: "#1e3a8a",
          marginBottom: "20px",
        }}
      >
        📈 US Stock Dashboard
      </h1>

      <input
        type="text"
        placeholder="Search Stock Symbol..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "300px",
          padding: "10px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          marginBottom: "20px",
        }}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "15px",
          marginBottom: "20px",
        }}
      >
        <Card title="Up 3%" value={up3} color="#16a34a" />
        <Card title="Down 3%" value={down3} color="#dc2626" />

        <Card title="Up 5%" value={up5} color="#16a34a" />
        <Card title="Down 5%" value={down5} color="#dc2626" />

        <Card title="Up 10%" value={up10} color="#16a34a" />
        <Card title="Down 10%" value={down10} color="#dc2626" />

        <Card title="Up 15%" value={up15} color="#16a34a" />
        <Card title="Down 15%" value={down15} color="#dc2626" />

        <Card title="Up 20%" value={up20} color="#16a34a" />
        <Card title="Down 20%" value={down20} color="#dc2626" />

        <Card title="Up 25%" value={up25} color="#16a34a" />
        <Card title="Down 25%" value={down25} color="#dc2626" />

        <Card
          title="Top Gainer"
          value={topGainer?.symbol || "-"}
          subValue={`${topGainer?.changePercent || 0}%`}
          color="#2563eb"
        />

        <Card
          title="Top Loser"
          value={topLoser?.symbol || "-"}
          subValue={`${topLoser?.changePercent || 0}%`}
          color="#f97316"
        />
      </div>

      {loading ? (
        <h2>Loading Stocks...</h2>
      ) : (
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            backgroundColor: "white",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          }}
        >
          <thead>
            <tr
              style={{
                backgroundColor: "#1e3a8a",
                color: "white",
              }}
            >
              <th style={{ padding: "12px" }}>Symbol</th>
              <th style={{ padding: "12px" }}>Price ($)</th>
              <th style={{ padding: "12px" }}>Change %</th>
            </tr>
          </thead>

          <tbody>
            {filteredStocks.map((stock, index) => (
              <tr key={index}>
                <td
                  style={{
                    padding: "12px",
                    textAlign: "center",
                    fontWeight: "bold",
                  }}
                >
                  {stock.symbol}
                </td>

                <td
                  style={{
                    padding: "12px",
                    textAlign: "center",
                  }}
                >
                  {stock.currentPrice}
                </td>

                <td
                  style={{
                    padding: "12px",
                    textAlign: "center",
                    fontWeight: "bold",
                    color:
                      stock.changePercent >= 0 ? "green" : "red",
                  }}
                >
                  {stock.changePercent}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

function Card({ title, value, subValue, color }) {
  return (
    <div
      style={{
        background: color,
        color: "white",
        padding: "15px",
        borderRadius: "10px",
        textAlign: "center",
      }}
    >
      <h3>{title}</h3>
      <h2>{value}</h2>
      {subValue && <p>{subValue}</p>}
    </div>
  );
}

export default App;