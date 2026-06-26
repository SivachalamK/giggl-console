import { create } from 'zustand';
import { District, ServiceCategory, SellerRecord, ShopViewRecord, ShopFavoriteRecord, SearchHistoryRecord } from '../types';

// Let's model a premium District info interface
export interface DistrictInfo {
  name: District;
  image: string;
  shopsCount: number;
  categoriesCount: number;
}

// Let's model a premium Category info interface
export interface CategoryInfo {
  name: ServiceCategory;
  icon: string;
  image: string;
  description: string;
}

interface DiscoveryState {
  // Discovery Metadata
  districts: DistrictInfo[];
  categories: CategoryInfo[];
  shops: SellerRecord[];
  favorites: ShopFavoriteRecord[];
  views: ShopViewRecord[];
  searchHistory: SearchHistoryRecord[];

  // Active User Selections
  selectedDistrict: District | null;
  selectedCategory: ServiceCategory | null;
  searchQuery: string;
  sortBy: 'HIGHEST_RATED' | 'MOST_POPULAR' | 'NEWEST' | 'LOWEST_PRICE' | 'HIGHEST_PRICE' | 'FEATURED';
  filters: {
    priceRange: [number, number]; // [Min, Max]
    rating: number | null; // e.g. 4+ stars
    sellerTier: 'TITANIUM' | 'GOLD' | 'SILVER' | null;
    verifiedOnly: boolean;
  };

  // Pagination / Load More Simulation
  visibleShopsCount: number;
  hasMore: boolean;
  isLoading: boolean;

  // Actions
  fetchDistricts: (onAddLog?: (type: string, msg: string) => void) => void;
  fetchCategories: (onAddLog?: (type: string, msg: string) => void) => void;
  fetchShops: (onAddLog?: (type: string, msg: string) => void) => void;
  
  selectDistrict: (district: District | null, onAddLog?: (type: string, msg: string) => void) => void;
  selectCategory: (category: ServiceCategory | null, onAddLog?: (type: string, msg: string) => void) => void;
  setSearchQuery: (query: string, onAddLog?: (type: string, msg: string) => void) => void;
  setSortBy: (sort: DiscoveryState['sortBy'], onAddLog?: (type: string, msg: string) => void) => void;
  updateFilters: (updates: Partial<DiscoveryState['filters']>, onAddLog?: (type: string, msg: string) => void) => void;
  resetFilters: (onAddLog?: (type: string, msg: string) => void) => void;
  
  // Interactions & Analytics
  favoriteShop: (shopId: string, customerId: string, onAddLog?: (type: string, msg: string) => void) => void;
  incrementShopView: (shopId: string, customerId: string, onAddLog?: (type: string, msg: string) => void) => void;
  addSearchHistory: (query: string, customerId: string, onAddLog?: (type: string, msg: string) => void) => void;
  clearSearchHistory: (customerId: string, onAddLog?: (type: string, msg: string) => void) => void;
  
  // Loader Simulation
  loadMoreShops: () => void;
  syncWithSellersList: (sellers: SellerRecord[]) => void;
}

// Initial premium fallback districts seed with beautiful images
const INITIAL_DISTRICTS: DistrictInfo[] = [
  {
    name: 'Chennai',
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=400&q=80',
    shopsCount: 42,
    categoriesCount: 6,
  },
  {
    name: 'Coimbatore',
    image: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=400&q=80',
    shopsCount: 28,
    categoriesCount: 6,
  },
  {
    name: 'Madurai',
    image: 'https://images.unsplash.com/photo-1590050752117-238cb0612b1b?auto=format&fit=crop&w=400&q=80',
    shopsCount: 31,
    categoriesCount: 6,
  },
  {
    name: 'Salem',
    image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=400&q=80',
    shopsCount: 19,
    categoriesCount: 6,
  },
  {
    name: 'Trichy',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=400&q=80',
    shopsCount: 22,
    categoriesCount: 6,
  },
  {
    name: 'Erode',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=400&q=80',
    shopsCount: 15,
    categoriesCount: 5,
  },
  {
    name: 'Tirunelveli',
    image: 'https://images.unsplash.com/photo-1527244414045-3142dd28522e?auto=format&fit=crop&w=400&q=80',
    shopsCount: 17,
    categoriesCount: 5,
  },
];

