import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import * as XLSX from 'xlsx';

// استيراد المكونات
import Header from './components/Header';
import StatsCards from './components/StatsCards';
import AddExpense from './components/AddExpense';
import ExpenseTable from './components/ExpenseTable';
import ExpenseChart from './components/ExpenseChart';
import SavingsTips from './pages/SavingsTips';

function App() {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem('my_expenses_final');
    return saved ? JSON.parse(saved) : [];
  });

  const [currency, setCurrency] = useState('ر.س');

  useEffect(() => {
    localStorage.setItem('my_expenses_final', JSON.stringify(expenses));
  }, [expenses]);

  const exportToExcel = () => {
    if (expenses.length === 0) return alert("السجل فارغ!");
    const worksheet = XLSX.utils.json_to_sheet(expenses);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "المصاريف");
    XLSX.writeFile(workbook, "تقرير_المصاريف.xlsx");
  };

  const addExpense = (newExp) => setExpenses([newExp, ...expenses]);
  const deleteExpense = (id) => setExpenses(expenses.filter(exp => exp.id !== id));

  return (
    <Router>
      <div className="min-h-screen p-4 md:p-8 max-w-6xl mx-auto font-tajawal text-white">
        <Header />

        {/* شريط التحكم */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <div className="glass-card px-4 py-2 rounded-2xl flex items-center gap-3 border border-white/10 shadow-lg">
            <span className="text-xs text-purple-300">العملة:</span>
            {['ر.س', '$', 'د.ك'].map(curr => (
              <button 
                key={curr}
                onClick={() => setCurrency(curr)}
                className={`px-3 py-1 rounded-lg text-sm font-bold transition-all ${currency === curr ? 'bg-purple-600 shadow-lg scale-110' : 'opacity-40 hover:opacity-100'}`}
              >
                {curr}
              </button>
            ))}
          </div>
          <button onClick={exportToExcel} className="glass-card px-6 py-2 rounded-2xl border border-green-500/30 text-green-400 font-bold hover:bg-green-600/20 transition-all">
            Excel 📥
          </button>
        </div>

        <nav className="flex justify-center gap-4 mb-10">
          <Link to="/" className="px-8 py-2 rounded-full glass-card hover:bg-purple-600/40 transition-all border border-white/10 font-bold">🏠 الرئيسية</Link>
          <Link to="/tips" className="px-8 py-2 rounded-full glass-card hover:bg-green-600/40 transition-all border border-white/10 font-bold">💡 النصائح</Link>
        </nav>

        <Routes>
          <Route path="/" element={
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <StatsCards expenses={expenses} currency={currency} />
              
              {/* هنا سر التوازن: Flexbox مع items-stretch */}
              <div className="flex flex-col lg:flex-row gap-6 mt-8 items-stretch">
                <div className="flex-1">
                  <AddExpense onAdd={addExpense} />
                </div>
                <div className="flex-1">
                  <ExpenseChart expenses={expenses} />
                </div>
              </div>

              <div className="mt-10">
                <h2 className="text-xl font-bold mb-6">📋 سجل العمليات</h2>
                <ExpenseTable expenses={expenses} onDelete={deleteExpense} currency={currency} />
              </div>
            </motion.div>
          } />
          <Route path="/tips" element={<SavingsTips />} />
        </Routes>

        <footer className="mt-20 pb-10 text-center">
          <div className="inline-block px-6 py-2 rounded-full bg-white/5 border border-white/10">
             <p className="text-white/40 text-sm font-medium tracking-widest uppercase">
                DESIGNED BY NORY F • 2026 
             </p>
          </div>
        </footer>
      </div>
    </Router>
  );
}
export default App;
