import { Line } from "react-chartjs-2";
import { Chart as ChartJS, LineElement, PointElement, LinearScale, CategoryScale } from "chart.js";
ChartJS.register(LineElement, PointElement, LinearScale, CategoryScale);

const LineChart = ({ data }) => {
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded shadow w-full md:w-1/2">
      <h3 className="text-lg font-semibold mb-2 text-gray-800 dark:text-white">Revenue Over Time</h3>
      <Line data={data} />
    </div>
  );
};

export default LineChart;
