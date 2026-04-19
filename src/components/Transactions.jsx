import { useApp } from "../context/AppContext";

export default function Transactions() {
  const { transactions } = useApp();

  return (
    <div className="bg-[#0F172A] border border-gray-800 rounded-2xl p-6 mt-6 shadow-lg">
      <h2 className="text-lg font-semibold mb-6">Recent activity</h2>

      {/* Table Header */}
      <div className="hidden md:grid md:grid-cols-4 text-gray-400 text-sm mb-4">
        <p>Type</p>
        <p>Amount</p>
        <p>Date</p>
        <p>Status</p>
      </div>

      <div className="border-t border-gray-800" />

      {/* Scrollable Container for Transactions */}
      <div className="max-h-96 overflow-y-auto">
        {/* Rows */}
        {transactions.map((tx) => (
          <div
            key={tx.id}
            className="flex flex-col md:grid md:grid-cols-4 items-start md:items-center py-4 border-b border-gray-800 gap-2 md:gap-0 "
          >
            {/* Type */}
            <p className="text-white">
              <span className="md:hidden text-gray-400 text-xs">Type: </span>
              {tx.type === "sent" ? "Sent" : "Received"}
            </p>

            {/* Amount */}
            <p className={tx.type === "sent" ? "text-red-500" : "text-green-400"}>
              <span className="md:hidd    en text-gray-400 text-xs"></span>
              {tx.type === "sent" ? "-" : "+"}
              {tx.btc_amount.toFixed(8)} BTC
            </p>

            {/* Date */}
            <p className="text-gray-300">
              <span className="md:hidden text-gray-400 text-xs">Date: </span>
              {new Date(tx.created_at).toLocaleDateString()}
            </p>

            {/* Status */}
            <span
              className={`text-xs px-3 py-1 w-max rounded-full border ${
                tx.status === "pending"
                  ? "text-yellow-400 border-yellow-400"
                  : "text-green-400 border-green-400"
              }`}
            >
              <span className="md:hidden text-gray-400 text-xs mr-1">
                Status:{" "}
              </span>
              {tx.status === "pending" ? "Pending" : "Completed"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
