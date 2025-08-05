const Tabs = ({ activeTab, setActiveTab }) => {
  const tabs = ["Sales", "Users", "Subscriptions"];

  return (
    <div className="flex gap-4 mb-4">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition 
            ${
              activeTab === tab
                ? "bg-blue-600 text-white"
                : "bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white"
            }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};

export default Tabs;
