import { createFileRoute } from "@tanstack/react-router";
import { Star, Clock, Flame, TrendingUp, MapPin, ChevronRight, Heart } from 'lucide-react';
import { useState } from 'react';

import Card from "@/ui/cards";

export const Route = createFileRoute("/")({
  component: App,
});

function App() {
  return <FoodNowHome />;
}

// Types
interface Category {
  id: number;
  name: string;
  emoji: string;
  count: number;
  image: string;
}

interface Restaurant {
  id: number;
  name: string;
  cuisine: string;
  rating: number;
  reviews: number;
  deliveryTime: string;
  distance: string;
  image: string;
  badge?: string;
  discount?: string | null;
}

interface Dish {
  id: number;
  name: string;
  restaurant: string;
  price: number;
  rating: number;
  image: string;
  orders: string;
  category: string; // Added category field
}

// Hero Component
const Hero = () => {
  return (
    <div className="relative bg-gradient-to-br from-red-400 via-red-500 to-orange-400 text-white pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-12">
          {/* Text Content */}
          <div className="flex-1 max-w-2xl">
            <h1 className="text-5xl font-bold mb-4">
              Delicious food delivered to your door
            </h1>
            <p className="text-xl text-red-100 mb-8">
              Order from your favorite restaurants and enjoy quality meals in minutes
            </p>
            <div className="flex gap-4">
              <button className="bg-white text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition shadow-lg">
                Order Now
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition">
                Browse Menu
              </button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="flex-1 hidden lg:block">
            <img 
              src="/hero_image.png" 
              alt="egusi soup and pounded yam"
              className="w-full h-auto  animate-bounce"
              style={{ animationDuration: '3s' }}
            />
          </div>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute w-24 h-24s top-10 rounded-full right-10 text-8xl opacity-10">
        <img 
        className="rounded-full"
        src="https://images.unsplash.com/photo-1609501676725-7186f017a4b7?w=300&h=200&fit=crop" alt="" /></div>
      <div className="absolute bottom-10 right-40 text-6xl opacity-10">🍛</div>
    </div>
  );
};