// M6 Category taxonomy definitions
const INITIAL_CATEGORIES: CategoryInfo[] = [
  {
    name: 'Photography',
    icon: 'Camera',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=400&q=80',
    description: 'Cinematic wedding films, traditional candids, and event coverage.',
  },
  {
    name: 'Decoration',
    icon: 'Flower2',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=400&q=80',
    description: 'Traditional marigold streams, premium drape structures, and modern LED stages.',
  },
  {
    name: 'Catering',
    icon: 'Utensils',
    image: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=400&q=80',
    description: 'Elaborate wedding leaf feasts, traditional Tamil meals, and multi-cuisine buffets.',
  },
  {
    name: 'Makeup',
    icon: 'Sparkles',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=400&q=80',
    description: 'Professional bridal glow, groom grooming, and family event touch-ups.',
  },
  {
    name: 'DJ',
    icon: 'Music',
    image: 'https://images.unsplash.com/photo-1516873240891-4bf014598ab4?auto=format&fit=crop&w=400&q=80',
    description: 'Tamil dappan koothu mixes, high-bass concert sound setups, and immersive LED dancefloors.',
  },
  {
    name: 'Travel',
    icon: 'Compass',
    image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=400&q=80',
    description: 'Luxury guest travel coaches, premium couple entry cars, and airport transfer units.',
  },
];

