import { createFileRoute } from '@tanstack/react-router'


import { Package, Clock, CheckCircle, XCircle, ChevronRight, MapPin, Phone, RotateCcw, Star } from 'lucide-react';
import React, { useState } from 'react';


export const Route = createFileRoute('/orders/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <Orders />;
}


interface Order {
  id: string;
  restaurant: string;
  restaurantImage: string;
  items: Array<{
    name: string;
    quantity: number;
    price: number;
  }>;
  total: number;
  status: 'pending' | 'preparing' | 'delivering' | 'delivered' | 'cancelled';
  orderDate: string;
  estimatedDelivery?: string;
  deliveryAddress: string;
  orderNumber: string;
  paymentMethod: string;
}

const Orders = () => {
  const [activeTab, setActiveTab] = useState<'active' | 'history'>('active');

  const orders: Order[] = [
    {
      id: '1',
      restaurant: 'Jollof Palace',
      restaurantImage: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=100&h=100&fit=crop',
      items: [
        { name: 'Jollof Rice & Chicken', quantity: 2, price: 3.5 },
        { name: 'Fried Plantain', quantity: 1, price: 1.5 },
      ],
      total: 8.5,
      status: 'delivering',
      orderDate: '2026-02-02T14:30:00',
      estimatedDelivery: '15-20 mins',
      deliveryAddress: '123 Main Street, Ikeja, Lagos',
      orderNumber: 'FN-2026-001',
      paymentMethod: 'Card'
    },
    {
      id: '2',
      restaurant: 'Suya Spot',
      restaurantImage: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=100&h=100&fit=crop',
      items: [
        { name: 'Beef Suya', quantity: 1, price: 2.5 },
        { name: 'Chicken Suya', quantity: 1, price: 2.8 },
      ],
      total: 5.3,
      status: 'preparing',
      orderDate: '2026-02-02T15:00:00',
      estimatedDelivery: '30-40 mins',
      deliveryAddress: '123 Main Street, Ikeja, Lagos',
      orderNumber: 'FN-2026-002',
      paymentMethod: 'Cash'
    },
    {
      id: '3',
      restaurant: 'Mama Put Kitchen',
      restaurantImage: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=100&h=100&fit=crop',
      items: [
        { name: 'Pounded Yam & Egusi', quantity: 1, price: 4.0 },
        { name: 'Goat Meat Pepper Soup', quantity: 1, price: 2.0 },
      ],
      total: 6.0,
      status: 'delivered',
      orderDate: '2026-02-01T19:30:00',
      deliveryAddress: '123 Main Street, Ikeja, Lagos',
      orderNumber: 'FN-2026-003',
      paymentMethod: 'Card'
    },
    {
      id: '4',
      restaurant: 'Owambe Delights',
      restaurantImage: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=100&h=100&fit=crop',
      items: [
        { name: 'Small Chops Platter', quantity: 1, price: 5.5 },
      ],
      total: 5.5,
      status: 'delivered',
      orderDate: '2026-01-31T12:00:00',
      deliveryAddress: '123 Main Street, Ikeja, Lagos',
      orderNumber: 'FN-2026-004',
      paymentMethod: 'Card'
    },
    {
      id: '5',
      restaurant: 'Jollof Palace',
      restaurantImage: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=100&h=100&fit=crop',
      items: [
        { name: 'Party Jollof Rice', quantity: 3, price: 4.2 },
      ],
      total: 12.6,
      status: 'cancelled',
      orderDate: '2026-01-30T18:00:00',
      deliveryAddress: '123 Main Street, Ikeja, Lagos',
      orderNumber: 'FN-2026-005',
      paymentMethod: 'Card'
    },
  ];

  const activeOrders = orders.filter(order => 
    order.status === 'pending' || order.status === 'preparing' || order.status === 'delivering'
  );

  const pastOrders = orders.filter(order => 
    order.status === 'delivered' || order.status === 'cancelled'
  );

  const getStatusConfig = (status: Order['status']) => {
    const configs = {
      pending: {
        label: 'Order Placed',
        icon: Clock,
        color: 'text-blue-600',
        bgColor: 'bg-blue-50',
        borderColor: 'border-blue-200'
      },
      preparing: {
        label: 'Preparing',
        icon: Package,
        color: 'text-orange-600',
        bgColor: 'bg-orange-50',
        borderColor: 'border-orange-200'
      },
      delivering: {
        label: 'Out for Delivery',
        icon: Package,
        color: 'text-purple-600',
        bgColor: 'bg-purple-50',
        borderColor: 'border-purple-200'
      },
      delivered: {
        label: 'Delivered',
        icon: CheckCircle,
        color: 'text-green-600',
        bgColor: 'bg-green-50',
        borderColor: 'border-green-200'
      },
      cancelled: {
        label: 'Cancelled',
        icon: XCircle,
        color: 'text-red-600',
        bgColor: 'bg-red-50',
        borderColor: 'border-red-200'
      }
    };
    return configs[status];
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) {
      return `${diffMins} mins ago`;
    } else if (diffHours < 24) {
      return `${diffHours} hours ago`;
    } else if (diffDays === 1) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }
  };

  const OrderCard = ({ order }: { order: Order }) => {
    const statusConfig = getStatusConfig(order.status);
    const StatusIcon = statusConfig.icon;
    const isActive = order.status !== 'delivered' && order.status !== 'cancelled';

    return (
      <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <img
                src={order.restaurantImage}
                alt={order.restaurant}
                className="w-12 h-12 rounded-lg object-cover"
              />
              <div>
                <h3 className="font-bold text-gray-800">{order.restaurant}</h3>
                <p className="text-xs text-gray-500">{order.orderNumber}</p>
              </div>
            </div>
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full ${statusConfig.bgColor} border ${statusConfig.borderColor}`}>
              <StatusIcon className={`w-4 h-4 ${statusConfig.color}`} />
              <span className={`text-xs font-semibold ${statusConfig.color}`}>
                {statusConfig.label}
              </span>
            </div>
          </div>

          {/* Items */}
          <div className="space-y-1 mb-3">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex justify-between text-sm">
                <span className="text-gray-700">
                  {item.quantity}x {item.name}
                </span>
                <span className="text-gray-600">₦{(item.price * item.quantity * 1600).toLocaleString()}</span>
              </div>
            ))}
          </div>

          {/* Total */}
          <div className="flex justify-between items-center pt-3 border-t border-gray-100">
            <span className="text-sm text-gray-600">Total</span>
            <span className="text-lg font-bold text-red-600">₦{(order.total * 1600).toLocaleString()}</span>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50">
          <div className="flex items-center justify-between text-sm mb-2">
            <div className="flex items-center gap-2 text-gray-600">
              <Clock className="w-4 h-4" />
              <span>{formatDate(order.orderDate)}</span>
            </div>
            {isActive && order.estimatedDelivery && (
              <span className="text-green-600 font-semibold">
                ETA: {order.estimatedDelivery}
              </span>
            )}
          </div>

          <div className="flex items-start gap-2 text-xs text-gray-500 mb-3">
            <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
            <span>{order.deliveryAddress}</span>
          </div>

          <div className="flex gap-2">
            {isActive && (
              <>
                <button className="flex-1 bg-red-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-red-700 transition text-sm">
                  Track Order
                </button>
                <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition">
                  <Phone className="w-4 h-4 text-gray-600" />
                </button>
              </>
            )}
            {order.status === 'delivered' && (
              <>
                <button className="flex-1 flex items-center justify-center gap-2 bg-red-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-red-700 transition text-sm">
                  <RotateCcw className="w-4 h-4" />
                  Reorder
                </button>
                <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition">
                  <Star className="w-4 h-4 text-yellow-500" />
                </button>
              </>
            )}
            {order.status === 'cancelled' && (
              <button className="flex-1 flex items-center justify-center gap-2 bg-gray-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-gray-700 transition text-sm">
                <RotateCcw className="w-4 h-4" />
                Reorder
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  const displayOrders = activeTab === 'active' ? activeOrders : pastOrders;

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">My Orders</h1>
          <p className="text-gray-600">Track and manage your orders</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('active')}
            className={`pb-4 px-2 font-semibold transition relative ${
              activeTab === 'active'
                ? 'text-red-600 border-b-2 border-red-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Active Orders
            {activeOrders.length > 0 && (
              <span className="ml-2 bg-red-600 text-white text-xs px-2 py-0.5 rounded-full">
                {activeOrders.length}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`pb-4 px-2 font-semibold transition relative ${
              activeTab === 'history'
                ? 'text-red-600 border-b-2 border-red-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Order History
          </button>
        </div>

        {/* Orders Grid */}
        {displayOrders.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-6">
            {displayOrders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <div className="text-6xl mb-4">📦</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              {activeTab === 'active' ? 'No Active Orders' : 'No Order History'}
            </h2>
            <p className="text-gray-600 mb-6">
              {activeTab === 'active' 
                ? "You don't have any active orders at the moment" 
                : "You haven't placed any orders yet"}
            </p>
            <button 
              onClick={() => window.location.href = '/'}
              className="bg-red-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition"
            >
              Start Ordering
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;