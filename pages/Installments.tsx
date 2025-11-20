import React from 'react';
import { MOCK_INSTALLMENTS } from '../constants';
import { Calendar, CheckCircle, Clock, AlertCircle } from 'lucide-react';

const Installments: React.FC = () => {
  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-3xl font-bold text-gray-800">إدارة الأقساط</h2>
        <p className="text-gray-500">تتبع الدفعات والجداول المتأخرة</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         {/* Overview Stats */}
         <div className="bg-gradient-to-br from-blue-500 to-blue-700 text-white p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold mb-4">حالة الدفع</h3>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="bg-white/10 p-4 rounded-lg">
                 <div className="text-3xl font-bold mb-1">{MOCK_INSTALLMENTS.filter(i => i.status === 'paid').length}</div>
                 <div className="text-xs text-blue-100 uppercase tracking-wider">مدفوع</div>
              </div>
              <div className="bg-white/10 p-4 rounded-lg">
                 <div className="text-3xl font-bold mb-1">{MOCK_INSTALLMENTS.filter(i => i.status === 'pending').length}</div>
                 <div className="text-xs text-blue-100 uppercase tracking-wider">قيد الانتظار</div>
              </div>
              <div className="bg-white/10 p-4 rounded-lg border border-red-400/50">
                 <div className="text-3xl font-bold mb-1 text-red-200">{MOCK_INSTALLMENTS.filter(i => i.status === 'overdue').length}</div>
                 <div className="text-xs text-red-200 uppercase tracking-wider">متأخر</div>
              </div>
            </div>
         </div>
         
         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">تاريخ الاستحقاق القادم</h3>
            <div className="space-y-3">
               {MOCK_INSTALLMENTS.filter(i => i.status === 'pending').slice(0, 3).map(i => (
                  <div key={i.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                     <div className="flex items-center gap-3">
                        <div className="bg-blue-100 p-2 rounded-full text-blue-600">
                           <Calendar size={18} />
                        </div>
                        <div>
                           <p className="font-medium text-gray-800">{i.customerName}</p>
                           <p className="text-xs text-gray-500">فاتورة #{i.invoiceId}</p>
                        </div>
                     </div>
                     <div className="text-left">
                        <p className="font-bold text-gray-800">${i.amount}</p>
                        <p className="text-xs text-orange-600 font-medium">يستحق في {i.dueDate}</p>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </div>

      {/* Installments Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100 bg-gray-50">
          <h3 className="font-semibold text-gray-700">كل السجلات</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="p-4 text-sm font-semibold text-gray-600">المعرف</th>
                <th className="p-4 text-sm font-semibold text-gray-600">العميل</th>
                <th className="p-4 text-sm font-semibold text-gray-600">المبلغ</th>
                <th className="p-4 text-sm font-semibold text-gray-600">تاريخ الاستحقاق</th>
                <th className="p-4 text-sm font-semibold text-gray-600">الحالة</th>
                <th className="p-4 text-sm font-semibold text-gray-600">إجراء</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_INSTALLMENTS.map((inst) => {
                let statusColor = 'bg-gray-100 text-gray-600';
                let statusText: string = inst.status;
                let Icon = Clock;
                
                if (inst.status === 'paid') {
                   statusColor = 'bg-green-100 text-green-700';
                   statusText = 'مدفوع';
                   Icon = CheckCircle;
                } else if (inst.status === 'overdue') {
                   statusColor = 'bg-red-100 text-red-700';
                   statusText = 'متأخر';
                   Icon = AlertCircle;
                } else {
                   statusColor = 'bg-yellow-100 text-yellow-700';
                   statusText = 'قيد الانتظار';
                }

                return (
                  <tr key={inst.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                    <td className="p-4 text-sm text-gray-500">#{inst.id}</td>
                    <td className="p-4 font-medium text-gray-800">{inst.customerName}</td>
                    <td className="p-4 font-semibold text-gray-800">${inst.amount}</td>
                    <td className="p-4 text-sm text-gray-600">{inst.dueDate}</td>
                    <td className="p-4">
                      <span className={`flex items-center gap-1 w-fit px-2.5 py-1 rounded-full text-xs font-medium ${statusColor}`}>
                        <Icon size={12} />
                        <span className="capitalize">{statusText}</span>
                      </span>
                    </td>
                    <td className="p-4">
                       <button className="text-blue-600 hover:text-blue-800 text-sm font-medium hover:underline">تفاصيل</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Installments;