import React from 'react';
import { MOCK_FINANCIALS } from '../constants';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, AreaChart, Area, XAxis, YAxis, CartesianGrid } from 'recharts';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

const Finance: React.FC = () => {
  const income = MOCK_FINANCIALS.filter(f => f.type === 'income');
  const expenses = MOCK_FINANCIALS.filter(f => f.type === 'expense');

  const totalIncome = income.reduce((acc, curr) => acc + curr.amount, 0);
  const totalExpense = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  const netProfit = totalIncome - totalExpense;

  // Prepare chart data
  const pieData = [
    { name: 'إيرادات', value: totalIncome },
    { name: 'مصروفات', value: totalExpense },
  ];
  const PIE_COLORS = ['#10b981', '#ef4444'];

  const areaData = [
    { name: 'يوم 1', profit: 400 },
    { name: 'يوم 2', profit: 800 },
    { name: 'يوم 3', profit: 200 },
    { name: 'يوم 4', profit: 1200 },
    { name: 'يوم 5', profit: 900 },
    { name: 'يوم 6', profit: 1500 },
    { name: 'يوم 7', profit: 1100 },
  ];

  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-3xl font-bold text-gray-800">التحليل المالي</h2>
        <p className="text-gray-500">بيان الأرباح والخسائر</p>
      </header>

      {/* Financial Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border-r-4 border-l-0 border-green-500">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-gray-500 font-medium">إجمالي الإيرادات</h3>
            <div className="p-2 bg-green-50 text-green-600 rounded-full"><TrendingUp size={20} /></div>
          </div>
          <p className="text-3xl font-bold text-gray-800">${totalIncome.toLocaleString()}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border-r-4 border-l-0 border-red-500">
          <div className="flex justify-between items-center mb-4">
             <h3 className="text-gray-500 font-medium">إجمالي المصروفات</h3>
             <div className="p-2 bg-red-50 text-red-600 rounded-full"><TrendingDown size={20} /></div>
          </div>
          <p className="text-3xl font-bold text-gray-800">${totalExpense.toLocaleString()}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border-r-4 border-l-0 border-blue-500">
          <div className="flex justify-between items-center mb-4">
             <h3 className="text-gray-500 font-medium">صافي الربح</h3>
             <div className="p-2 bg-blue-50 text-blue-600 rounded-full"><DollarSign size={20} /></div>
          </div>
          <p className={`text-3xl font-bold ${netProfit >= 0 ? 'text-blue-600' : 'text-red-600'}`}>
            ${netProfit.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Charts Area */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
           <h3 className="text-lg font-semibold text-gray-800 mb-6">تفاصيل الإيرادات</h3>
           <div className="h-64">
             <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                   <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                   >
                      {pieData.map((entry, index) => (
                         <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                      ))}
                   </Pie>
                   <Tooltip contentStyle={{ direction: 'rtl' }} />
                </PieChart>
             </ResponsiveContainer>
           </div>
           <div className="flex justify-center gap-6 mt-4">
              <div className="flex items-center gap-2">
                 <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                 <span className="text-sm text-gray-600">إيرادات</span>
              </div>
              <div className="flex items-center gap-2">
                 <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                 <span className="text-sm text-gray-600">مصروفات</span>
              </div>
           </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
           <h3 className="text-lg font-semibold text-gray-800 mb-6">اتجاه الربح (آخر 7 أيام)</h3>
           <div className="h-64">
             <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={areaData}>
                   <defs>
                      <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                         <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                         <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                   </defs>
                   <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                   <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} />
                   <YAxis stroke="#9ca3af" fontSize={12} orientation="right" />
                   <Tooltip contentStyle={{ direction: 'rtl' }} />
                   <Area type="monotone" dataKey="profit" stroke="#3b82f6" fillOpacity={1} fill="url(#colorProfit)" />
                </AreaChart>
             </ResponsiveContainer>
           </div>
        </div>
      </div>

      {/* Transactions List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
         <div className="p-4 border-b border-gray-100">
            <h3 className="font-semibold text-gray-700">المعاملات الأخيرة</h3>
         </div>
         <div className="overflow-x-auto">
            <table className="w-full text-right">
               <thead className="bg-gray-50">
                  <tr>
                     <th className="p-4 text-sm font-semibold text-gray-600">التاريخ</th>
                     <th className="p-4 text-sm font-semibold text-gray-600">الوصف</th>
                     <th className="p-4 text-sm font-semibold text-gray-600">الفئة</th>
                     <th className="p-4 text-sm font-semibold text-gray-600 text-left">المبلغ</th>
                  </tr>
               </thead>
               <tbody>
                  {MOCK_FINANCIALS.map(record => (
                     <tr key={record.id} className="border-b border-gray-50">
                        <td className="p-4 text-sm text-gray-600">{record.date}</td>
                        <td className="p-4 text-sm text-gray-800 font-medium">{record.description}</td>
                        <td className="p-4 text-sm text-gray-600">
                           <span className="bg-gray-100 px-2 py-1 rounded text-xs">{record.category}</span>
                        </td>
                        <td className={`p-4 text-sm font-bold text-left ${record.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                           {record.type === 'income' ? '+' : '-'}${record.amount}
                        </td>
                     </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </div>
    </div>
  );
};

export default Finance;