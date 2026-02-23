import { useContext } from "react";
import { CryptoContext } from "../context/CryptoContext";

function Settings() {
  const { currency, setCurrency } = useContext(CryptoContext);

  return (
    <div className="bg-gray-900 min-h-screen pt-20 px-4">
      <h1 className="text-white text-2xl font-bold mb-6">Settings</h1>
      <div className="bg-gray-800 p-6 rounded-xl shadow-lg">
        <label className="text-white font-semibold mb-2 block">
          Select Currency:
        </label>
        <select
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
          className="p-3 rounded-lg bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-green-400"
        >
          <option value="usd">USD</option>
          <option value="eur">EUR</option>
          <option value="gbp">GBP</option>
        </select>
      </div>
    </div>
  );
}

export { Settings };
export default Settings;