import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, ChevronDown } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  brand: string;
}

const ShopPage = ({ onProductClick }: { onProductClick: (product: Product) => void }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  const [priceRange, setPriceRange] = useState<string>('All');
  const [showFilters, setShowFilters] = useState(false);
  const [visibleProducts, setVisibleProducts] = useState(9);

  const products: Product[] = [
    {
      id: 1,
      name: 'Performance Brake Kit',
      price: 599.99,
      image: 'https://images.pexels.com/photos/190574/pexels-photo-190574.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Brakes',
      brand: 'Brembo',
    },
    {
      id: 2,
      name: 'Turbo Charger',
      price: 1299.99,
      image: 'https://images.pexels.com/photos/279949/pexels-photo-279949.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Engine',
      brand: 'Garrett',
    },
    {
      id: 3,
      name: 'Carbon Fiber Spoiler',
      price: 899.99,
      image: 'https://images.pexels.com/photos/244206/pexels-photo-244206.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Exterior',
      brand: 'Seibon',
    },
    {
      id: 4,
      name: 'LED Headlight Kit',
      price: 349.99,
      image: 'https://images.pexels.com/photos/373639/pexels-photo-373639.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Lighting',
      brand: 'Philips',
    },
    {
      id: 5,
      name: 'Coilover Suspension',
      price: 1499.99,
      image: 'https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Suspension',
      brand: 'KW',
    },
    {
      id: 6,
      name: 'Performance Exhaust',
      price: 799.99,
      image: 'https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Exhaust',
      brand: 'Borla',
    },
    {
      id: 7,
      name: 'Cold Air Intake',
      price: 449.99,
      image: 'https://images.pexels.com/photos/3806288/pexels-photo-3806288.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Engine',
      brand: 'K&N',
    },
    {
      id: 8,
      name: 'Racing Seats',
      price: 999.99,
      image: 'https://images.pexels.com/photos/210019/pexels-photo-210019.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Interior',
      brand: 'Recaro',
    },
    {
      id: 9,
      name: 'Ceramic Brake Pads',
      price: 249.99,
      image: 'https://images.pexels.com/photos/3972755/pexels-photo-3972755.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Brakes',
      brand: 'Hawk',
    },
    {
      id: 10,
      name: 'Performance Radiator',
      price: 549.99,
      image: 'https://images.pexels.com/photos/4480860/pexels-photo-4480860.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Cooling',
      brand: 'Mishimoto',
    },
    {
      id: 11,
      name: 'Short Shifter Kit',
      price: 299.99,
      image: 'https://images.pexels.com/photos/3972755/pexels-photo-3972755.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Transmission',
      brand: 'Skunk2',
    },
    {
      id: 12,
      name: 'Racing Clutch Kit',
      price: 899.99,
      image: 'https://images.pexels.com/photos/190574/pexels-photo-190574.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Transmission',
      brand: 'ACT',
    },
  ];

  const categories = ['All', ...Array.from(new Set(products.map((p) => p.category)))];
  const brands = ['All', ...Array.from(new Set(products.map((p) => p.brand)))];
  const priceRanges = ['All', 'Under $500', '$500-$1000', 'Over $1000'];

  const filteredProducts = products.filter((product) => {
    const categoryMatch = selectedCategory === 'All' || product.category === selectedCategory;
    const brandMatch = selectedBrand === 'All' || product.brand === selectedBrand;

    let priceMatch = true;
    if (priceRange === 'Under $500') priceMatch = product.price < 500;
    else if (priceRange === '$500-$1000') priceMatch = product.price >= 500 && product.price <= 1000;
    else if (priceRange === 'Over $1000') priceMatch = product.price > 1000;

    return categoryMatch && brandMatch && priceMatch;
  });

  const loadMore = () => {
    setVisibleProducts((prev) => Math.min(prev + 6, filteredProducts.length));
  };

  useEffect(() => {
    setVisibleProducts(9);
  }, [selectedCategory, selectedBrand, priceRange]);

  return (
    <div className="min-h-screen pt-24 pb-16 bg-gradient-to-b from-[#0d0d0d] to-[#1a1a1a]">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="text-5xl font-black mb-4">
            OUR <span className="text-[#e50914]">SHOP</span>
          </h1>
          <p className="text-gray-400 text-lg">Browse our complete collection of performance parts</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <motion.div
            initial={false}
            animate={{ width: showFilters ? 'auto' : 0 }}
            className="lg:w-64 flex-shrink-0"
          >
            <div className="sticky top-24">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden mb-4 w-full flex items-center justify-center space-x-2 py-3 bg-[#2e2e2e] rounded-lg hover:bg-[#3e3e3e] transition-colors"
              >
                <Filter className="w-5 h-5" />
                <span className="font-semibold">Filters</span>
              </button>

              <div className={`${showFilters ? 'block' : 'hidden'} lg:block space-y-6`}>
                <div className="bg-[#1a1a1a] p-6 rounded-2xl border border-[#2e2e2e]">
                  <h3 className="text-lg font-bold mb-4 text-[#e50914]">Category</h3>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <motion.button
                        key={category}
                        whileHover={{ x: 5 }}
                        onClick={() => setSelectedCategory(category)}
                        className={`block w-full text-left px-4 py-2 rounded-lg transition-colors ${
                          selectedCategory === category
                            ? 'bg-[#e50914] text-white'
                            : 'text-gray-400 hover:bg-[#2e2e2e]'
                        }`}
                      >
                        {category}
                      </motion.button>
                    ))}
                  </div>
                </div>

                <div className="bg-[#1a1a1a] p-6 rounded-2xl border border-[#2e2e2e]">
                  <h3 className="text-lg font-bold mb-4 text-[#e50914]">Brand</h3>
                  <div className="space-y-2">
                    {brands.map((brand) => (
                      <motion.button
                        key={brand}
                        whileHover={{ x: 5 }}
                        onClick={() => setSelectedBrand(brand)}
                        className={`block w-full text-left px-4 py-2 rounded-lg transition-colors ${
                          selectedBrand === brand
                            ? 'bg-[#e50914] text-white'
                            : 'text-gray-400 hover:bg-[#2e2e2e]'
                        }`}
                      >
                        {brand}
                      </motion.button>
                    ))}
                  </div>
                </div>

                <div className="bg-[#1a1a1a] p-6 rounded-2xl border border-[#2e2e2e]">
                  <h3 className="text-lg font-bold mb-4 text-[#e50914]">Price Range</h3>
                  <div className="space-y-2">
                    {priceRanges.map((range) => (
                      <motion.button
                        key={range}
                        whileHover={{ x: 5 }}
                        onClick={() => setPriceRange(range)}
                        className={`block w-full text-left px-4 py-2 rounded-lg transition-colors ${
                          priceRange === range
                            ? 'bg-[#e50914] text-white'
                            : 'text-gray-400 hover:bg-[#2e2e2e]'
                        }`}
                      >
                        {range}
                      </motion.button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="flex-1">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-gray-400">
                Showing {Math.min(visibleProducts, filteredProducts.length)} of {filteredProducts.length} products
              </p>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`${selectedCategory}-${selectedBrand}-${priceRange}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filteredProducts.slice(0, visibleProducts).map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ y: -10, scale: 1.02 }}
                    onClick={() => onProductClick(product)}
                    className="bg-[#1a1a1a] rounded-2xl overflow-hidden border border-[#2e2e2e] hover:border-[#e50914] transition-all cursor-pointer group"
                  >
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute top-4 right-4 bg-[#e50914] text-white px-3 py-1 rounded-full text-xs font-bold">
                        {product.category}
                      </div>
                    </div>
                    <div className="p-5">
                      <p className="text-xs text-gray-500 mb-1">{product.brand}</p>
                      <h3 className="text-lg font-bold mb-2">{product.name}</h3>
                      <p className="text-2xl font-bold text-[#e50914] mb-4">
                        ${product.price.toFixed(2)}
                      </p>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-full py-2.5 bg-gradient-to-r from-[#e50914] to-[#b00710] rounded-lg font-bold text-sm hover:glow-effect transition-shadow"
                        onClick={(e) => {
                          e.stopPropagation();
                        }}
                      >
                        ADD TO CART
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>

            {visibleProducts < filteredProducts.length && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-12 text-center"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={loadMore}
                  className="px-8 py-4 bg-[#2e2e2e] rounded-full font-bold hover:bg-[#3e3e3e] transition-colors flex items-center space-x-2 mx-auto"
                >
                  <span>LOAD MORE</span>
                  <ChevronDown className="w-5 h-5" />
                </motion.button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShopPage;
