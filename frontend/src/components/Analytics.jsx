import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar, Pie } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);

function Analytics({ analytics }) {
  const categoryData = {
    labels: analytics.categoryLabels || [],
    datasets: [
      {
        label: 'Amount',
        data: analytics.categoryValues || [],
        backgroundColor: [
          '#06b6d4',
          '#ec4899',
          '#f59e0b',
          '#8b5cf6',
          '#10b981',
          '#ef4444',
        ],
        borderColor: '#0f172a',
        borderWidth: 2,
      },
    ],
  };

  const dayData = {
    labels: analytics.dayLabels || [],
    datasets: [
      {
        label: 'Total Spending',
        data: analytics.dayValues || [],
        backgroundColor: '#06b6d4',
        borderColor: '#0e7490',
        borderWidth: 1,
        borderRadius: 4,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        labels: {
          color: '#cbd5e1',
          font: {
            size: 12,
          },
        },
      },
      tooltip: {
        backgroundColor: '#1e293b',
        titleColor: '#f1f5f9',
        bodyColor: '#cbd5e1',
        borderColor: '#334155',
        borderWidth: 1,
      },
    },
    scales: {
      y: {
        ticks: { color: '#cbd5e1' },
        grid: { color: '#334155' },
      },
      x: {
        ticks: { color: '#cbd5e1' },
        grid: { color: '#334155' },
      },
    },
  };

  return (
    <section className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
        <h3 className="font-semibold mb-4">By Category</h3>
        {analytics.categoryLabels && analytics.categoryLabels.length > 0 ? (
          <Pie data={categoryData} options={chartOptions} />
        ) : (
          <div className="text-center text-slate-400 py-8">
            No data to display
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
        <h3 className="font-semibold mb-4">Spending Over Time</h3>
        {analytics.dayLabels && analytics.dayLabels.length > 0 ? (
          <Bar data={dayData} options={chartOptions} />
        ) : (
          <div className="text-center text-slate-400 py-8">
            No data to display
          </div>
        )}
      </div>
    </section>
  );
}

export default Analytics;
