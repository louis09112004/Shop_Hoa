import React, { createContext, useContext, useState, useEffect, ReactNode, useMemo } from 'react';
import { Flower, CartItem, User, UserRole, Order, InventoryTransaction } from '../types';
import { INITIAL_FLOWERS } from '../constants';
import { filterNonExpiredFlowers, isFlowerExpired } from '../utils/flowerUtils';

interface StoreContextType {
  flowers: Flower[];
  availableFlowers: Flower[]; // Sản phẩm chưa hết hạn (dùng cho hiển thị)
  cart: CartItem[];
  user: User | null;
  isCartOpen: boolean;
  orders: Order[];
  inventoryTransactions: InventoryTransaction[];
  
  addFlower: (flower: Flower) => void;
  deleteFlower: (id: string) => void;
  updateFlower: (id: string, updatedFlower: Flower) => void;

  addToCart: (flower: Flower) => void;
  removeFromCart: (flowerId: string) => void;
  updateCartQuantity: (flowerId: string, delta: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  cartTotal: number;

  login: (username: string) => void;
  logout: () => void;

  placeOrder: (customerName: string, phone: string, address: string) => void;
  
  // Inventory management
  importStock: (flowerId: string, quantity: number, note?: string) => void;
  exportStock: (flowerId: string, quantity: number, note?: string) => void;
  updateStock: (flowerId: string, newStock: number) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Helper function để đảm bảo stock luôn >= 0
  const ensureNonNegativeStock = (stock: number | undefined | null): number => {
    return Math.max(0, stock || 0);
  };

  // Helper function để normalize một flower object (đảm bảo stock >= 0 và có hạn sử dụng)
  const normalizeFlower = (flower: Flower): Flower => {
    const today = new Date().toISOString().split('T')[0];
    return {
      ...flower,
      stock: ensureNonNegativeStock(flower.stock),
      // Đảm bảo harvestDate luôn có
      harvestDate: flower.harvestDate || today,
      // Đảm bảo freshnessDuration luôn có (mặc định 3-5 ngày nếu không có)
      freshnessDuration: flower.freshnessDuration || '3-5 ngày'
    };
  };

  // --- Product State ---
  const [flowers, setFlowers] = useState<Flower[]>(() => {
    const saved = localStorage.getItem('flowers');
    const loadedFlowers = saved ? JSON.parse(saved) : INITIAL_FLOWERS;
    // Đảm bảo stock luôn >= 0 khi load từ localStorage
    return loadedFlowers.map((f: Flower) => normalizeFlower(f));
  });

  // Filter sản phẩm chưa hết hạn (dùng cho hiển thị)
  const availableFlowers = useMemo(() => {
    return filterNonExpiredFlowers(flowers);
  }, [flowers]);

  useEffect(() => {
    // Đảm bảo stock luôn >= 0 trước khi lưu
    const validFlowers = flowers.map(f => normalizeFlower(f));
    localStorage.setItem('flowers', JSON.stringify(validFlowers));
  }, [flowers]);

  const addFlower = (flower: Flower) => {
    // Validation: Kiểm tra freshnessDuration
    if (!flower.freshnessDuration || flower.freshnessDuration.trim() === '') {
      alert('Vui lòng nhập độ tươi (hạn sử dụng) cho sản phẩm! (VD: 3-5 ngày)');
      return;
    }
    
    // Đảm bảo stock luôn >= 0 khi thêm sản phẩm mới
    // Tự động set harvestDate = ngày hôm nay nếu chưa có
    const today = new Date().toISOString().split('T')[0];
    const validFlower = normalizeFlower({
      ...flower,
      harvestDate: flower.harvestDate || today
    });
    setFlowers(prev => [...prev, validFlower]);
  };
  
  const deleteFlower = (id: string) => setFlowers(prev => prev.filter(f => f.id !== id));
  
  const updateFlower = (id: string, updatedFlower: Flower) => {
    // Validation: Kiểm tra freshnessDuration
    if (!updatedFlower.freshnessDuration || updatedFlower.freshnessDuration.trim() === '') {
      alert('Vui lòng nhập độ tươi (hạn sử dụng) cho sản phẩm! (VD: 3-5 ngày)');
      return;
    }
    
    // Đảm bảo stock luôn >= 0 khi cập nhật
    const validFlower = normalizeFlower(updatedFlower);
    setFlowers(prev => prev.map(f => f.id === id ? validFlower : f));
  };

  // --- Cart State ---
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // --- HÀM THÊM VÀO GIỎ (ĐÃ SỬA LẠI) ---
  const addToCart = (flower: Flower) => {
    // Đảm bảo flower có stock hợp lệ
    const validFlower = normalizeFlower(flower);
    
    // Kiểm tra tồn kho
    const currentStock = ensureNonNegativeStock(validFlower.stock);
    if (currentStock <= 0) {
      alert(`Sản phẩm "${flower.name}" đã hết hàng!`);
      return;
    }
    
    setCart(prev => {
      const existing = prev.find(item => item.id === flower.id);
      if (existing) {
        const newQuantity = existing.quantity + 1;
        // Kiểm tra số lượng trong giỏ không vượt quá tồn kho
        const flowerStock = ensureNonNegativeStock(flowers.find(f => f.id === flower.id)?.stock);
        if (newQuantity > flowerStock) {
          alert(`Chỉ còn ${flowerStock} sản phẩm trong kho!`);
          return prev;
        }
        return prev.map(item => item.id === flower.id ? { ...item, quantity: newQuantity } : item);
      }
      return [...prev, { ...validFlower, quantity: 1 }];
    });
    
    // Đã xóa dòng setIsCartOpen(true); 
    // Giỏ hàng sẽ KHÔNG tự động mở nữa.
    // Người dùng muốn xem phải tự bấm vào icon giỏ hàng trên Navbar.
  };

  const removeFromCart = (id: string) => setCart(prev => prev.filter(item => item.id !== id));

  const updateCartQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        if (newQty <= 0) return item;
        // Kiểm tra tồn kho - đảm bảo stock luôn >= 0
        const flowerStock = ensureNonNegativeStock(flowers.find(f => f.id === id)?.stock);
        if (newQty > flowerStock) {
          alert(`Chỉ còn ${flowerStock} sản phẩm trong kho!`);
          return item;
        }
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const clearCart = () => setCart([]);
  
  // Hàm này dùng cho nút icon giỏ hàng trên Navbar
  const toggleCart = () => setIsCartOpen(!isCartOpen);

  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  // --- Order State ---
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('orders');
    return saved ? JSON.parse(saved) : []; 
  });

  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  // --- Inventory Transactions State ---
  const [inventoryTransactions, setInventoryTransactions] = useState<InventoryTransaction[]>(() => {
    const saved = localStorage.getItem('inventoryTransactions');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('inventoryTransactions', JSON.stringify(inventoryTransactions));
  }, [inventoryTransactions]);

  // --- Inventory Management Functions ---
  const createTransaction = (
    flowerId: string,
    type: 'import' | 'export' | 'sale',
    quantity: number,
    note?: string
  ) => {
    const flower = flowers.find(f => f.id === flowerId);
    if (!flower) return null;

    // Đảm bảo previousStock luôn >= 0
    const previousStock = ensureNonNegativeStock(flower.stock);
    let newStock = previousStock;
    
    if (type === 'import') {
      newStock = previousStock + quantity;
      // Đảm bảo không vượt quá giới hạn hợp lý (có thể bỏ qua nếu không cần)
    } else if (type === 'export' || type === 'sale') {
      // Không cho phép xuất nhiều hơn số lượng hiện có
      if (previousStock < quantity) {
        return null; // Trả về null để báo lỗi
      }
      newStock = previousStock - quantity;
    }

    // Đảm bảo stock luôn >= 0 (double check)
    newStock = ensureNonNegativeStock(newStock);

    const transaction: InventoryTransaction = {
      id: `TXN${Date.now()}`,
      flowerId,
      flowerName: flower.name,
      type,
      quantity,
      previousStock,
      newStock,
      date: new Date().toISOString(),
      note
    };

    setInventoryTransactions(prev => [transaction, ...prev]);
    return { previousStock, newStock };
  };

  const importStock = (flowerId: string, quantity: number, note?: string) => {
    if (quantity <= 0) {
      alert('Số lượng nhập kho phải lớn hơn 0!');
      return;
    }
    
    const result = createTransaction(flowerId, 'import', quantity, note);
    if (result && result.newStock >= 0) {
      // Khi nhập kho mới, tự động set harvestDate = ngày hôm nay
      const today = new Date().toISOString().split('T')[0];
      
      setFlowers(prev => prev.map(f => {
        if (f.id === flowerId) {
          // Nếu hoa đã hết hạn hoặc chưa có harvestDate, set lại harvestDate
          const needsNewHarvestDate = !f.harvestDate || isFlowerExpired(f);
          // Đảm bảo stock luôn >= 0
          const validStock = ensureNonNegativeStock(result.newStock);
          return normalizeFlower({ 
            ...f, 
            stock: validStock,
            harvestDate: needsNewHarvestDate ? today : f.harvestDate
          });
        }
        return f;
      }));
    } else {
      alert('Không thể nhập kho! Vui lòng thử lại.');
    }
  };

  const exportStock = (flowerId: string, quantity: number, note?: string) => {
    const flower = flowers.find(f => f.id === flowerId);
    if (!flower) {
      alert('Không tìm thấy sản phẩm!');
      return;
    }
    
    // Đảm bảo currentStock luôn >= 0
    const currentStock = ensureNonNegativeStock(flower.stock);
    
    if (quantity <= 0) {
      alert('Số lượng xuất kho phải lớn hơn 0!');
      return;
    }
    
    if (currentStock < quantity) {
      alert(`Không đủ hàng! Chỉ còn ${currentStock} sản phẩm trong kho.`);
      return;
    }
    
    const result = createTransaction(flowerId, 'export', quantity, note);
    if (result && result.newStock >= 0) {
      // Đảm bảo stock luôn >= 0
      const validStock = ensureNonNegativeStock(result.newStock);
      setFlowers(prev => prev.map(f => 
        f.id === flowerId ? normalizeFlower({ ...f, stock: validStock }) : f
      ));
    } else {
      alert('Không thể xuất kho! Số lượng không hợp lệ.');
    }
  };

  const updateStock = (flowerId: string, newStock: number) => {
    // Đảm bảo stock luôn >= 0
    const validStock = ensureNonNegativeStock(newStock);
    
    if (newStock < 0) {
      alert('Số lượng tồn kho không thể âm! Đã tự động đặt về 0.');
    }
    
    const flower = flowers.find(f => f.id === flowerId);
    if (!flower) {
      alert('Không tìm thấy sản phẩm!');
      return;
    }
    
    // Đảm bảo currentStock luôn >= 0
    const currentStock = ensureNonNegativeStock(flower.stock);
    const quantity = validStock - currentStock;
    
    if (quantity > 0) {
      importStock(flowerId, quantity, 'Cập nhật tồn kho');
    } else if (quantity < 0) {
      exportStock(flowerId, Math.abs(quantity), 'Cập nhật tồn kho');
    } else if (validStock !== currentStock) {
      // Trường hợp đặc biệt: cập nhật trực tiếp nếu không có thay đổi số lượng
      setFlowers(prev => prev.map(f => 
        f.id === flowerId ? normalizeFlower({ ...f, stock: validStock }) : f
      ));
    }
  };

  const placeOrder = (customerName: string, phone: string, address: string) => {
    // Kiểm tra tồn kho trước khi đặt hàng
    for (const cartItem of cart) {
      const flower = flowers.find(f => f.id === cartItem.id);
      // Đảm bảo currentStock luôn >= 0
      const currentStock = ensureNonNegativeStock(flower?.stock);
      if (!flower || currentStock < cartItem.quantity) {
        alert(`Sản phẩm "${cartItem.name}" không đủ số lượng trong kho! (Còn: ${currentStock}, Cần: ${cartItem.quantity})`);
        return;
      }
    }

    const newOrder: Order = {
      id: `#ORD${Date.now().toString().slice(-4)}`, 
      customerName: `${customerName} (${phone})`, 
      date: new Date().toISOString().split('T')[0],
      total: cartTotal, 
      status: 'pending',
      itemsCount: cart.reduce((acc, item) => acc + item.quantity, 0)
    };

    // Trừ tồn kho khi đặt hàng - đảm bảo không âm
    cart.forEach(cartItem => {
      const result = createTransaction(cartItem.id, 'sale', cartItem.quantity, `Đơn hàng ${newOrder.id}`);
      if (result && result.newStock >= 0) {
        // Đảm bảo stock luôn >= 0
        const validStock = ensureNonNegativeStock(result.newStock);
        setFlowers(prev => prev.map(f => 
          f.id === cartItem.id ? normalizeFlower({ ...f, stock: validStock }) : f
        ));
      } else {
        console.error(`Lỗi khi trừ kho cho sản phẩm ${cartItem.name}`);
      }
    });

    setOrders(prev => [newOrder, ...prev]); 
    clearCart(); 
  };

  // --- Auth State ---
  const [user, setUser] = useState<User | null>(() => {
     const saved = localStorage.getItem('user');
     return saved ? JSON.parse(saved) : null;
  });

  const login = (username: string) => {
    const role = username === 'admin' ? UserRole.ADMIN : UserRole.GUEST;
    const newUser = { username, role };
    setUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <StoreContext.Provider value={{
      flowers, availableFlowers, cart, user, isCartOpen, orders, inventoryTransactions,
      addFlower, deleteFlower, updateFlower,
      addToCart, removeFromCart, updateCartQuantity, clearCart, toggleCart, cartTotal,
      login, logout,
      placeOrder,
      importStock, exportStock, updateStock
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
};