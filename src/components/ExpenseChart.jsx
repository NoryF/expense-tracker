import React from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const ExpenseChart = ({ expenses }) => {
  const categoryTotals = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + Number(curr.amount);
    return acc;
  }, {});

  const data = {
    labels: Object.keys(categoryTotals),
    datasets: [{
      data: Object.values(categoryTotals),
      backgroundColor: ['#f43f5e', '#3b82f6', '#f59e0b', '#ec4899', '#10b981'],
      borderWidth: 0,
    }],
  };

  const options = {
    plugins: {
      legend: { position: 'bottom', labels: { color: '#fff', font: { family: 'Tajawal' } } }
    },
    maintainAspectRatio: false // مهم جداً للتحكم بالارتفاع
  };

  return (
    <div className="glass-card p-6 rounded-3xl h-full border border-white/10 shadow-xl flex flex-col items-center">
      <h2 className="text-lg font-bold mb-4 text-purple-200">📊 توزيع المصاريف</h2>
      <div className="w-full flex-1 min-h-[250px] flex items-center justify-center">
        {expenses.length > 0 ? (
          <Pie data={data} options={options} />
        ) : (
          <p className="text-white/30 text-sm italic">لا توجد بيانات كافية</p>
        )}
      </div>
    </div>
  );
};
export default ExpenseChart;