import WalletCard from "../components/WalletCard";
import Transactions from "../components/Transactions";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";
import TradeModal from "../components/TradeModal";
import { useApp } from "../context/AppContext";

export default function Dashboard() {
  const navigate = useNavigate();

  const [wallet, setWallet] = useState({ btc: 0, usd: 0 });
  const [modalType, setModalType] = useState(null);

  

  return (
    <div className="min-h-screen p-4 md:p-10 max-w-6xl mx-auto">
      <Navbar />

      <WalletCard btc={wallet.btc} usd={wallet.usd} />

      {/* Action Buttons */}
      <div className="flex gap-4 mt-6">
        <button
          onClick={() => setModalType("received")}
          className="bg-green-500 px-4 py-2 rounded"
        >
          Deposit
        </button>

        <button
          onClick={() => setModalType("sent")}
          className="bg-red-500 px-4 py-2 rounded"
        >
          Withdraw
        </button>
      </div>

      {modalType && (
        <TradeModal
          type={modalType}
          onClose={() => setModalType(null)}
        />
      )}

      {/* Navigate Button (Hidden trigger for now) */}
      <button
        onClick={() => navigate("/overview")}
        className="mt-10 text-blue-500 mx-2 px-3 py-1 border border-blue-500 rounded-full"
      >
        Overview
      </button>

      <Transactions />
    </div>
  );
}
