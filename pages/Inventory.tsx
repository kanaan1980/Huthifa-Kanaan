import React, { useState } from 'react';
import { Search, Filter, Plus, AlertTriangle } from 'lucide-react';
import { MOCK_PRODUCTS } from '../constants';
import { Product } from '../types';

const Inventory: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">المخزون</h2>
          <p className="text-gray-500">إدارة المنتجات ومستويات المخزون</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 shadow-sm transition-colors">
          <Plus size={18} />
          إضافة منتج
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative w-full md:w-96">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder="بحث عن منتجات..." 
            className="w-full pr-10 pl-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 w-full md:w-auto justify-center">
            <Filter size={18} />
            تصفية
          </button>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="p-4 font-semibold text-gray-600 text-sm">المعرف</th>
                <th className="p-4 font-semibold text-gray-600 text-sm">اسم المنتج</th>
                <th className="p-4 font-semibold text-gray-600 text-sm">التصنيف</th>
                <th className="p-4 font-semibold text-gray-600 text-sm">العلامة التجارية</th>
                <th className="p-4 font-semibold text-gray-600 text-sm">السعر</th>
                <th className="p-4 font-semibold text-gray-600 text-sm">المخزون</th>
                <th className="p-4 font-semibold text-gray-600 text-sm">الحالة</th>
                <th className="p-4 font-semibold text-gray-600 text-sm">إجراءات</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => {
                const isLowStock = product.stock <= product.reorderLevel;
                return (
                  <tr key={product.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="p-4 text-sm text-gray-600">#{product.id}</td>
                    <td className="p-4 font-medium text-gray-800">{product.name}</td>
                    <td className="p-4 text-sm text-gray-600">{product.category}</td>
                    <td className="p-4 text-sm text-gray-600">{product.brand}</td>
                    <td className="p-4 font-semibold text-gray-800">${product.price.toFixed(2)}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">{product.stock}</span>
                        {isLowStock && (
                          <AlertTriangle size={16} className="text-orange-500" />
                        )}
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        product.stock === 0 
                          ? 'bg-red-100 text-red-700' 
                          : isLowStock 
                            ? 'bg-orange-100 text-orange-700' 
                            : 'bg-green-100 text-green-700'
                      }`}>
                        {product.stock === 0 ? 'نفذت الكمية' : isLowStock ? 'مخزون منخفض' : 'متوفر'}
                      </span>
                    </td>
                    <td className="p-4">
                      <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">تعديل</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filteredProducts.length === 0 && (
          <div className="p-8 text-center text-gray-500">
            لم يتم العثور على منتجات تطابق بحثك.
          </div>
        )}
      </div>
    </div>
  );
};

export default Inventory;