export const useDiscoveryStore = create<DiscoveryState>((set, get) => ({
  districts: INITIAL_DISTRICTS,
  categories: INITIAL_CATEGORIES,
  shops: [],
  favorites: JSON.parse(localStorage.getItem('giggl_shop_favorites') || '[]'),
  views: JSON.parse(localStorage.getItem('giggl_shop_views') || '[]'),
  searchHistory: JSON.parse(localStorage.getItem('giggl_search_history') || '[]'),

  selectedDistrict: null,
  selectedCategory: null,
  searchQuery: '',
  sortBy: 'FEATURED',
  filters: {
    priceRange: [0, 500000],
    rating: null,
    sellerTier: null,
    verifiedOnly: false,
  },

  visibleShopsCount: 4,
  hasMore: true,
  isLoading: false,

  fetchDistricts: (onAddLog) => {
    set({ isLoading: true });
    if (onAddLog) {
      onAddLog('DATABASE', 'SELECT name, COUNT(id) FROM districts GROUP BY name');
    }
    setTimeout(() => {
      set({ districts: INITIAL_DISTRICTS, isLoading: false });
    }, 400);
  },

  fetchCategories: (onAddLog) => {
    set({ isLoading: true });
    if (onAddLog) {
      onAddLog('DATABASE', 'SELECT name, description, icon_url FROM categories');
    }
    setTimeout(() => {
      set({ categories: INITIAL_CATEGORIES, isLoading: false });
    }, 300);
  },

  fetchShops: (onAddLog) => {
    set({ isLoading: true });
    if (onAddLog) {
      onAddLog('DATABASE', `SELECT * FROM seller_profiles WHERE status = 'APPROVED'`);
    }
    setTimeout(() => {
      set({ isLoading: false });
    }, 400);
  },

  selectDistrict: (district, onAddLog) => {
    set({ selectedDistrict: district, visibleShopsCount: 4, hasMore: true });
    if (onAddLog && district) {
      onAddLog('ROUTER', `District scope changed to: ${district}`);
      onAddLog('DATABASE', `SELECT * FROM seller_profiles WHERE status = 'APPROVED' AND district = '${district}'`);
    }
  },

  selectCategory: (category, onAddLog) => {
    set({ selectedCategory: category, visibleShopsCount: 4, hasMore: true });
    if (onAddLog && category) {
      onAddLog('ROUTER', `Category avenue focused: ${category}`);
      onAddLog('DATABASE', `SELECT * FROM seller_profiles WHERE status = 'APPROVED' AND category = '${category}'`);
    }
  },

  setSearchQuery: (query, onAddLog) => {
    set({ searchQuery: query, visibleShopsCount: 4, hasMore: true });
    if (onAddLog && query.trim()) {
      onAddLog('INFO', `Customer typing search token: "${query}"`);
    }
  },

  setSortBy: (sort, onAddLog) => {
    set({ sortBy: sort, visibleShopsCount: 4, hasMore: true });
    if (onAddLog) {
      onAddLog('DATABASE', `Query re-indexed. ORDER BY: ${sort}`);
    }
  },

  updateFilters: (updates, onAddLog) => {
    set((state) => ({
      filters: { ...state.filters, ...updates },
      visibleShopsCount: 4,
      hasMore: true,
    }));
    if (onAddLog) {
      onAddLog('DATABASE', `Filters synchronized: ${JSON.stringify(updates)}`);
    }
  },

  resetFilters: (onAddLog) => {
    set({
      filters: {
        priceRange: [0, 500000],
        rating: null,
        sellerTier: null,
        verifiedOnly: false,
      },
      searchQuery: '',
      sortBy: 'FEATURED',
      visibleShopsCount: 4,
      hasMore: true,
    });
    if (onAddLog) {
      onAddLog('DATABASE', 'Discovery search queries and filters restored to default baseline');
    }
  },

  favoriteShop: (shopId, customerId, onAddLog) => {
    const currentFavorites = [...get().favorites];
    const existingIndex = currentFavorites.findIndex((f) => f.shop_id === shopId && f.customer_id === customerId);

    if (existingIndex >= 0) {
      // Remove favorite
      currentFavorites.splice(existingIndex, 1);
      localStorage.setItem('giggl_shop_favorites', JSON.stringify(currentFavorites));
      set({ favorites: currentFavorites });
      if (onAddLog) {
        onAddLog('DATABASE', `DELETE FROM shop_favorites WHERE shop_id = '${shopId}' AND customer_id = '${customerId}'`);
        onAddLog('SUCCESS', `Shop removed from favorites ledger.`);
      }
    } else {
      // Add favorite
      const newFavorite: ShopFavoriteRecord = {
        id: 'fav_' + Math.random().toString(36).substring(2, 11),
        shop_id: shopId,
        customer_id: customerId,
        created_at: new Date().toISOString(),
      };
      currentFavorites.push(newFavorite);
      localStorage.setItem('giggl_shop_favorites', JSON.stringify(currentFavorites));
      set({ favorites: currentFavorites });
      if (onAddLog) {
        onAddLog('DATABASE', `INSERT INTO shop_favorites (id, shop_id, customer_id, created_at) VALUES ('${newFavorite.id}', '${shopId}', '${customerId}', NOW())`);
        onAddLog('SUCCESS', `Shop securely pinned to customer favorites!`);
      }
    }
  },

  incrementShopView: (shopId, customerId, onAddLog) => {
    const currentViews = [...get().views];
    const newView: ShopViewRecord = {
      id: 'view_' + Math.random().toString(36).substring(2, 11),
      shop_id: shopId,
      customer_id: customerId,
      viewed_at: new Date().toISOString(),
      ip_address: '106.210.12.94',
      device_info: 'Expo Go v53 / iPhone 16 Pro Max',
    };

    currentViews.push(newView);
    localStorage.setItem('giggl_shop_views', JSON.stringify(currentViews));
    set({ views: currentViews });

    if (onAddLog) {
      onAddLog('DATABASE', `INSERT INTO shop_views (id, shop_id, customer_id, viewed_at, ip_address, device_info) VALUES ('${newView.id}', '${shopId}', '${customerId}', NOW(), '${newView.ip_address}', '${newView.device_info}')`);
      onAddLog('INFO', `Analytics: Shop view index incremented successfully.`);
    }
  },

  addSearchHistory: (query, customerId, onAddLog) => {
    if (!query.trim()) return;
    const currentHistory = [...get().searchHistory];
    
    // De-duplicate query
    const filtered = currentHistory.filter((h) => !(h.query.toLowerCase() === query.toLowerCase() && h.customer_id === customerId));
    
    const newHistory: SearchHistoryRecord = {
      id: 'sch_' + Math.random().toString(36).substring(2, 11),
      customer_id: customerId,
      query: query.trim(),
      district: get().selectedDistrict || undefined,
      category: get().selectedCategory || undefined,
      searched_at: new Date().toISOString(),
    };

    filtered.unshift(newHistory);
    const sliced = filtered.slice(0, 10); // keep last 10
    localStorage.setItem('giggl_search_history', JSON.stringify(sliced));
    set({ searchHistory: sliced });

    if (onAddLog) {
      onAddLog('DATABASE', `INSERT INTO search_history (id, customer_id, query, district, category, searched_at) VALUES ('${newHistory.id}', '${customerId}', '${newHistory.query}', '${newHistory.district || 'ALL'}', '${newHistory.category || 'ALL'}', NOW())`);
    }
  },

  clearSearchHistory: (customerId, onAddLog) => {
    const filtered = get().searchHistory.filter((h) => h.customer_id !== customerId);
    localStorage.setItem('giggl_search_history', JSON.stringify(filtered));
    set({ searchHistory: filtered });
    if (onAddLog) {
      onAddLog('DATABASE', `DELETE FROM search_history WHERE customer_id = '${customerId}'`);
      onAddLog('SUCCESS', 'Cleared search history tokens from database.');
    }
  },

  loadMoreShops: () => {
    set({ isLoading: true });
    setTimeout(() => {
      set((state) => {
        const nextCount = state.visibleShopsCount + 4;
        return {
          visibleShopsCount: nextCount,
          isLoading: false,
          hasMore: true, // simplified simulation
        };
      });
    }, 600);
  },

  syncWithSellersList: (sellers) => {
    set({ shops: sellers });
  },
}));
