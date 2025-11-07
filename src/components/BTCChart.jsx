import React from 'react'
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, LinearElement, PointElement, CategoryScale, LinearScale } from 'chart.js';


ChartJS.register(LinearElement, PointElement, CategoryScale, LinearScale);

 const BTCChart = () => {
    const data = {
        labels: ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'],
        datasets: [
            {
                label: 'BTS Price',
                data: [$0, $200, $400, $600, $800],
                borderColor: '#3b82f6',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                tension :0.4,
                fill: true,
            },
        ],
    };

    const options = {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: {
            y: {ticks: {color: '#6b7280'}, grid: {display: false} },
            x: {ticks: {color: '#6b7280'}, grid: {display: false} },
        },
    };


  return (
    <div className="bg-white shadow-md rounded-xl p-6">
        <h2 className="font-semibold mb-4">BTC Prices</h2>
        <Line data={data} options={options} height={100} />
    </div>
  );
};
export default BTCChart;    
