import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { AlertTriangle, DollarSign, Users, Package } from 'lucide-react';
import { MOCK_FINANCIALS, MOCK_INSTALLMENTS, MOCK_PRODUCTS } from '../constants';

const Dashboard: React.FC = () => {
  // Quick Stats Calculations
  const totalIncome = MOCK_FINANCIALS
    .filter(r => r.type === 'income')
    .reduce((acc, curr) => acc + curr.amount, 0);
  
  const totalExpense = MOCK_FINANCIALS
    .filter(r => r.type === 'expense')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const overdueInstallments = MOCK_INSTALLMENTS.filter(i => i.status === 'overdue').length;
  const lowStockItems = MOCK_PRODUCTS.filter(p => p.stock <= p.reorderLevel).length;

  // Chart Data
  const incomeData = [
    { name: 'أسبوع 1', income: 4000, expense: 2400 },
    { name: 'أسبوع 2', income: 3000, expense: 1398 },
    { name: 'أسبوع 3', income: 2000, expense: 5800 },
    { name: 'أسبوع 4', income: 2780, expense: 3908 },
  ];

  const stockData = MOCK_PRODUCTS.map(p => ({ name: p.category, value: p.stock }));
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">لوحة التحكم</h2>
          <p className="text-gray-500">نظرة عامة على أداء الشركة</p>
        </div>
        <div className="bg-white px-4 py-2 rounded-lg shadow-sm border text-sm font-medium text-gray-600">
          {new Date().toLocaleDateString('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500">إجمالي الإيرادات</p>
              <h3 className="text-2xl font-bold text-gray-900 mt-1">${totalIncome.toLocaleString()}</h3>
            </div>
            <div className="p-2 bg-green-100 text-green-600 rounded-lg">
              <DollarSign size={20} />
            </div>
          </div>
          <span className="text-xs text-green-500 font-medium mt-4 inline-block">↑ 12% عن الشهر الماضي</span>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500">أقساط متأخرة</p>
              <h3 className="text-2xl font-bold text-red-600 mt-1">{overdueInstallments}</h3>
            </div>
            <div className="p-2 bg-red-100 text-red-600 rounded-lg">
              <AlertTriangle size={20} />
            </div>
          </div>
          <span className="text-xs text-red-500 font-medium mt-4 inline-block">يتطلب إجراء</span>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500">تنبيهات المخزون المنخفض</p>
              <h3 className="text-2xl font-bold text-orange-600 mt-1">{lowStockItems}</h3>
            </div>
            <div className="p-2 bg-orange-100 text-orange-600 rounded-lg">
              <Package size={20} />
            </div>
          </div>
          <span className="text-xs text-gray-500 mt-4 inline-block">عناصر تحتاج إعادة طلب</span>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500">عملاء نشطون</p>
              <h3 className="text-2xl font-bold text-blue-600 mt-1">1,204</h3>
            </div>
            <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
              <Users size={20} />
            </div>
          </div>
          <span className="text-xs text-green-500 font-medium mt-4 inline-block">↑ 4% مستخدمين جدد</span>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-6">الإيرادات مقابل المصروفات</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={incomeData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" orientation="right" />
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', direction: 'rtl' }} />
                <Bar dataKey="income" fill="#3b82f6" radius={[4, 4, 0, 0]} name="الدخل" />
                <Bar dataKey="expense" fill="#ef4444" radius={[4, 4, 0, 0]} name="المصروفات" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-6">توزيع المخزون</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stockData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                >
                  {stockData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{direction: 'rtl'}} />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {stockData.slice(0, 4).map((item, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <div className="flex items-center">
                    <div className="w-3 h-3 rounded-full ml-2" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                    <span className="text-gray-600">{item.name}</span>
                  </div>
                  <span className="font-medium text-gray-800">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;