export default function AuthButton({ text, onClick, loading }) {
  return (
    <button
      onClick={onClick}
      className="w-full bg-blue-600 hover:bg-blue-700 transition py-3 rounded-lg font-semibold"
    >
      {loading ? "Processing..." : text}
    </button>
  );
}