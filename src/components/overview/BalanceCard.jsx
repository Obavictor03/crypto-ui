import { useApp } from '../../context/AppContext';

export default function BalanceSection() {
  const { wallet } = useApp();

  // ✅ Handle loading state
  if (!wallet) {
    return (
      <div className="animate-pulse">
        <div className="h-10 w-48 bg-gray-700 rounded mb-3"></div>
        <div className="h-4 w-32 bg-gray-700 rounded mb-2"></div>
        <div className="h-4 w-40 bg-gray-700 rounded"></div>
      </div>
    );
  }

  const formattedBalance = wallet.usd_balance.toFixed(2);

  return (
    <div>
      <h1 className="text-4xl md:text-5xl font-bold">
        ${Number(formattedBalance).toLocaleString()}
        <span className="text-gray-400"></span>
      </h1>

      <div className="mt-3 text-red-400 text-xs font-bold">
        24h: + $134,328.17 ▼24.72%
      </div>

      <div className="text-red-400 text-xs font-bold">
        All-time: - $134,328.17 ▼24.72%
      </div>
    </div>
  );
}