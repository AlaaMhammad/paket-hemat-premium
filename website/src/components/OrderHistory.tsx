import { useState } from 'react';
import { Order } from '../App';

interface OrderHistoryProps {
  orders: Order[];
  onReorder: (order: Order) => void;
}

export function OrderHistory({ orders, onReorder }: OrderHistoryProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'in-progress' | 'completed'>('all');

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-700';
      case 'in-progress':
        return 'bg-blue-100 text-blue-700';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'cancelled':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusText = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return 'مكتمل';
      case 'in-progress':
        return 'جاري التنفيذ';
      case 'pending':
        return 'قيد المراجعة';
      case 'cancelled':
        return 'ملغي';
      default:
        return status;
    }
  };

  const getServiceName = (serviceType: string) => {
    switch(serviceType) {
      case 'carpet-cleaning': return 'غسيل سجاد';
      case 'sofa-cleaning': return 'غسيل كنب';
      case 'curtain-cleaning': return 'غسيل ستائر';
      case 'mattress-cleaning': return 'غسيل مراتب';
      case 'carpet-floor-cleaning': return 'غسيل موكيت';
      default: return 'خدمة غسيل';
    }
  };

  const getServiceIcon = (serviceType: string) => {
    switch(serviceType) {
      case 'carpet-cleaning': return '🪔';
      case 'sofa-cleaning': return '🛋️';
      case 'curtain-cleaning': return '🪟';
      case 'mattress-cleaning': return '🛏️';
      case 'carpet-floor-cleaning': return '📐';
      default: return '🧼';
    }
  };

  const filteredOrders = orders.filter(order => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'in-progress') return order.status === 'in-progress' || order.status === 'pending';
    if (activeFilter === 'completed') return order.status === 'completed';
    return true;
  });

  return (
    <div className="p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2">
        <h2 className="text-gray-800 mb-1">طلباتي</h2>
        <p className="text-gray-600">سجل جميع طلبات الغسيل</p>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-6 bg-gray-100 p-1 rounded-xl">
        <button
          onClick={() => setActiveFilter('all')}
          className={`flex-1 py-2 px-4 rounded-lg text-sm transition-all ${
            activeFilter === 'all'
              ? 'bg-white text-gray-800 shadow-sm'
              : 'text-gray-600'
          }`}
        >
          الكل ({orders.length})
        </button>
        <button
          onClick={() => setActiveFilter('in-progress')}
          className={`flex-1 py-2 px-4 rounded-lg text-sm transition-all ${
            activeFilter === 'in-progress'
              ? 'bg-white text-gray-800 shadow-sm'
              : 'text-gray-600'
          }`}
        >
          قيد التنفيذ ({orders.filter(o => o.status === 'in-progress' || o.status === 'pending').length})
        </button>
        <button
          onClick={() => setActiveFilter('completed')}
          className={`flex-1 py-2 px-4 rounded-lg text-sm transition-all ${
            activeFilter === 'completed'
              ? 'bg-white text-gray-800 shadow-sm'
              : 'text-gray-600'
          }`}
        >
          مكتمل ({orders.filter(o => o.status === 'completed').length})
        </button>
      </div>

      {/* Orders List */}
      {filteredOrders.length > 0 ? (
        <div className="space-y-3">
          {filteredOrders.map(order => (
            <div key={order.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{getServiceIcon(order.serviceType)}</span>
                  <div>
                    <h3 className="text-gray-800">{getServiceName(order.serviceType)}</h3>
                    <p className="text-sm text-gray-600">{order.details}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs ${getStatusColor(order.status)}`}>
                  {getStatusText(order.status)}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm mb-3">
                <div className="flex items-center gap-2 text-gray-600">
                  <span>📅</span>
                  <span>{order.date}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <span>🕐</span>
                  <span>{order.time}</span>
                </div>
                {order.numberOfGuests && (
                  <div className="flex items-center gap-2 text-gray-600">
                    <span>👥</span>
                    <span>{order.numberOfGuests} ضيف</span>
                  </div>
                )}
                {order.mealType && (
                  <div className="flex items-center gap-2 text-gray-600">
                    <span>🍽️</span>
                    <span>{order.mealType}</span>
                  </div>
                )}
              </div>

              <div className="mb-3 text-sm">
                <div className="flex items-start gap-2 text-gray-600">
                  <span>📍</span>
                  <span>{order.pickupLocation || order.address}</span>
                </div>
                {order.specialRequests && (
                  <div className="flex items-start gap-2 text-gray-600 mt-2">
                    <span>📝</span>
                    <span className="text-xs">{order.specialRequests}</span>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <p className="text-green-700">{order.price} ريال</p>
                {order.status === 'completed' && (
                  <button
                    onClick={() => onReorder(order)}
                    className="text-sm bg-green-50 hover:bg-green-100 text-green-700 px-4 py-2 rounded-lg transition-colors"
                  >
                    احجز مرة أخرى
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <span className="text-6xl mb-4 block">🧼</span>
          <p className="text-gray-600 mb-2">لا توجد طلبات</p>
          <p className="text-sm text-gray-500">اطلب خدمة غسيل الآن</p>
        </div>
      )}
    </div>
  );
}