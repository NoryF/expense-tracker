import React, { useState } from 'react';

const AddExpense = ({ onAdd }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('food');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description || !amount) return;
    onAdd({
      id: Date.now(),
      description,
      amount: parseFloat(amount),
      category,
      date: new Date().toLocaleDateString('ar-SA')
    });
    setDescription('');
    setAmount('');
  };

  return (
    <div className="glass-card p-6 rounded-3xl h-full border border-white/10 shadow-xl flex flex-col justify-center">
      <h2 className="text-xl font-bold mb-6 text-purple-200">➕ إضافة مصروف جديد</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input 
          type="text" 
          placeholder="ماذا اشتريت؟"
          className="w-full bg-white/5 border border-white/10 p-3 rounded-xl focus:outline-none focus:border-purple-500 transition-all"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input 
          type="number" 
          placeholder="المبلغ"
          className="w-full bg-white/5 border border-white/10 p-3 rounded-xl focus:outline-none focus:border-purple-500 transition-all"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <select 
          className="w-full bg-white/5 border border-white/10 p-3 rounded-xl focus:outline-none focus:border-purple-500"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="food">🍔 طعام</option>
          <option value="transport">🚗 مواصلات</option>
          <option value="bills">💡 فواتير</option>
          <option value="shopping">🛍️ تسوق</option>
          <option value="other">📌 أخرى</option>
        </select>
        <button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 py-3 rounded-xl font-bold transition-all shadow-lg shadow-purple-900/20">
          إضافة العملية
        </button>
      </form>
    </div>
  );
};
export default AddExpense;

