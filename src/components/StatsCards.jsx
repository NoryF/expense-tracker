import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ title, value, currency, gradient, index }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: index * 0.1 }}
    whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.2)" }}
    className="rounded-3xl p-5 text-center shadow-lg cursor-default border border-white/10" 
    style={{ background: gradient }}
  >
    <p className="text-white/80 text-xs font-medium mb-1">{title}</p>
    <p className="text-white text-xl md:text-2xl font-black">
      {value} <span className="text-xs font-light opacity-80">{currency}</span>
    </p>
  </motion.div>
);

const StatsCards = ({ expenses, currency }) => {
  const total = expenses.reduce((acc, curr) => acc + Number(curr.amount), 0);
  const avg = expenses.length > 0 ? (total / expenses.length).toFixed(0) : 0;
  const max = expenses.length > 0 ? Math.max(...expenses.map(e => e.amount)) : 0;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <Card index={0} title="إجمالي المصاريف" value={total} currency={currency} gradient="linear-gradient(135deg, #f43f5e, #e11d48)" />
      <Card index={1} title="عدد العمليات" value={expenses.length} currency="عملية" gradient="linear-gradient(135deg, #8b5cf6, #7c3aed)" />
      <Card index={2} title="أعلى عملية" value={max} currency={currency} gradient="linear-gradient(135deg, #f59e0b, #d97706)" />
      <Card index={3} title="المتوسط" value={avg} currency={currency} gradient="linear-gradient(135deg, #10b981, #059669)" />
    </div>
  );
};

export default StatsCards;

