import React, { useState, useMemo } from 'react';
import { useStore } from '../contexts/StoreContext';
import { UserRole, Flower, Season, InventoryTransaction } from '../types';
import { CATEGORIES } from '../constants'; 
import { Trash2, Edit, Plus, Save, X, DollarSign, ShoppingBag, TrendingUp, Package, BarChart2, Warehouse, ArrowDown, ArrowUp, AlertTriangle, History, Clock } from 'lucide-react';
import { Navigate } from 'react-router-dom';
import { isFlowerExpired, isFlowerExpiringSoon, getDaysUntilExpiry } from '../utils/flowerUtils';

const SEASONS: Season[] = ['Xuân', 'Hạ', 'Thu', 'Đông', 'Quanh năm'];

const Admin: React.FC = () => {
  const { user, flowers, orders, inventoryTransactions, deleteFlower, addFlower, updateFlower, importStock, exportStock, updateStock } = useStore();
  
  const [activeTab, setActiveTab] = useState<'dashboard' | 'products' | 'inventory'>('dashboard');
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  
  // Inventory management states
  const [selectedFlowerId, setSelectedFlowerId] = useState<string>('');
  const [inventoryQuantity, setInventoryQuantity] = useState<number>(0);
  const [inventoryNote, setInventoryNote] = useState<string>('');
  const [inventoryType, setInventoryType] = useState<'import' | 'export'>('import');
  
  const initialFormState = { 
    name: '', price: 0, category: CATEGORIES[1], imageUrl: '', description: '',
    season: 'Quanh năm' as Season, freshnessDuration: '', stock: 0, harvestDate: ''
  };
  const [formData, setFormData] = useState(initialFormState);

  const stats = useMemo(() => {
    const revenue = orders
      .filter(order => order.status !== 'cancelled') 
      .reduce((acc, curr) => acc + curr.total, 0);
      
    const totalOrders = orders.length;
    // Đếm số đơn đang ở trạng thái 'pending' (Đã đặt)
    const pendingOrders = orders.filter(o => o.status === 'pending').length;
    
    // Inventory stats
    const totalStock = flowers.reduce((sum, f) => sum + (f.stock || 0), 0);
    const lowStockItems = flowers.filter(f => (f.stock || 0) <= 5 && (f.stock || 0) > 0).length;
    const outOfStockItems = flowers.filter(f => (f.stock || 0) === 0).length;
    
    // Expiry stats
    const expiredItems = flowers.filter(f => isFlowerExpired(f)).length;
    const expiringSoonItems = flowers.filter(f => isFlowerExpiringSoon(f) && !isFlowerExpired(f)).length;
    
    return { revenue, totalOrders, pendingOrders, totalStock, lowStockItems, outOfStockItems, expiredItems, expiringSoonItems };
  }, [orders, flowers]);

  if (!user || user.role !== UserRole.ADMIN) {
    return <Navigate to="/login" replace />;
  }

  // --- CÁC HÀM XỬ LÝ (Giữ nguyên) ---
  const handleEditClick = (flower: Flower) => {
    setIsEditing(flower.id);
    setFormData({
      name: flower.name, price: flower.price, category: flower.category,
      imageUrl: flower.imageUrl, description: flower.description,
      season: flower.season, freshnessDuration: flower.freshnessDuration,
      stock: flower.stock || 0, harvestDate: flower.harvestDate || ''
    });
    setIsAdding(false);
  };

  const handleSave = () => {
    if (!formData.name || !formData.price) { 
      alert("Vui lòng điền tên và giá!"); 
      return; 
    }
    
    // Validation: Bắt buộc nhập freshnessDuration
    if (!formData.freshnessDuration || formData.freshnessDuration.trim() === '') {
      alert('Vui lòng nhập độ tươi (hạn sử dụng) cho sản phẩm! (VD: 3-5 ngày)');
      return;
    }
    
    // Đảm bảo stock luôn >= 0
    const stock = Math.max(0, formData.stock || 0);
    if (formData.stock < 0) {
      alert('Số lượng tồn kho không thể âm! Đã tự động đặt về 0.');
    }
    
    // Nếu không có harvestDate, tự động set = ngày hôm nay
    const harvestDate = formData.harvestDate || new Date().toISOString().split('T')[0];
    const newFlowerData = { ...formData, freshnessDuration: formData.freshnessDuration, stock, harvestDate };

    if (isEditing) {
      updateFlower(isEditing, { ...newFlowerData, id: isEditing });
      setIsEditing(null);
    } else {
      addFlower({ ...newFlowerData, id: Date.now().toString() });
      setIsAdding(false);
    }
    setFormData(initialFormState);
  };

  // Inventory handlers
  const handleInventoryAction = () => {
    if (!selectedFlowerId) {
      alert('Vui lòng chọn sản phẩm!');
      return;
    }
    if (inventoryQuantity <= 0) {
      alert('Số lượng phải lớn hơn 0!');
      return;
    }

    // Kiểm tra stock trước khi xuất
    if (inventoryType === 'export') {
      const selectedFlower = flowers.find(f => f.id === selectedFlowerId);
      const currentStock = selectedFlower?.stock || 0;
      if (currentStock < inventoryQuantity) {
        alert(`Không đủ hàng để xuất! Chỉ còn ${currentStock} sản phẩm trong kho.`);
        return;
      }
    }

    if (inventoryType === 'import') {
      importStock(selectedFlowerId, inventoryQuantity, inventoryNote || undefined);
    } else {
      exportStock(selectedFlowerId, inventoryQuantity, inventoryNote || undefined);
    }

    // Reset form
    setSelectedFlowerId('');
    setInventoryQuantity(0);
    setInventoryNote('');
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Bạn có chắc muốn xóa sản phẩm này?")) deleteFlower(id);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* HEADER & TABS */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Trang Quản Trị</h1>
        <div className="flex space-x-4 border-b border-gray-200">
          <button onClick={() => setActiveTab('dashboard')} className={`pb-3 px-4 flex items-center font-medium transition-colors border-b-2 ${activeTab === 'dashboard' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
            <BarChart2 size={20} className="mr-2" /> Thống kê & Doanh thu
          </button>
          <button onClick={() => setActiveTab('products')} className={`pb-3 px-4 flex items-center font-medium transition-colors border-b-2 ${activeTab === 'products' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
            <Package size={20} className="mr-2" /> Quản lý Sản phẩm
          </button>
          <button onClick={() => setActiveTab('inventory')} className={`pb-3 px-4 flex items-center font-medium transition-colors border-b-2 ${activeTab === 'inventory' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
            <Warehouse size={20} className="mr-2" /> Quản lý Kho
          </button>
        </div>
      </div>

      {/* DASHBOARD TAB */}
      {activeTab === 'dashboard' && (
        <div className="animate-fade-in">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center">
              <div className="p-3 rounded-full bg-green-100 text-green-600 mr-4"><DollarSign size={24} /></div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Tổng Doanh Thu</p>
                <h3 className="text-xl font-bold text-gray-900">{stats.revenue.toLocaleString('vi-VN')} đ</h3>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center">
              <div className="p-3 rounded-full bg-blue-100 text-blue-600 mr-4"><ShoppingBag size={24} /></div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Tổng Đơn Hàng</p>
                <h3 className="text-xl font-bold text-gray-900">{stats.totalOrders}</h3>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center">
              <div className="p-3 rounded-full bg-blue-100 text-blue-600 mr-4"><TrendingUp size={24} /></div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Đơn Mới Đặt</p>
                <h3 className="text-xl font-bold text-gray-900">{stats.pendingOrders}</h3>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center">
              <div className="p-3 rounded-full bg-purple-100 text-purple-600 mr-4"><Warehouse size={24} /></div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Tổng Tồn Kho</p>
                <h3 className="text-xl font-bold text-gray-900">{stats.totalStock}</h3>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center">
              <div className="p-3 rounded-full bg-yellow-100 text-yellow-600 mr-4"><AlertTriangle size={24} /></div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Sắp Hết</p>
                <h3 className="text-xl font-bold text-gray-900">{stats.lowStockItems}</h3>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center">
              <div className="p-3 rounded-full bg-red-100 text-red-600 mr-4"><AlertTriangle size={24} /></div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Hết Hàng</p>
                <h3 className="text-xl font-bold text-gray-900">{stats.outOfStockItems}</h3>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center">
              <div className="p-3 rounded-full bg-orange-100 text-orange-600 mr-4"><Clock size={24} /></div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Sắp Hết Hạn</p>
                <h3 className="text-xl font-bold text-gray-900">{stats.expiringSoonItems}</h3>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center">
              <div className="p-3 rounded-full bg-gray-100 text-gray-600 mr-4"><AlertTriangle size={24} /></div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Đã Hết Hạn</p>
                <h3 className="text-xl font-bold text-gray-900">{stats.expiredItems}</h3>
              </div>
            </div>
          </div>

          {/* BẢNG ĐƠN HÀNG */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="font-bold text-gray-800">Đơn hàng gần đây</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-gray-600 text-sm uppercase">
                  <tr>
                    <th className="px-6 py-3">Mã Đơn</th>
                    <th className="px-6 py-3">Khách Hàng (SĐT)</th>
                    <th className="px-6 py-3">Ngày</th>
                    <th className="px-6 py-3">Tổng tiền</th>
                    <th className="px-6 py-3">Trạng thái</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50">
                      {/* Sửa hiển thị ID: Bỏ dấu # ở trước vì trong ID đã có # rồi */}
                      <td className="px-6 py-4 font-medium text-primary">{order.id}</td>
                      <td className="px-6 py-4 text-gray-700 font-medium">{order.customerName}</td>
                      <td className="px-6 py-4 text-gray-500">{order.date}</td>
                      <td className="px-6 py-4 font-bold">{order.total.toLocaleString('vi-VN')} đ</td>
                      <td className="px-6 py-4">
                        {/* --- PHẦN SỬA TRẠNG THÁI Ở ĐÂY --- */}
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          order.status === 'completed' ? 'bg-green-100 text-green-700' :
                          order.status === 'pending' ? 'bg-blue-100 text-blue-700' : // Đổi sang màu xanh dương
                          'bg-red-100 text-red-700'
                        }`}>
                          {order.status === 'completed' ? 'Hoàn thành' : 
                           order.status === 'pending' ? 'Đã đặt' : // Đổi chữ 'Chờ xử lý' -> 'Đã đặt'
                           'Đã hủy'}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {orders.length === 0 && (
                    <tr>
                      <td colSpan={5} className="text-center py-4 text-gray-500">Chưa có đơn hàng nào.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* PRODUCTS TAB (Giữ nguyên) */}
      {activeTab === 'products' && (
        <div className="animate-fade-in">
           <div className="flex justify-end mb-4">
            <button 
              onClick={() => { setIsAdding(true); setIsEditing(null); setFormData(initialFormState); }}
              className="flex items-center bg-primary text-white px-4 py-2 rounded-lg hover:bg-pink-600 transition-colors shadow-md"
            >
              <Plus size={20} className="mr-2" /> Thêm hoa mới
            </button>
          </div>

          {(isAdding || isEditing) && (
            <div className="mb-8 bg-white p-6 rounded-xl shadow-lg border border-gray-200">
              <h2 className="text-xl font-bold mb-4 text-primary">{isEditing ? 'Cập nhật' : 'Thêm mới'}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <input className="border p-2 rounded" placeholder="Tên hoa" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                <input className="border p-2 rounded" type="number" placeholder="Giá" value={formData.price} onChange={e => setFormData({...formData, price: Number(e.target.value)})} />
                <select className="border p-2 rounded" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
                  {CATEGORIES.filter(c => c !== 'Tất cả').map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <select className="border p-2 rounded" value={formData.season} onChange={e => setFormData({...formData, season: e.target.value as Season})}>
                  {SEASONS.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                <input 
                  className="border p-2 rounded" 
                  placeholder="Độ tươi (VD: 3-5 ngày) *" 
                  value={formData.freshnessDuration} 
                  onChange={e => setFormData({...formData, freshnessDuration: e.target.value})}
                  required
                />
                <input 
                  className="border p-2 rounded" 
                  type="number" 
                  min="0"
                  step="1"
                  placeholder="Tồn kho *" 
                  value={formData.stock} 
                  onChange={e => {
                    const value = Number(e.target.value);
                    // Chỉ cho phép nhập số >= 0, không cho phép số âm
                    if (value < 0) {
                      alert('Số lượng tồn kho không thể âm!');
                      setFormData({...formData, stock: 0});
                    } else {
                      setFormData({...formData, stock: value});
                    }
                  }} 
                  required
                />
                <input 
                  className="border p-2 rounded" 
                  type="date" 
                  placeholder="Ngày nhập kho" 
                  value={formData.harvestDate} 
                  onChange={e => setFormData({...formData, harvestDate: e.target.value})}
                  title="Ngày thu hoạch/nhập kho (để tính hạn sử dụng)"
                />
                <input className="border p-2 rounded" placeholder="Link ảnh" value={formData.imageUrl} onChange={e => setFormData({...formData, imageUrl: e.target.value})} />
                <textarea className="border p-2 rounded md:col-span-2" rows={2} placeholder="Mô tả" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
              </div>
              <div className="flex space-x-3 justify-end">
                <button onClick={() => { setIsAdding(false); setIsEditing(null); }} className="flex items-center bg-gray-100 px-4 py-2 rounded text-gray-700 hover:bg-gray-200"><X size={18} className="mr-1"/> Hủy</button>
                <button onClick={handleSave} className="flex items-center bg-primary text-white px-6 py-2 rounded hover:bg-pink-700"><Save size={18} className="mr-1"/> Lưu</button>
              </div>
            </div>
          )}

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">Hình ảnh</th>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">Tên hoa</th>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">Giá</th>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">Mùa</th>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">Tồn kho</th>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">Hạn sử dụng</th>
                  <th className="px-6 py-3 text-right text-xs font-bold text-gray-500 uppercase">Hành động</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {flowers.map((flower) => {
                  const expired = isFlowerExpired(flower);
                  const expiringSoon = isFlowerExpiringSoon(flower);
                  const daysRemaining = getDaysUntilExpiry(flower);
                  
                  return (
                    <tr key={flower.id} className={`hover:bg-gray-50 ${expired ? 'opacity-60 bg-gray-50' : ''}`}>
                      <td className="px-6 py-4"><img className="h-10 w-10 rounded-lg object-cover" src={flower.imageUrl} alt="" /></td>
                      <td className="px-6 py-4 text-sm font-medium">
                        {flower.name}
                        {expired && <span className="ml-2 text-xs text-red-600 font-bold">(Đã hết hạn)</span>}
                      </td>
                      <td className="px-6 py-4 text-sm text-primary font-bold">{flower.price.toLocaleString('vi-VN')} đ</td>
                      <td className="px-6 py-4 text-sm text-gray-500">{flower.season}</td>
                      <td className="px-6 py-4 text-sm">
                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                          (flower.stock || 0) === 0 ? 'bg-red-100 text-red-700' :
                          (flower.stock || 0) <= 5 ? 'bg-yellow-100 text-yellow-700' :
                          'bg-green-100 text-green-700'
                        }`}>
                          {flower.stock || 0}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        {flower.harvestDate ? (
                          <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                            expired ? 'bg-red-100 text-red-700' :
                            expiringSoon ? 'bg-orange-100 text-orange-700' :
                            'bg-green-100 text-green-700'
                          }`}>
                            {expired ? 'Đã hết hạn' :
                             daysRemaining !== null ? `Còn ${daysRemaining} ngày` :
                             'Còn hàng'}
                          </span>
                        ) : (
                          <span className="px-2 py-1 rounded-full text-xs font-bold bg-gray-100 text-gray-700">
                            Chưa có ngày
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right text-sm font-medium">
                        <button onClick={() => handleEditClick(flower)} className="text-indigo-600 hover:text-indigo-900 mr-3"><Edit size={18} /></button>
                        <button onClick={() => handleDelete(flower.id)} className="text-red-600 hover:text-red-900"><Trash2 size={18} /></button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* INVENTORY TAB */}
      {activeTab === 'inventory' && (
        <div className="animate-fade-in">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Nhập/Xuất kho form */}
            <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h2 className="text-xl font-bold mb-4 text-primary flex items-center">
                <Warehouse size={24} className="mr-2" />
                Nhập/Xuất Kho
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Sản phẩm</label>
                  <select
                    value={selectedFlowerId}
                    onChange={(e) => setSelectedFlowerId(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:border-primary"
                  >
                    <option value="">-- Chọn sản phẩm --</option>
                    {flowers.map(f => (
                      <option key={f.id} value={f.id}>
                        {f.name} (Tồn: {f.stock || 0})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Loại giao dịch</label>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setInventoryType('import')}
                      className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                        inventoryType === 'import'
                          ? 'bg-green-500 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      <ArrowDown size={18} className="inline mr-1" />
                      Nhập kho
                    </button>
                    <button
                      onClick={() => setInventoryType('export')}
                      className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                        inventoryType === 'export'
                          ? 'bg-red-500 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      <ArrowUp size={18} className="inline mr-1" />
                      Xuất kho
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Số lượng *</label>
                  <input
                    type="number"
                    min="1"
                    step="1"
                    value={inventoryQuantity || ''}
                    onChange={(e) => {
                      const value = Number(e.target.value);
                      // Chỉ cho phép nhập số > 0, không cho phép số âm hoặc 0
                      if (value < 1) {
                        setInventoryQuantity(0);
                      } else {
                        setInventoryQuantity(value);
                      }
                    }}
                    className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:border-primary"
                    placeholder="Nhập số lượng"
                    required
                  />
                  {inventoryType === 'export' && selectedFlowerId && (
                    <p className="text-xs text-gray-500 mt-1">
                      Tồn kho hiện tại: {Math.max(0, flowers.find(f => f.id === selectedFlowerId)?.stock || 0)}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Ghi chú (tùy chọn)</label>
                  <textarea
                    value={inventoryNote}
                    onChange={(e) => setInventoryNote(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:border-primary"
                    rows={2}
                    placeholder="Ghi chú..."
                  />
                </div>

                <button
                  onClick={handleInventoryAction}
                  className={`w-full py-3 rounded-lg font-bold text-white transition-colors ${
                    inventoryType === 'import'
                      ? 'bg-green-500 hover:bg-green-600'
                      : 'bg-red-500 hover:bg-red-600'
                  }`}
                >
                  {inventoryType === 'import' ? 'Nhập kho' : 'Xuất kho'}
                </button>
              </div>
            </div>

            {/* Danh sách tồn kho */}
            <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                <h3 className="font-bold text-gray-800">Tồn kho hiện tại</h3>
                <div className="flex gap-2 text-xs">
                  <span className="px-2 py-1 bg-green-100 text-green-700 rounded">Đủ hàng</span>
                  <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded">Sắp hết</span>
                  <span className="px-2 py-1 bg-red-100 text-red-700 rounded">Hết hàng</span>
                </div>
              </div>
              <div className="overflow-x-auto max-h-[600px] overflow-y-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 sticky top-0">
                    <tr>
                      <th className="px-4 py-3 text-xs font-bold text-gray-500 uppercase">Sản phẩm</th>
                      <th className="px-4 py-3 text-xs font-bold text-gray-500 uppercase">Tồn kho</th>
                      <th className="px-4 py-3 text-xs font-bold text-gray-500 uppercase">Giá</th>
                      <th className="px-4 py-3 text-xs font-bold text-gray-500 uppercase">Trạng thái</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {flowers.map((flower) => {
                      const stock = flower.stock || 0;
                      const status = stock === 0 ? 'out' : stock <= 5 ? 'low' : 'ok';
                      const expired = isFlowerExpired(flower);
                      const expiringSoon = isFlowerExpiringSoon(flower);
                      const daysRemaining = getDaysUntilExpiry(flower);
                      
                      return (
                        <tr key={flower.id} className={`hover:bg-gray-50 ${expired ? 'opacity-60 bg-gray-50' : ''}`}>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              <img src={flower.imageUrl} alt={flower.name} className="w-10 h-10 rounded-lg object-cover" />
                              <div>
                                <span className="font-medium text-sm">{flower.name}</span>
                                {expired && <span className="ml-2 text-xs text-red-600 font-bold">(Đã hết hạn)</span>}
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <span className="font-bold text-lg">{stock}</span>
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-600">
                            {flower.price.toLocaleString('vi-VN')} đ
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex flex-col gap-1">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                status === 'out' ? 'bg-red-100 text-red-700' :
                                status === 'low' ? 'bg-yellow-100 text-yellow-700' :
                                'bg-green-100 text-green-700'
                              }`}>
                                {status === 'out' ? 'Hết hàng' :
                                 status === 'low' ? 'Sắp hết' :
                                 'Đủ hàng'}
                              </span>
                              {flower.harvestDate && (
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                  expired ? 'bg-red-100 text-red-700' :
                                  expiringSoon ? 'bg-orange-100 text-orange-700' :
                                  'bg-green-100 text-green-700'
                                }`}>
                                  {expired ? 'Hết hạn' :
                                   daysRemaining !== null ? `Còn ${daysRemaining} ngày` :
                                   'Còn hạn'}
                                </span>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Lịch sử giao dịch */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mt-6">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center">
              <History size={20} className="mr-2 text-primary" />
              <h3 className="font-bold text-gray-800">Lịch sử nhập/xuất kho</h3>
            </div>
            <div className="overflow-x-auto max-h-[400px] overflow-y-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50 sticky top-0">
                  <tr>
                    <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">Ngày giờ</th>
                    <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">Sản phẩm</th>
                    <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">Loại</th>
                    <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">Số lượng</th>
                    <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">Tồn kho trước</th>
                    <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">Tồn kho sau</th>
                    <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">Ghi chú</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {inventoryTransactions.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="px-6 py-4 text-center text-gray-500">
                        Chưa có giao dịch nào
                      </td>
                    </tr>
                  ) : (
                    inventoryTransactions.map((transaction) => (
                      <tr key={transaction.id} className="hover:bg-gray-50">
                        <td className="px-6 py-3 text-sm text-gray-600">
                          {new Date(transaction.date).toLocaleString('vi-VN')}
                        </td>
                        <td className="px-6 py-3 text-sm font-medium">{transaction.flowerName}</td>
                        <td className="px-6 py-3">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            transaction.type === 'import' ? 'bg-green-100 text-green-700' :
                            transaction.type === 'sale' ? 'bg-blue-100 text-blue-700' :
                            'bg-red-100 text-red-700'
                          }`}>
                            {transaction.type === 'import' ? 'Nhập kho' :
                             transaction.type === 'sale' ? 'Bán hàng' :
                             'Xuất kho'}
                          </span>
                        </td>
                        <td className="px-6 py-3 text-sm font-bold">
                          {transaction.type === 'import' ? '+' : '-'}{transaction.quantity}
                        </td>
                        <td className="px-6 py-3 text-sm text-gray-600">{transaction.previousStock}</td>
                        <td className="px-6 py-3 text-sm font-bold text-primary">{transaction.newStock}</td>
                        <td className="px-6 py-3 text-sm text-gray-500">{transaction.note || '-'}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;