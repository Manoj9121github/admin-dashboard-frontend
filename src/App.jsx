import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import LineChart from "./components/charts/LineChart";
import BarChart from "./components/charts/BarChart";
import PieChart from "./components/charts/PieChart";
import Tabs from "./components/Tabs";

import { revenueData, userData, subscriptionData } from "./data/Mockstats";
import UserTable from "./components/Tables/UserTable";
import { users } from "./data/Mockusers";

function App() {
  const [activeTab, setActiveTab] = useState("Sales");

  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <div className="flex-1 bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-white">
        <Navbar />
        <main className="p-6 space-y-6">
          <h2 className="text-2xl font-semibold mb-4">📊 Dashboard</h2>

          {/* Tabs */}
          <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />

          {/* Conditional chart rendering */}
          <div className="flex flex-wrap gap-6">
            {activeTab === "Sales" && <LineChart data={revenueData} />}
            {activeTab === "Users" && <BarChart data={userData} />}
            {activeTab === "Subscriptions" && (
              <PieChart data={subscriptionData} />
            )}
          </div>
          <UserTable users={users} />
        </main>
      </div>
    </div>
  );
}

export default App;
