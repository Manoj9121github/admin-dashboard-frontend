import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
ChartJS.register(ArcElement, Tooltip, Legend);

const PieChart = ({ data }) => {
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded shadow w-full md:w-1/2">
      <h3 className="text-lg font-semibold mb-2 text-gray-800 dark:text-white">Subscriptions</h3>
      <Pie data={data} />
    </div>
  );
};

export default PieChart;
