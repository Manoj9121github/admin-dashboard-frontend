export const revenueData = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May"],
  datasets: [
    {
      label: "Revenue",
      data: [12000, 19000, 3000, 5000, 20000],
      fill: false,
      borderColor: "#3b82f6",
      tension: 0.1,
    },
  ],
};

export const userData = {
  labels: ["Admin", "Manager", "Viewer"],
  datasets: [
    {
      label: "Users",
      data: [10, 30, 60],
      backgroundColor: ["#10b981", "#3b82f6", "#f59e0b"],
    },
  ],
};

export const subscriptionData = {
  labels: ["Free", "Basic", "Pro"],
  datasets: [
    {
      label: "Subscriptions",
      data: [50, 25, 25],
      backgroundColor: ["#f87171", "#60a5fa", "#34d399"],
    },
  ],
};
