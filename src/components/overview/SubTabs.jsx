export default function SubTabs() {
  return (
    <div className="flex justify-between items-center mt-4 overflow-x-auto">
      
      <div className="flex gap-2 shrink-0">
        <button className="bg-gray-800 px-4 py-1 rounded-lg whitespace-nowrap">
          Holdings
        </button>
        <button className="bg-gray-800/50 px-4 py-1 rounded-lg text-gray-400 whitespace-nowrap">
          All-time profit
        </button>
        <button className="bg-gray-800/50 px-4 py-1 rounded-lg text-gray-400 whitespace-nowrap">
          Allocation
        </button>
      </div>

      <button className="border border-blue-500 text-blue-400 px-4 py-1 rounded-lg shrink-0 ml-4">
        Analyze
      </button>
    </div>
  );
}