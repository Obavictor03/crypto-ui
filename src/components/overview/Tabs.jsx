export default function Tabs() {
  return (
    <div className="flex gap-6 mt-6 border-b border-gray-800">
      <button className="pb-2 border-b-2 border-blue-500">
        Overview
      </button>
      <button className="text-gray-400">Transactions</button>
      <button className="text-gray-400">Earn</button>
    </div>
  );
}