// Categories Section Component
const CategoryCard = ({ 
  category, 
  isActive, 
  onClick 
}: { 
  category: Category; 
  isActive: boolean; 
  onClick: () => void;
}) => {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col lg:flex-row gap-2 lg:gap-3 items-center p-3 lg:p-4 rounded-xl transition group min-w-[100px] lg:min-w-0 lg:w-full ${
        isActive 
          ? 'bg-red-500 text-white shadow-lg' 
          : 'hover:bg-red-50 hover:shadow-md'
      }`}
    >
      <span className={`group-hover:scale-110 transition ${isActive ? 'scale-110' : ''}`}>
        <img 
          src={category.image} 
          alt={category.name} 
          className="w-12 h-12 lg:w-10 lg:h-10 rounded-full object-cover" 
        />
      </span>
      <span className="flex flex-col items-center lg:items-start">
        <span className={`font-semibold text-xs lg:text-sm text-center lg:text-left ${isActive ? 'text-white' : 'text-gray-800'}`}>
          {category.name}
        </span>
        <span className={`text-xs hidden lg:block ${isActive ? 'text-red-100' : 'text-gray-500'}`}>
          {category.count} places
        </span>
      </span>
    </button>
  );
};

// Categories Section Component
const CategoriesSection = ({ 
  categories, 
  selectedCategory, 
  onSelectCategory 
}: { 
  categories: Category[]; 
  selectedCategory: string | null;
  onSelectCategory: (categoryName: string | null) => void;
}) => {
  return (
    <>
      {/* Mobile: Horizontal Scrollable */}
      <div className="lg:hidden w-full mb-6">
        <div className="shadow-sm bg-white rounded-lg p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-800">Categories</h2>
            {selectedCategory && (
              <button 
                onClick={() => onSelectCategory(null)}
                className="text-red-600 font-semibold text-sm hover:underline"
              >
                Clear
              </button>
            )}
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => (
              <CategoryCard 
                key={category.id} 
                category={category} 
                isActive={selectedCategory === category.name}
                onClick={() => onSelectCategory(
                  selectedCategory === category.name ? null : category.name
                )}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Desktop: Vertical Sidebar */}
      <div className="hidden lg:block w-80 shrink-0">
        <div className="bg-white rounded-2xl shadow-md p-6 sticky top-24">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800">Categories</h2>
            {selectedCategory && (
              <button 
                onClick={() => onSelectCategory(null)}
                className="text-red-600 font-semibold text-sm hover:underline"
              >
                Clear
              </button>
            )}
          </div>
          <div className="space-y-1">
            {categories.map((category) => (
              <CategoryCard 
                key={category.id} 
                category={category} 
                isActive={selectedCategory === category.name}
                onClick={() => onSelectCategory(
                  selectedCategory === category.name ? null : category.name
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
// Restaurant Card Component
const RestaurantCard = ({ 
  restaurant, 
  isLiked, 
  onToggleLike 
}: { 
  restaurant: Restaurant; 
  isLiked: boolean; 
  onToggleLike: () => void;
}) => {
  return (
    <Card>
      <div className="relative h-48 overflow-hidden">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
        />
        {restaurant.discount && (
          <div className="absolute top-3 left-3 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
            {restaurant.discount}
          </div>
        )}
        {restaurant.badge && (
          <div className="absolute top-3 right-3 bg-white text-gray-800 px-3 py-1 rounded-full text-sm font-semibold shadow">
            {restaurant.badge}
          </div>
        )}
        <button
          onClick={onToggleLike}
          className="absolute bottom-3 right-3 bg-white p-2 rounded-full shadow-lg hover:scale-110 transition"
        >
          <Heart
            size={20}
            className={isLiked ? 'fill-red-500 text-red-500' : 'text-gray-600'}
          />
        </button>
      </div>
      
      <div className="p-4">
        <h3 className="font-bold text-lg text-gray-800 mb-1">{restaurant.name}</h3>
        <p className="text-gray-600 text-sm mb-3">{restaurant.cuisine}</p>
        
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="font-semibold">{restaurant.rating}</span>
            <span className="text-gray-500">({restaurant.reviews})</span>
          </div>
          <div className="flex items-center gap-1 text-gray-600">
            <Clock className="w-4 h-4" />
            <span>{restaurant.deliveryTime} min</span>
          </div>
        </div>
        
        <div className="flex items-center gap-1 text-gray-500 text-sm mt-2">
          <MapPin className="w-4 h-4" />
          <span>{restaurant.distance}</span>
        </div>
      </div>
    </Card>
  );
};

// Featured Restaurants Section Component
const FeaturedRestaurantsSection = ({ 
  restaurants, 
  likedRestaurants, 
  onToggleLike 
}: { 
  restaurants: Restaurant[]; 
  likedRestaurants: Set<number>; 
  onToggleLike: (id: number) => void;
}) => {
  return (
    <div className="max-w-7xl mx-auto px-6 mb-12">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Featured Restaurants</h2>
          <p className="text-gray-600 mt-1">Top picks in your area</p>
        </div>
        <button className="text-red-600 font-semibold flex items-center gap-1 hover:gap-2 transition-all">
          See All <ChevronRight size={20} />
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {restaurants.map((restaurant) => (
          <RestaurantCard
            key={restaurant.id}
            restaurant={restaurant}
            isLiked={likedRestaurants.has(restaurant.id)}
            onToggleLike={() => onToggleLike(restaurant.id)}
          />
        ))}
      </div>
    </div>
  );
};

// Dish Card Component
const DishCard = ({ dish }: { dish: Dish }) => {
  return (
    <Card >
      <div className="relative h-40 overflow-hidden">
        <img
          src={dish.image}
          alt={dish.name}
          className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
        />
        <div className="absolute top-3 right-3 bg-white px-2 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
          <TrendingUp className="w-3 h-3 text-red-600" />
          {dish.orders}
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-bold text-gray-800 mb-1">{dish.name}</h3>
        <p className="text-gray-500 text-sm mb-3">{dish.restaurant}</p>
        
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-red-600">₦{(dish.price * 1600).toLocaleString()}</span>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="font-semibold text-sm">{dish.rating}</span>
          </div>
        </div>
      </div>
    </Card>
  );
};

// Popular Dishes Section with Sidebar
function PopularDishesSection({ 
  allDishes, 
  categories,
  selectedCategory,
  onSelectCategory
}: { 
  allDishes: Dish[]; 
  categories: Category[];
  selectedCategory: string | null;
  onSelectCategory: (categoryName: string | null) => void;
}) {
  const filteredDishes = selectedCategory
    ? allDishes.filter(dish => dish.category === selectedCategory)
    : allDishes;

  return (
    <div className="max-w-7xl mx-auto px-6 my-12">
      <div className="flex flex-col lg:flex-row gap-8">
        <CategoriesSection 
          categories={categories} 
          selectedCategory={selectedCategory}
          onSelectCategory={onSelectCategory}
        />
        
        <div className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-800">
                {selectedCategory ? `${selectedCategory} Dishes` : 'Popular Dishes'}
              </h2>
              <p className="text-gray-600 mt-1">
                {selectedCategory 
                  ? `${filteredDishes.length} dishes available` 
                  : 'Most ordered dishes this week'}
              </p>
            </div>
            <button className="text-red-600 font-semibold flex items-center gap-1 hover:gap-2 transition-all">
              See All <ChevronRight size={20} />
            </button>
          </div>

          {filteredDishes.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDishes.map((dish) => (
                <DishCard key={dish.id} dish={dish} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-xl">
              <p className="text-gray-500 text-lg">No dishes found in this category</p>
              <button 
                onClick={() => onSelectCategory(null)}
                className="mt-4 text-red-600 font-semibold hover:underline"
              >
                View all dishes
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Trending Dishes Section Component
const TrendingDishesSection = ({ dishes }: { dishes: Dish[] }) => {
  return (
    <div className="max-w-7xl mx-auto px-6 mb-12">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
            <Flame className="text-red-600" />
            Trending Now
          </h2>
          <p className="text-gray-600 mt-1">Hot items this week</p>
        </div>
        <button className="text-red-600 font-semibold flex items-center gap-1 hover:gap-2 transition-all">
          View More <ChevronRight size={20} />
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {dishes.map((dish) => (
          <DishCard key={dish.id} dish={dish} />
        ))}
      </div>
    </div>
  );
};

// App Download CTA Component
const AppDownloadCTA = () => {
  return (
    <div className="bg-gradient-to-r from-red-600 to-orange-500 text-white py-16 mb-12">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-4">Download the FoodNow App</h2>
        <p className="text-xl text-red-100 mb-8">Get exclusive deals and faster checkout</p>
        <div className="flex justify-center gap-4">
          <button className="bg-white text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition shadow-lg flex items-center gap-2">
            <span className="text-2xl">📱</span>
            App Store
          </button>
          <button className="bg-white text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition shadow-lg flex items-center gap-2">
            <span className="text-2xl">🤖</span>
            Google Play
          </button>
        </div>
      </div>
    </div>
  );
};

// Main Home Page Component
const FoodNowHome = () => {
  const [likedRestaurants, setLikedRestaurants] = useState<Set<number>>(new Set());
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

const categories: Category[] = [
  {
    id: 1,
    name: 'Jollof Rice',
    emoji: '🍚',
    count: 45,
    image: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=400&h=300&fit=crop'
  },
  {
    id: 2,
    name: 'Suya',
    emoji: '🍢',
    count: 32,
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop'
  },
  {
    id: 3,
    name: 'Pounded Yam',
    emoji: '🥘',
    count: 28,
    image: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=400&h=300&fit=crop'
  },
  {
    id: 4,
    name: 'Fried Rice',
    emoji: '🍛',
    count: 35,
    image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400&h=300&fit=crop'
  },
  {
    id: 5,
    name: 'Pepper Soup',
    emoji: '🍲',
    count: 22,
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop'
  },
  {
    id: 6,
    name: 'Small Chops',
    emoji: '🧆',
    count: 38,
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=300&fit=crop'
  },
  {
    id: 7,
    name: 'Amala & Ewedu',
    emoji: '🥣',
    count: 24,
    image: 'https://images.unsplash.com/photo-1625944230945-d1b7a8a2b4c9?w=400&h=300&fit=crop'
  },
  {
    id: 8,
    name: 'Shawarma',
    emoji: '🌯',
    count: 30,
    image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400&h=300&fit=crop'
  },
];

  const featuredRestaurants: Restaurant[] = [
    {
      id: 1,
      name: 'Mama Put Kitchen',
      cuisine: 'Nigerian Local',
      rating: 4.8,
      reviews: 342,
      deliveryTime: '25-35',
      distance: '2.3 km',
      image: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=400&h=300&fit=crop',
      badge: 'Popular',
      discount: '20% OFF'
    },
    {
      id: 2,
      name: 'Suya Spot',
      cuisine: 'Nigerian Grills',
      rating: 4.6,
      reviews: 289,
      deliveryTime: '20-30',
      distance: '1.8 km',
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop',
      badge: 'Fast Delivery',
      discount: null
    },
    {
      id: 3,
      name: 'Jollof Palace',
      cuisine: 'Nigerian Classics',
      rating: 4.9,
      reviews: 456,
      deliveryTime: '30-40',
      distance: '3.1 km',
      image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400&h=300&fit=crop',
      badge: 'Top Rated',
      discount: '15% OFF'
    },
    {
      id: 4,
      name: 'Owambe Delights',
      cuisine: 'Party Food',
      rating: 4.7,
      reviews: 198,
      deliveryTime: '25-35',
      distance: '2.7 km',
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop',
      badge: 'New',
      discount: '25% OFF'
    },
  ];

  const allDishes: Dish[] = [
    {
      id: 1,
      name: 'Jollof Rice & Chicken',
      restaurant: 'Jollof Palace',
      price: 3.5,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=300&h=200&fit=crop',
      orders: '500+ orders',
      category: 'Jollof Rice'
    },
    {
      id: 2,
      name: 'Beef Suya',
      restaurant: 'Suya Spot',
      price: 2.5,
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=300&h=200&fit=crop',
      orders: '650+ orders',
      category: 'Suya'
    },
    {
      id: 3,
      name: 'Pounded Yam & Egusi',
      restaurant: 'Mama Put Kitchen',
      price: 4.0,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=300&h=200&fit=crop',
      orders: '420+ orders',
      category: 'Pounded Yam'
    },
    {
      id: 4,
      name: 'Fried Rice Combo',
      restaurant: 'Owambe Delights',
      price: 3.8,
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=300&h=200&fit=crop',
      orders: '380+ orders',
      category: 'Fried Rice'
    },
    {
      id: 5,
      name: 'Goat Meat Pepper Soup',
      restaurant: 'Mama Put Kitchen',
      price: 2.0,
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=300&h=200&fit=crop',
      orders: '290+ orders',
      category: 'Pepper Soup'
    },
    {
      id: 6,
      name: 'Small Chops Platter',
      restaurant: 'Owambe Delights',
      price: 5.5,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300&h=200&fit=crop',
      orders: '510+ orders',
      category: 'Small Chops'
    },
    {
      id: 11,
      name: 'Party Jollof Rice',
      restaurant: 'Jollof Palace',
      price: 4.2,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=300&h=200&fit=crop',
      orders: '720+ orders',
      category: 'Jollof Rice'
    },
    {
      id: 12,
      name: 'Chicken Suya',
      restaurant: 'Suya Spot',
      price: 2.8,
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=300&h=200&fit=crop',
      orders: '580+ orders',
      category: 'Suya'
    },
    {
      id: 13,
      name: 'Pounded Yam & Efo Riro',
      restaurant: 'Mama Put Kitchen',
      price: 4.5,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=300&h=200&fit=crop',
      orders: '390+ orders',
      category: 'Pounded Yam'
    },
    {
      id: 14,
      name: 'Chicken Shawarma',
      restaurant: 'Suya Spot',
      price: 2.8,
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=300&h=200&fit=crop',
      orders: '930+ orders',
      category: 'Shawarma'
    },
    {
      id: 15,
      name: 'Beef Shawarma',
      restaurant: 'Suya Spot',
      price: 3.2,
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=300&h=200&fit=crop',
      orders: '810+ orders',
      category: 'Shawarma'
    },
  ];

  const trendingDishes: Dish[] = [
    {
      id: 7,
      name: 'Amala & Ewedu',
      restaurant: 'Mama Put Kitchen',
      price: 3.2,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1609501676725-7186f017a4b7?w=300&h=200&fit=crop',
      orders: '820+ orders',
      category: 'Amala & Ewedu'
    },
    {
      id: 8,
      name: 'Chicken Shawarma',
      restaurant: 'Suya Spot',
      price: 2.8,
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=300&h=200&fit=crop',
      orders: '930+ orders',
      category: 'Shawarma'
    },
    {
      id: 9,
      name: 'Asun (Spicy Goat)',
      restaurant: 'Suya Spot',
      price: 4.5,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=300&h=200&fit=crop',
      orders: '670+ orders',
      category: 'Suya'
    },
    {
      id: 10,
      name: 'Ofada Rice & Sauce',
      restaurant: 'Jollof Palace',
      price: 3.8,
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1516714819001-8ee7a13b71d7?w=300&h=200&fit=crop',
      orders: '440+ orders',
      category: 'Fried Rice'
    },
  ];

  const toggleLike = (id: number) => {
    setLikedRestaurants(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Hero />
      <PopularDishesSection 
        allDishes={allDishes} 
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />
      <FeaturedRestaurantsSection 
        restaurants={featuredRestaurants}
        likedRestaurants={likedRestaurants}
        onToggleLike={toggleLike}
      />
      <TrendingDishesSection dishes={trendingDishes} />
      <AppDownloadCTA />
    </div>
  );
};

export default FoodNowHome;