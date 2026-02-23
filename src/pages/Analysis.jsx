import React from "react";
import { useCrypto } from "../context/CryptoContext";
import MarketChart from "../components/MarketChart";

const Analysis = () => {
  const { coins } = useCrypto();

  const topCoin = coins[0];
  const avgPrice =
    coins.length === 0
      ? 0
      : Math.round(
          coins.reduce((sum, c) => sum + (c.current_price || 0), 0) / coins.length
        );

  return (
    <div className="bg-gray-900 min-h-screen text-white p-4">
      <h1 className="text-3xl font-bold mb-4">Market Analysis</h1>

      {coins.length === 0 ? (
        <p>Loading market data...</p>
      ) : (
        <div className="space-y-6">
          <div className="bg-gray-800 p-4 rounded">
            <h2 className="text-xl font-semibold">Summary</h2>
            <p>Top coin: {topCoin?.name} ({topCoin?.symbol?.toUpperCase()})</p>
            <p>Top price: {topCoin?.current_price?.toLocaleString()}</p>
            <p>Average price (approx): {avgPrice}</p>
            <p>Total coins loaded: {coins.length}</p>
          </div>

          <MarketChart />
        </div>
      )}
    </div>
  );
};

export default Analysis;