import { createContext, useContext, useState, useEffect } from "react";
import API from "../services/api";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [wallet, setWallet] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [btcPrice, setBtcPrice] = useState(0);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchAllData = async () => {
    setLoading(true);

    try {
      const [walletRes, txRes, priceRes, profileRes] = await Promise.all([
        API.get("wallet/"),
        API.get("history/"),
        API.get("btc-price/"),
        API.get("profile/"),
      ]);

      // 🔥 SMART WALLET UPDATE (NO MORE 0 FLICKER)
      if (walletRes.data) {
        setWallet((prev) => {
          const newWallet = walletRes.data;

          // 🚨 If API returns 0 but we had a valid value before → keep old USD
          if (
            prev &&
            newWallet.usd_balance === 0 &&
            prev.usd_balance > 0
          ) {
            return {
              ...newWallet,
              usd_balance: prev.usd_balance,
            };
          }

          return newWallet;
        });
      }

      if (txRes.data) setTransactions(txRes.data);
      if (priceRes.data) setBtcPrice(priceRes.data.btc_price);
      if (profileRes.data) setProfile(profileRes.data);

    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const depositBTC = async (amount) => {
    try {
      await API.post("deposit/", { amount });
      await fetchAllData();
    } catch (err) {
      console.log("Deposit error:", err);
    }
  };

  const withdrawBTC = async (data) => {
    try {
      await API.post("withdraw/", data);
      await fetchAllData();
    } catch (err) {
      console.error("Withdraw error:", err.response?.data || err);
    }
  };

  useEffect(() => {
    fetchAllData();

    const interval = setInterval(fetchAllData, 15000);
    return () => clearInterval(interval);
  }, []);

  return (
    <AppContext.Provider
      value={{
        wallet,
        transactions,
        btcPrice,
        profile,
        loading,
        depositBTC,
        withdrawBTC,
        fetchAllData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};