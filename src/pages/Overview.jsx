import TopBar from "../components/overview/TopBar";
import BalanceCard from "../components/overview/BalanceCard";
import Tabs from "../components/overview/Tabs";
import SubTabs from "../components/overview/SubTabs";
import GuaranteeBanner from "../components/overview/GuaranteeBanner";
import Chart from "../components/overview/Chart";
import AssetRow from "../components/overview/AssetRow";
import { useNavigate } from "react-router-dom";


export default function Overview() {
  const navigate = useNavigate();  
  
  return (
    <div className="min-h-screen p-4 md:p-8 max-w-5xl mx-auto">
      
      <TopBar />

      <BalanceCard />

      <Tabs />

      <SubTabs />

      <GuaranteeBanner />

      <Chart />

      <AssetRow />

      {/* Navigate Button (Hidden trigger for now) */}
      <button
        onClick={() => navigate("/dashboard")}
        className="mt-10 text-blue-500"
      >
        Go to Dashboard
      </button>

    </div>
  );
}