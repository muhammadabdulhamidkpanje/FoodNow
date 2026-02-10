import { createFileRoute } from '@tanstack/react-router'
import { Star, Clock, MapPin, Heart, Minus, Plus, ShoppingCart, X, Search, ChevronLeft } from 'lucide-react';
import React, { useState } from 'react';

export const Route = createFileRoute('/restaurant/$restaurant')({
  component: RouteComponent,
})

function RouteComponent() {
  return <RestaurantMenu />;
}


interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  popular?: boolean;
  spicy?: boolean;
}

interface CartItem extends MenuItem {
  quantity: number;
}

const RestaurantMenu = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  const restaurant = {
    name: 'Jollof Palace',
    cuisine: 'Nigerian Classics',
    rating: 4.9,
    reviews: 456,
    deliveryTime: '30-40',
    deliveryFee: 1.5,
    minOrder: 3.0,
    distance: '3.1 km',
    image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=1200&h=400&fit=crop',
    address: '123 Allen Avenue, Ikeja, Lagos'
  };

  const categories = ['All', 'Rice Dishes', 'Soups & Swallows', 'Sides', 'Drinks'];

  const menuItems: MenuItem[] = [
    {
      id: 1,
      name: 'Party Jollof Rice',
      description: 'Authentic Nigerian jollof rice cooked with aromatic spices, served with fried chicken',
      price: 4.2,
      image: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=400&h=300&fit=crop',
      category: 'Rice Dishes',
      popular: true,
      spicy: true
    },
    {
      id: 2,
      name: 'Fried Rice Combo',
      description: 'Flavorful fried rice with mixed vegetables, chicken, and plantain',
      price: 3.8,
      image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400&h=300&fit=crop',
      category: 'Rice Dishes',
      popular: true
    },
    {
      id: 3,
      name: 'Coconut Rice',
      description: 'Fragrant rice cooked in coconut milk with vegetables',
      price: 3.5,
      image: 'https://images.unsplash.com/photo-1516714819001-8ee7a13b71d7?w=400&h=300&fit=crop',
      category: 'Rice Dishes'
    },
    {
      id: 4,
      name: 'Pounded Yam & Egusi',
      description: 'Smooth pounded yam served with rich egusi soup and assorted meat',
      price: 5.0,
      image: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=400&h=300&fit=crop',
      category: 'Soups & Swallows',
      popular: true
    },
    {
      id: 5,
      name: 'Pounded Yam & Efo Riro',
      description: 'Pounded yam with spinach stew, fish, and assorted meat',
      price: 5.2,
      image: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=400&h=300&fit=crop',
      category: 'Soups & Swallows',
      spicy: true
    },
    {
      id: 6,
      name: 'Amala & Ewedu',
      description: 'Traditional amala served with ewedu soup and gbegiri',
      price: 4.5,
      image: 'https://images.unsplash.com/photo-1609501676725-7186f017a4b7?w=400&h=300&fit=crop',
      category: 'Soups & Swallows'
    },
    {
      id: 7,
      name: 'Fried Plantain',
      description: 'Sweet ripe plantain fried to golden perfection',
      price: 1.5,
      image: 'https://images.unsplash.com/photo-1587334206785-7c75eaa9f93e?w=400&h=300&fit=crop',
      category: 'Sides',
      popular: true
    },
    {
      id: 8,
      name: 'Moi Moi',
      description: 'Steamed bean pudding with eggs and fish',
      price: 2.0,
      image: 'https://images.unsplash.com/photo-1626804475297-41608ea09aeb?w=400&h=300&fit=crop',
      category: 'Sides'
    },
    {
      id: 9,
      name: 'Coleslaw',
      description: 'Fresh cabbage salad with creamy dressing',
      price: 1.2,
      image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop',
      category: 'Sides'
    },
    {
      id: 10,
      name: 'Chapman',
      description: 'Refreshing Nigerian cocktail with mixed fruits',
      price: 1.8,
      image: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?w=400&h=300&fit=crop',
      category: 'Drinks'
    },
    {
      id: 11,
      name: 'Zobo Drink',
      description: 'Traditional hibiscus drink, sweet and tangy',
      price: 1.5,
      image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400&h=300&fit=crop',
      category: 'Drinks'
    },
    {
      id: 12,
      name: 'Fresh Juice',
      description: 'Freshly squeezed orange or pineapple juice',
      price: 2.0,
      image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=300&fit=crop',
      category: 'Drinks'
    }
  ];

  const filteredItems = menuItems.filter(item => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (item: MenuItem) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const updateQuantity = (id: number, delta: number) => {
    setCartItems(prev => {
      return prev.map(item => {
        if (item.id === id) {
          const newQuantity = item.quantity + delta;
          return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
        }
        return item;
      }).filter(item => item.quantity > 0);
    });
  };

  const removeFromCart = (id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const cartTotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Hero Section */}
      <div className="relative h-48 md:h-64">
        <img 
          src={restaurant.image} 
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        {/* Back Button */}
        <button 
          onClick={() => window.history.back()}
          className="absolute top-4 left-4 bg-white p-2 rounded-full shadow-lg hover:bg-gray-100 transition"
        >
          <ChevronLeft className="w-5 h-5 text-gray-800" />
        </button>

        {/* Favorite Button */}
        <button 
          onClick={() => setIsFavorite(!isFavorite)}
          className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-lg hover:bg-gray-100 transition"
        >
          <Heart 
            className={`w-5 h-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-800'}`}
          />
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Restaurant Info */}
        <div className="bg-white rounded-xl shadow-md -mt-12 relative z-10 p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">{restaurant.name}</h1>
          <p className="text-gray-600 mb-4">{restaurant.cuisine}</p>
          
          <div className="flex flex-wrap gap-4 text-sm mb-4">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="font-semibold">{restaurant.rating}</span>
              <span className="text-gray-500">({restaurant.reviews} reviews)</span>
            </div>
            <div className="flex items-center gap-1 text-gray-600">
              <Clock className="w-4 h-4" />
              <span>{restaurant.deliveryTime} min</span>
            </div>
            <div className="flex items-center gap-1 text-gray-600">
              <MapPin className="w-4 h-4" />
              <span>{restaurant.distance}</span>
            </div>
          </div>

          <div className="flex gap-4 text-sm">
            <div className="bg-green-50 text-green-700 px-3 py-1 rounded-full font-semibold">
              ₦{(restaurant.deliveryFee * 1600).toLocaleString()} delivery
            </div>
            <div className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full font-semibold">
              Min order: ₦{(restaurant.minOrder * 1600).toLocaleString()}
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-xl shadow-md p-4 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search menu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="mb-6">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full font-semibold whitespace-nowrap transition ${
                  selectedCategory === category
                    ? 'bg-red-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Items */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          {filteredItems.map(item => (
            <div key={item.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
              <div className="relative h-48">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
                {item.popular && (
                  <div className="absolute top-3 left-3 bg-red-600 text-white px-2 py-1 rounded-full text-xs font-semibold">
                    Popular
                  </div>
                )}
                {item.spicy && (
                  <div className="absolute top-3 right-3 bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                    🌶️ Spicy
                  </div>
                )}
              </div>

              <div className="p-4">
                <h3 className="font-bold text-lg text-gray-800 mb-1">{item.name}</h3>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">{item.description}</p>
                
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-red-600">
                    ₦{(item.price * 1600).toLocaleString()}
                  </span>
                  
                  {cartItems.find(i => i.id === item.id) ? (
                    <div className="flex items-center gap-2 bg-red-600 rounded-lg">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-2 text-white hover:bg-red-700 rounded-l-lg transition"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="text-white font-semibold min-w-[20px] text-center">
                        {cartItems.find(i => i.id === item.id)?.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-2 text-white hover:bg-red-700 rounded-r-lg transition"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => addToCart(item)}
                      className="bg-red-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-700 transition flex items-center gap-2"
                    >
                      <Plus className="w-4 h-4" />
                      Add
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="text-center py-12 bg-white rounded-xl">
            <p className="text-gray-500 text-lg">No items found</p>
            <button 
              onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
              className="mt-4 text-red-600 font-semibold hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>

      {/* Floating Cart Button */}
      {cartCount > 0 && (
        <button
          onClick={() => setIsCartOpen(true)}
          className="fixed bottom-6 right-6 bg-red-600 text-white px-6 py-4 rounded-full shadow-2xl hover:bg-red-700 transition flex items-center gap-3 z-40"
        >
          <ShoppingCart className="w-5 h-5" />
          <span className="font-bold">{cartCount} items</span>
          <span className="bg-white text-red-600 px-3 py-1 rounded-full font-bold">
            ₦{(cartTotal * 1600).toLocaleString()}
          </span>
        </button>
      )}

      {/* Cart Modal */}
      {isCartOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end md:items-center justify-center">
          <div className="bg-white w-full md:max-w-2xl md:rounded-2xl rounded-t-2xl max-h-[90vh] flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-2xl font-bold text-gray-800">Your Cart</h2>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6">
              {cartItems.map(item => (
                <div key={item.id} className="flex gap-4 mb-4 pb-4 border-b">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-20 h-20 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-800 mb-1">{item.name}</h3>
                    <p className="text-red-600 font-semibold">
                      ₦{(item.price * 1600).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex flex-col items-end justify-between">
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-600 hover:bg-red-50 p-1 rounded"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <div className="flex items-center gap-2 bg-gray-100 rounded-lg">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-1 hover:bg-gray-200 rounded-l-lg transition"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-semibold min-w-[20px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-1 hover:bg-gray-200 rounded-r-lg transition"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="p-6 border-t">
              <div className="flex justify-between mb-4 text-lg">
                <span className="font-semibold">Total</span>
                <span className="font-bold text-red-600">
                  ₦{(cartTotal * 1600).toLocaleString()}
                </span>
              </div>
              <button className="w-full bg-red-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-red-700 transition">
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RestaurantMenu;