export default function AuthInput({ type = "text", placeholder, value, onChange }) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="w-full bg-[#0F172A] border border-gray-700 focus:border-blue-500 outline-none px-4 py-3 rounded-lg text-white placeholder-gray-500 transition"
    />
  );
}