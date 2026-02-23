import React, { useState, useRef, useEffect } from "react";
import { useCrypto } from "../context/CryptoContext";
import MarketChart from "../components/MarketChart";
import Spinner from "../components/Spinner";

const Home = () => {
  const { coins, currency, loading } = useCrypto();

  // data fetched once at app level via useFetchCrypto in App

  const [showSpinner, setShowSpinner] = useState(false);
  const spinnerStart = useRef(null);

  const [search, setSearch] = useState("");
  const searchRef = useRef(null);

  useEffect(() => {
    searchRef.current?.focus(); // auto-focus the search input
  }, []);

  useEffect(() => {
    if (loading) {
      spinnerStart.current = Date.now();
      setShowSpinner(true);
    } else if (spinnerStart.current) {
      const elapsed = Date.now() - spinnerStart.current;
      const remaining = Math.max(0, 500 - elapsed);
      const t = setTimeout(() => setShowSpinner(false), remaining);
      return () => clearTimeout(t);
    } else {
      setShowSpinner(false);
    }
  }, [loading]);

  const filteredCoins = coins.filter((coin) =>
    coin.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4">
      <h1 className="text-3xl font-bold mb-4">Crypto Pulse</h1>

      <input
        type="text"
        ref={searchRef}
        placeholder="Search coin..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-2 rounded mb-4 text-black"
      />

      {showSpinner ? (
        <Spinner />
      ) : coins.length === 0 ? (
        <p>No data available.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCoins.map((coin) => (
            <div
              key={coin.id}
              className="bg-gray-800 p-4 rounded shadow hover:scale-105 transition-transform"
            >
              <h2 className="text-xl font-semibold">{coin.name}</h2>
              <p>
                Price:{" "}
                <span
                  className={
                    coin.price_change_percentage_24h >= 0
                      ? "text-green-400"
                      : "text-red-400"
                  }
                >
                  {coin.current_price.toLocaleString()} {currency}
                </span>
              </p>
              <p>
                24h Change:{" "}
                <span
                  className={
                    coin.price_change_percentage_24h >= 0
                      ? "text-green-400"
                      : "text-red-400"
                  }
                >
                  {coin.price_change_percentage_24h?.toFixed(2)}%
                </span>
              </p>
            </div>
          ))}
        </div>
      )}

      <MarketChart />
    </div>
  );
};

export default Home;