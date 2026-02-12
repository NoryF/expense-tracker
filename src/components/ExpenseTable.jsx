import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ExpenseTable = ({ expenses, onDelete, currency }) => {
  return (
    <div className="space-y-3">
      <AnimatePresence mode="popLayout">
        {expenses.map((exp) => (
          <motion.div 
            key={exp.id}
            layout
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.9, x: 30 }}
            className="glass-card flex items-center gap-4 p-4 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors"
          >
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl bg-white/5 border border-white/5">
              {exp.category === 'food' && '🍔'}
              {exp.category === 'transport' && '🚗'}
              {exp.category === 'bills' && '💡'}
              {exp.category === 'shopping' && '🛍️'}
              {exp.category === 'other' && '📌'}
            </div>
            
            <div className="flex-1">
              <h4 className="font-bold text-white text-sm md:text-base">{exp.description}</h4>
              <p className="text-purple-400 text-[10px]">{exp.date}</p>
            </div>
            
            <div className="text-left flex flex-col items-end">
              <p className="font-black text-white md:text-lg">
                {exp.amount} <span className="text-xs font-normal text-purple-300">{currency}</span>
              </p>
              <button 
                onClick={() => onDelete(exp.id)}
                className="text-[10px] text-rose-400 hover:text-rose-200 mt-1 flex items-center gap-1"
              >
                <span>حذف</span> 🗑️
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default ExpenseTable;