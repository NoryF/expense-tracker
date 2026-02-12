import React from 'react';

const TipCard = ({ icon, title, text }) => (
  <div className="glass-card p-6 rounded-3xl hover:border-purple-500/50 transition-all">
    <div className="text-4xl mb-4">{icon}</div>
    <h3 className="text-xl font-bold mb-2 text-white">{title}</h3>
    <p className="text-purple-200 text-sm leading-relaxed">{text}</p>
  </div>
);

const SavingsTips = () => {
  const tips = [
    { icon: "📉", title: "قاعدة 50/30/20", text: "خصص 50% للاحتياجات، 30% للرغبات، و20% للادخار أو سداد الديون." },
    { icon: "☕", title: "تأثير اللاتيه", text: "المبالغ الصغيرة التي تصرفها يومياً على أشياء غير ضرورية قد تشكل ثروة على المدى البعيد." },
    { icon: "🛍️", title: "قاعدة الـ 24 ساعة", text: "قبل شراء أي شيء غير ضروري، انتظر 24 ساعة. غالباً ستجد أنك لا تحتاجه فعلاً." },
    { icon: "💡", title: "وفر في الفواتير", text: "مراجعة اشتراكاتك الشهرية غير المستخدمة قد توفر لك مبالغ مفاجئة نهاية الشهر." }
  ];

  return (
    <div className="fade-in">
      <h2 className="text-3xl font-bold text-white mb-8 text-center"> نصائح لزيادة ادخارك💡</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tips.map((tip, index) => (
          <TipCard key={index} {...tip} />
        ))}
      </div>
      <div className="mt-10 p-6 glass-card rounded-3xl border-l-4 border-yellow-400">
        <p className="text-yellow-400 font-bold mb-2">نصيحة اليوم:</p>
        <p className="text-white italic">"لا تدخر ما يتبقى بعد الإنفاق، بل أنفق ما يتبقى بعد الادخار." - وارن بافيت</p>
      </div>
    </div>
  );
};

export default SavingsTips;