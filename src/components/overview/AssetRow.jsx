import { useApp } from "../../context/AppContext";

export default function AssetRow() {
  const { wallet } = useApp();
  const { btcPrice } = useApp();

  return (
    <div className="mt-6 flex justify-between items-center">
      {/* Left */}
      <div className="flex items-center gap-3">
        <div className="bg-orange-500 w-10 h-10 rounded-full flex items-center justify-center">
          ₿
        </div>
        <span className="font-semibold">BTC</span>
      </div>

      {/* Middle */}
      <div className="text-center">
        <p className="text-gray-400 text-sm">
          {btcPrice ? `$${btcPrice.toLocaleString()}` : "Loading..."}
        </p>
        <p className="text-red-400 text-xs font-bold">-24.34%</p>
      </div>

      {/* Right */}
      <div className="text-right">
        <p>${wallet?.usd_balance.toFixed(2)}</p>
        <p className="text-gray-400 text-sm">
          {wallet?.btc_balance.toFixed(8)}
        </p>
      </div>
    </div>
  );
}
