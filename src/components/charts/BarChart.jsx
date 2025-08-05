import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale } from "chart.js";
ChartJS.register(BarElement, CategoryScale, LinearScale);

const BarChart = ({ data }) => {
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded shadow w-full md:w-1/2">
      <h3 className="text-lg font-semibold mb-2 text-gray-800 dark:text-white">Users by Role</h3>
      <Bar data={data} />
    </div>
  );
};

export default BarChart;
