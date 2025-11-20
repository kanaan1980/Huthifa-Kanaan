import React, { useState } from 'react';
import { Search, ShoppingCart, Trash2, Plus, Minus, CreditCard, AlertTriangle } from 'lucide-react';
import { MOCK_PRODUCTS } from '../constants';
import { Product, CartItem } from '../types';

const Sales: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('الكل');

  // Extract categories from mock products and add 'الكل'
  const categories = ['الكل', ...Array.from(new Set(MOCK_PRODUCTS.map(p => p.category)))];

  const filteredProducts = MOCK_PRODUCTS.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'الكل' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }));
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-8rem)] lg:h-[calc(100vh-4rem)] gap-4 lg:gap-6 overflow-hidden">
      {/* Product Selection Area */}
      <div className="flex-1 flex flex-col min-h-0 space-y-4">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex-shrink-0">
          <div className="flex gap-4 mb-4">
            <div className="relative flex-1">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="text" 
                placeholder="بحث عن منتجات..." 
                className="w-full pr-10 pl-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm md:text-base"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === cat 
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-200' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-1 custom-scrollbar">
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-4">
            {filteredProducts.map(product => (
              <div 
                key={product.id}
                onClick={() => addToCart(product)}
                className="bg-white p-3 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 cursor-pointer group flex flex-col h-full relative overflow-hidden"
              >
                <div className="relative aspect-[4/3] bg-gray-50 rounded-lg mb-3 overflow-hidden">
                  <img 
                    src={`https://picsum.photos/seed/${product.id}/400/300`} 
                    alt={product.name} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
                  
                  {/* Stock Badge */}
                  <div className="absolute top-2 right-2 z-10">
                    {product.stock <= 5 ? (
                      <span className="bg-red-500/90 backdrop-blur text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-sm flex items-center gap-1">
                        <AlertTriangle size={10} />
                        {product.stock}
                      </span>
                    ) : (
                      <span className="bg-white/90 backdrop-blur text-gray-700 text-[10px] font-bold px-2 py-1 rounded-full shadow-sm">
                        {product.stock} متوفر
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex-1 flex flex-col">
                  <div className="mb-1">
                    <span className="text-[10px] text-blue-600 font-medium bg-blue-50 px-1.5 py-0.5 rounded">{product.category}</span>
                  </div>
                  <h4 className="font-bold text-gray-800 text-sm leading-tight mb-1 line-clamp-2 group-hover:text-blue-600 transition-colors" title={product.name}>
                    {product.name}
                  </h4>
                  <p className="text-xs text-gray-500 mb-3">{product.brand}</p>
                  
                  <div className="mt-auto flex items-center justify-between">
                    <span className="font-bold text-gray-900 text-base">${product.price}</span>
                    <button className="w-8 h-8 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm transform group-hover:scale-110">
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cart Area - Mobile Responsive */}
      <div className="w-full lg:w-96 bg-white rounded-t-2xl lg:rounded-xl shadow-[0_-4px_20px_rgba(0,0,0,0.05)] lg:shadow-lg border border-gray-100 flex flex-col flex-shrink-0 h-[40vh] lg:h-auto z-10 relative">
        <div className="p-4 border-b border-gray-100 bg-gray-50 rounded-t-2xl lg:rounded-t-xl flex justify-between items-center">
          <h3 className="font-bold text-gray-800 flex items-center gap-2">
            <ShoppingCart size={20} className="text-blue-600" />
            <span className="text-sm md:text-base">المبيعات الحالية</span>
          </h3>
          <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded-full">
            {cart.reduce((acc, item) => acc + item.quantity, 0)} عناصر
          </span>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-2">
              <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center">
                <ShoppingCart size={32} className="opacity-20" />
              </div>
              <p className="text-sm">السلة فارغة</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="flex gap-3 bg-gray-50 p-2 rounded-lg group hover:bg-gray-100 transition-colors">
                <div className="w-14 h-14 bg-white rounded-md flex-shrink-0 overflow-hidden border border-gray-100">
                   <img src={`https://picsum.photos/seed/${item.id}/100/100`} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-gray-800 line-clamp-1">{item.name}</h4>
                  <div className="text-blue-600 font-bold text-sm mt-0.5">${(item.price * item.quantity).toFixed(2)}</div>
                  
                  <div className="flex items-center gap-2 mt-1.5">
                    <div className="flex items-center bg-white rounded-md shadow-sm border border-gray-100 h-7">
                      <button 
                        onClick={(e) => { e.stopPropagation(); updateQuantity(item.id, -1); }}
                        className="w-7 h-full flex items-center justify-center text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-r-md transition-colors"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-6 text-center text-xs font-bold">{item.quantity}</span>
                      <button 
                         onClick={(e) => { e.stopPropagation(); updateQuantity(item.id, 1); }}
                         className="w-7 h-full flex items-center justify-center text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-l-md transition-colors"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-400 hover:text-red-600 hover:bg-red-50 p-1.5 rounded-md transition-colors mr-auto"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-4 border-t border-gray-100 bg-gray-50 lg:rounded-b-xl">
          <div className="flex justify-between items-end mb-4">
            <span className="text-gray-500 text-sm">الإجمالي</span>
            <span className="font-bold text-xl text-gray-900">${(cartTotal * 1.1).toFixed(2)}</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
             <button 
              className="bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 text-sm shadow-lg shadow-blue-200 disabled:opacity-50 disabled:shadow-none"
              disabled={cart.length === 0}
            >
              دفع نقدي
            </button>
            <button 
              className="bg-white border border-blue-600 text-blue-600 hover:bg-blue-50 py-2.5 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 text-sm disabled:opacity-50 disabled:border-gray-300 disabled:text-gray-400"
              disabled={cart.length === 0}
            >
              <CreditCard size={16} />
              تقسيط
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sales;