import { useState, useMemo } from 'react';
import {
  ShoppingCart,
  Receipt,
  MagnifyingGlass,
  Plus,
  Minus,
  Trash,
  CheckCircle,
  CurrencyCircleDollar,
  QrCode,
  CreditCard,
  Printer,
  DownloadSimple,
  X,
  Eye,
  CalendarBlank,
  User,
  ShoppingBag,
  ArrowCounterClockwise,
  Package,
  TrendUp,
  Coins,
  Storefront,
  Funnel,
  Check,
  Tag,
  Coffee,
  Drop,
  CookingPot
} from '@phosphor-icons/react';

// Katalog barang kios awal
const INITIAL_PRODUCTS = [
  { id: 'BRG-001', name: 'Beras Ramos 5kg', category: 'Sembako', price: 70000, buyPrice: 65000, stock: 24, unit: 'Sak' },
  { id: 'BRG-002', name: 'Minyak Goreng Bimoli 2L', category: 'Sembako', price: 38000, buyPrice: 35000, stock: 15, unit: 'Pcs' },
  { id: 'BRG-003', name: 'Gula Pasir 1kg', category: 'Sembako', price: 17000, buyPrice: 15000, stock: 40, unit: 'Bks' },
  { id: 'BRG-004', name: 'Telur Ayam 1kg', category: 'Sembako', price: 30000, buyPrice: 28000, stock: 12, unit: 'Kg' },
  { id: 'BRG-005', name: 'Indomie Goreng (Dus)', category: 'Makanan', price: 120000, buyPrice: 110000, stock: 8, unit: 'Dus' },
  { id: 'BRG-006', name: 'Tepung Terigu Segitiga Biru', category: 'Sembako', price: 14000, buyPrice: 12000, stock: 35, unit: 'Bks' },
  { id: 'BRG-007', name: 'Kopi Kapal Api Spesial 165g', category: 'Minuman', price: 16500, buyPrice: 14000, stock: 22, unit: 'Bks' },
  { id: 'BRG-008', name: 'Teh Celup Sosro 30s', category: 'Minuman', price: 8500, buyPrice: 7000, stock: 30, unit: 'Kotak' },
  { id: 'BRG-009', name: 'Air Mineral Aqua 600ml', category: 'Minuman', price: 4000, buyPrice: 3000, stock: 48, unit: 'Botol' },
  { id: 'BRG-010', name: 'Susu Kental Manis Frisian Flag', category: 'Makanan', price: 12500, buyPrice: 10500, stock: 18, unit: 'Kaleng' }
];

// Riwayat transaksi awal untuk demo yang realistis
const INITIAL_TRANSACTIONS = [
  {
    id: 'INV-2026-001',
    date: '16 Nov 2026',
    time: '09:15 WIB',
    customer: 'Pelanggan Umum',
    cashier: 'Admin Zahid',
    items: [
      { id: 'BRG-001', name: 'Beras Ramos 5kg', price: 70000, qty: 1, unit: 'Sak', subtotal: 70000 },
      { id: 'BRG-002', name: 'Minyak Goreng Bimoli 2L', price: 38000, qty: 2, unit: 'Pcs', subtotal: 76000 }
    ],
    subtotal: 146000,
    discount: 0,
    total: 146000,
    paymentMethod: 'QRIS',
    amountPaid: 146000,
    change: 0,
    status: 'Selesai'
  },
  {
    id: 'INV-2026-002',
    date: '16 Nov 2026',
    time: '10:42 WIB',
    customer: 'Ibu Ratna',
    cashier: 'Admin Zahid',
    items: [
      { id: 'BRG-003', name: 'Gula Pasir 1kg', price: 17000, qty: 3, unit: 'Bks', subtotal: 51000 },
      { id: 'BRG-004', name: 'Telur Ayam 1kg', price: 30000, qty: 2, unit: 'Kg', subtotal: 60000 },
      { id: 'BRG-008', name: 'Teh Celup Sosro 30s', price: 8500, qty: 1, unit: 'Kotak', subtotal: 8500 }
    ],
    subtotal: 119500,
    discount: 4500,
    total: 115000,
    paymentMethod: 'Tunai',
    amountPaid: 120000,
    change: 5000,
    status: 'Selesai'
  },
  {
    id: 'INV-2026-003',
    date: '16 Nov 2026',
    time: '11:20 WIB',
    customer: 'Pak Hendra (Warung Kopi)',
    cashier: 'Admin Zahid',
    items: [
      { id: 'BRG-005', name: 'Indomie Goreng (Dus)', price: 120000, qty: 2, unit: 'Dus', subtotal: 240000 },
      { id: 'BRG-007', name: 'Kopi Kapal Api Spesial 165g', price: 16500, qty: 4, unit: 'Bks', subtotal: 66000 }
    ],
    subtotal: 306000,
    discount: 6000,
    total: 300000,
    paymentMethod: 'Transfer',
    amountPaid: 300000,
    change: 0,
    status: 'Selesai'
  },
  {
    id: 'INV-2026-004',
    date: '15 Nov 2026',
    time: '14:05 WIB',
    customer: 'Pelanggan Umum',
    cashier: 'Admin Zahid',
    items: [
      { id: 'BRG-009', name: 'Air Mineral Aqua 600ml', price: 4000, qty: 6, unit: 'Botol', subtotal: 24000 }
    ],
    subtotal: 24000,
    discount: 0,
    total: 24000,
    paymentMethod: 'Tunai',
    amountPaid: 50000,
    change: 26000,
    status: 'Selesai'
  },
  {
    id: 'INV-2026-005',
    date: '15 Nov 2026',
    time: '16:30 WIB',
    customer: 'Ibu Siti',
    cashier: 'Admin Zahid',
    items: [
      { id: 'BRG-006', name: 'Tepung Terigu Segitiga Biru', price: 14000, qty: 5, unit: 'Bks', subtotal: 70000 },
      { id: 'BRG-010', name: 'Susu Kental Manis Frisian Flag', price: 12500, qty: 2, unit: 'Kaleng', subtotal: 25000 }
    ],
    subtotal: 95000,
    discount: 0,
    total: 95000,
    paymentMethod: 'Tunai',
    amountPaid: 100000,
    change: 5000,
    status: 'Selesai'
  }
];

const CATEGORIES = ['Semua', 'Sembako', 'Makanan', 'Minuman'];

const formatRupiah = (num) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(num || 0);
};

const Sales = () => {
  // Mode Navigasi: 'pos' (Kasir) atau 'history' (Riwayat Transaksi)
  const [activeTab, setActiveTab] = useState('pos');

  // State Produk & Transaksi
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);

  // State Kasir (POS)
  const [cart, setCart] = useState([]);
  const [productSearch, setProductSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [customerName, setCustomerName] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Tunai'); // 'Tunai', 'QRIS', 'Transfer'
  const [amountPaid, setAmountPaid] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);

  // State Riwayat
  const [historySearch, setHistorySearch] = useState('');
  const [historyMethodFilter, setHistoryMethodFilter] = useState('all');

  // Modal State
  const [selectedReceipt, setSelectedReceipt] = useState(null);
  const [transactionToDelete, setTransactionToDelete] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  // Kalkulasi Keranjang Kasir
  const cartSubtotal = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  }, [cart]);

  const cartTotal = useMemo(() => {
    const total = cartSubtotal - (Number(discountAmount) || 0);
    return total > 0 ? total : 0;
  }, [cartSubtotal, discountAmount]);

  const numericPaid = Number(amountPaid) || 0;
  const changeAmount = paymentMethod === 'Tunai' ? numericPaid - cartTotal : 0;
  const isPaymentValid =
    cart.length > 0 &&
    (paymentMethod !== 'Tunai' || numericPaid >= cartTotal);

  // Filter Produk di Kasir
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchSearch =
        p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
        p.id.toLowerCase().includes(productSearch.toLowerCase());
      const matchCat =
        selectedCategory === 'Semua' || p.category === selectedCategory;
      return matchSearch && matchCat;
    });
  }, [products, productSearch, selectedCategory]);

  // Statistik Ringkasan Penjualan
  const stats = useMemo(() => {
    const totalOmset = transactions.reduce((acc, t) => acc + t.total, 0);
    const totalOrders = transactions.length;
    const avgOrderValue = totalOrders > 0 ? Math.round(totalOmset / totalOrders) : 0;
    const qrisCount = transactions.filter((t) => t.paymentMethod === 'QRIS').length;
    const cashCount = transactions.filter((t) => t.paymentMethod === 'Tunai').length;

    return { totalOmset, totalOrders, avgOrderValue, qrisCount, cashCount };
  }, [transactions]);

  // Filter Riwayat Penjualan
  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => {
      const matchSearch =
        t.id.toLowerCase().includes(historySearch.toLowerCase()) ||
        t.customer.toLowerCase().includes(historySearch.toLowerCase()) ||
        t.items.some((it) => it.name.toLowerCase().includes(historySearch.toLowerCase()));

      const matchMethod =
        historyMethodFilter === 'all' || t.paymentMethod === historyMethodFilter;

      return matchSearch && matchMethod;
    });
  }, [transactions, historySearch, historyMethodFilter]);

  // Aksi Keranjang
  const addToCart = (product) => {
    if (product.stock <= 0) {
      showToast(`Stok ${product.name} telah habis!`);
      return;
    }

    const existingIndex = cart.findIndex((item) => item.id === product.id);
    if (existingIndex > -1) {
      const currentQty = cart[existingIndex].qty;
      if (currentQty >= product.stock) {
        showToast(`Maksimal stok tercapai (${product.stock} ${product.unit})`);
        return;
      }
      const updated = [...cart];
      updated[existingIndex].qty += 1;
      setCart(updated);
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const updateCartQty = (productId, delta) => {
    const updated = cart
      .map((item) => {
        if (item.id === productId) {
          const newQty = item.qty + delta;
          const originalProduct = products.find((p) => p.id === productId);
          const maxStock = originalProduct ? originalProduct.stock : 999;

          if (newQty > maxStock) {
            showToast(`Maksimal stok ${maxStock} ${item.unit}`);
            return item;
          }
          return { ...item, qty: newQty };
        }
        return item;
      })
      .filter((item) => item.qty > 0);

    setCart(updated);
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter((item) => item.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
    setAmountPaid('');
    setDiscountAmount(0);
    setCustomerName('');
  };

  // Quick Amount helper
  const handleQuickAmount = (val) => {
    if (val === 'pas') {
      setAmountPaid(String(cartTotal));
    } else {
      setAmountPaid(String(val));
    }
  };

  // Proses Transaksi Penjualan
  const handleProcessCheckout = () => {
    if (!isPaymentValid) return;

    const nextNumber = transactions.length + 1;
    const invoiceId = `INV-2026-${String(nextNumber).padStart(3, '0')}`;
    const now = new Date();
    const dateStr = now.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')} WIB`;

    const finalAmountPaid = paymentMethod === 'Tunai' ? numericPaid : cartTotal;
    const finalChange = paymentMethod === 'Tunai' ? changeAmount : 0;

    const newTransaction = {
      id: invoiceId,
      date: dateStr,
      time: timeStr,
      customer: customerName.trim() || 'Pelanggan Umum',
      cashier: 'Admin Zahid',
      items: cart.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        qty: item.qty,
        unit: item.unit,
        subtotal: item.price * item.qty
      })),
      subtotal: cartSubtotal,
      discount: Number(discountAmount) || 0,
      total: cartTotal,
      paymentMethod: paymentMethod,
      amountPaid: finalAmountPaid,
      change: finalChange,
      status: 'Selesai'
    };

    // Kurangi stok barang
    setProducts((prev) =>
      prev.map((p) => {
        const itemInCart = cart.find((c) => c.id === p.id);
        if (itemInCart) {
          return { ...p, stock: Math.max(0, p.stock - itemInCart.qty) };
        }
        return p;
      })
    );

    // Simpan transaksi
    setTransactions([newTransaction, ...transactions]);

    // Buka struk transaksi
    setSelectedReceipt(newTransaction);
    clearCart();
    showToast(`Transaksi ${invoiceId} senilai ${formatRupiah(cartTotal)} berhasil!`);
  };

  // Hapus Transaksi Riwayat
  const handleConfirmDelete = () => {
    if (transactionToDelete) {
      setTransactions(transactions.filter((t) => t.id !== transactionToDelete.id));
      showToast(`Transaksi ${transactionToDelete.id} telah dihapus.`);
      setTransactionToDelete(null);
    }
  };

  // Export CSV Riwayat Penjualan
  const handleExportCSV = () => {
    const headers = ['No Faktur,Tanggal,Waktu,Pelanggan,Kasir,Rincian Barang,Total,Metode Bayar,Status'];
    const rows = transactions.map((t) => {
      const itemsStr = t.items.map((it) => `${it.name} (${it.qty} ${it.unit})`).join('; ');
      return `"${t.id}","${t.date}","${t.time}","${t.customer}","${t.cashier}","${itemsStr}",${t.total},"${t.paymentMethod}","${t.status}"`;
    });
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers, ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Laporan_Penjualan_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Laporan penjualan CSV berhasil diunduh!');
  };

  // Handle Print Receipt
  const handlePrintReceipt = () => {
    window.print();
  };

  return (
    <div className="page-content">
      {/* Toast Notifikasi */}
      {toastMessage && (
        <div
          style={{
            position: 'fixed',
            top: '20px',
            right: '24px',
            backgroundColor: '#0f172a',
            color: '#ffffff',
            padding: '12px 20px',
            borderRadius: '10px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.18)',
            fontSize: '14px',
            fontWeight: 500,
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            zIndex: 1000,
            border: '1px solid rgba(255,255,255,0.1)'
          }}
        >
          <CheckCircle size={20} color="#22c55e" weight="fill" />
          {toastMessage}
        </div>
      )}

      {/* Page Header dengan Tab Switcher Bersih & Profesional */}
      <div className="page-header">
        <div className="page-header-title">
          <h2>Modul Penjualan</h2>
          <p className="page-header-subtitle">
            Sistem Kasir (Point of Sale) terintegrasi & manajemen riwayat transaksi faktur penjualan kios.
          </p>
        </div>

        {/* Tab Switcher & Aksi Cepat */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <div
            style={{
              display: 'flex',
              backgroundColor: '#e2e8f0',
              padding: '4px',
              borderRadius: '10px',
              gap: '4px'
            }}
          >
            <button
              onClick={() => setActiveTab('pos')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '7px 16px',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: 600,
                transition: '0.2s',
                backgroundColor: activeTab === 'pos' ? 'white' : 'transparent',
                color: activeTab === 'pos' ? 'var(--primary)' : 'var(--text-muted)',
                boxShadow: activeTab === 'pos' ? '0 2px 5px rgba(0,0,0,0.06)' : 'none'
              }}
            >
              <ShoppingCart size={17} weight={activeTab === 'pos' ? 'fill' : 'regular'} />
              <span>Kasir POS</span>
              {cart.length > 0 && (
                <span
                  style={{
                    backgroundColor: 'var(--primary)',
                    color: 'white',
                    fontSize: '11px',
                    padding: '1px 6px',
                    borderRadius: '10px',
                    fontWeight: 700
                  }}
                >
                  {cart.reduce((a, b) => a + b.qty, 0)}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('history')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '7px 16px',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: 600,
                transition: '0.2s',
                backgroundColor: activeTab === 'history' ? 'white' : 'transparent',
                color: activeTab === 'history' ? 'var(--primary)' : 'var(--text-muted)',
                boxShadow: activeTab === 'history' ? '0 2px 5px rgba(0,0,0,0.06)' : 'none'
              }}
            >
              <Receipt size={17} weight={activeTab === 'history' ? 'fill' : 'regular'} />
              <span>Riwayat & Faktur</span>
              <span
                style={{
                  backgroundColor: activeTab === 'history' ? '#f1f5f9' : '#cbd5e1',
                  color: 'var(--text-main)',
                  fontSize: '11px',
                  padding: '1px 6px',
                  borderRadius: '10px',
                  fontWeight: 600
                }}
              >
                {transactions.length}
              </span>
            </button>
          </div>

          {activeTab === 'history' && (
            <button className="btn-secondary" onClick={handleExportCSV}>
              <DownloadSimple size={16} weight="bold" /> Export CSV
            </button>
          )}
        </div>
      </div>

      {/* ======================= TAB 1: KASIR POINT OF SALE (POS) ======================= */}
      {activeTab === 'pos' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.7fr) minmax(360px, 1.1fr)', gap: '24px', alignItems: 'start' }}>
          {/* Kolom Kiri: Katalog Produk */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Filter & Search Toolbar */}
            <div
              style={{
                background: 'white',
                borderRadius: '12px',
                padding: '16px',
                border: '1px solid var(--border)',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'
              }}
            >
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <div style={{ position: 'relative', flex: 1 }}>
                  <MagnifyingGlass
                    size={18}
                    style={{
                      position: 'absolute',
                      left: '14px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: 'var(--text-muted)'
                    }}
                  />
                  <input
                    type="text"
                    placeholder="Cari nama barang atau kode produk (misal: Beras, Bimoli)..."
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px 36px 10px 40px',
                      borderRadius: '8px',
                      border: '1px solid var(--border)',
                      fontSize: '13.5px',
                      outline: 'none',
                      backgroundColor: '#f8fafc',
                      color: 'var(--text-main)'
                    }}
                  />
                  {productSearch && (
                    <button
                      onClick={() => setProductSearch('')}
                      style={{
                        position: 'absolute',
                        right: '10px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        color: 'var(--text-muted)'
                      }}
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>
              </div>

              {/* Kategori Pills */}
              <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '2px' }}>
                {CATEGORIES.map((cat) => {
                  const isActive = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      style={{
                        padding: '6px 14px',
                        borderRadius: '20px',
                        border: '1px solid',
                        borderColor: isActive ? 'var(--primary)' : 'var(--border)',
                        backgroundColor: isActive ? 'rgba(14, 165, 233, 0.1)' : 'white',
                        color: isActive ? 'var(--primary)' : 'var(--text-main)',
                        fontSize: '12.5px',
                        fontWeight: isActive ? 600 : 500,
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                        transition: '0.15s ease'
                      }}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Grid Kartu Produk */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))',
                gap: '14px'
              }}
            >
              {filteredProducts.length === 0 ? (
                <div
                  style={{
                    gridColumn: '1 / -1',
                    background: 'white',
                    borderRadius: '12px',
                    border: '1px solid var(--border)',
                    padding: '48px 20px',
                    textAlign: 'center',
                    color: 'var(--text-muted)'
                  }}
                >
                  <Package size={40} color="#94a3b8" />
                  <p style={{ marginTop: '8px', fontWeight: 600, color: '#334155' }}>
                    Produk tidak ditemukan
                  </p>
                  <p style={{ fontSize: '13px' }}>Coba ubah kata kunci pencarian atau kategori.</p>
                </div>
              ) : (
                filteredProducts.map((p) => {
                  const inCartItem = cart.find((c) => c.id === p.id);
                  const isOutOfStock = p.stock <= 0;
                  const isLowStock = !isOutOfStock && p.stock <= 10;

                  return (
                    <div
                      key={p.id}
                      onClick={() => !isOutOfStock && addToCart(p)}
                      style={{
                        background: 'white',
                        borderRadius: '12px',
                        border: inCartItem ? '1.5px solid var(--primary)' : '1px solid var(--border)',
                        padding: '14px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        cursor: isOutOfStock ? 'not-allowed' : 'pointer',
                        opacity: isOutOfStock ? 0.6 : 1,
                        transition: 'all 0.18s ease',
                        boxShadow: inCartItem ? '0 4px 14px rgba(14, 165, 233, 0.14)' : '0 1px 3px rgba(0,0,0,0.02)',
                        position: 'relative'
                      }}
                      onMouseEnter={(e) => {
                        if (!isOutOfStock && !inCartItem) {
                          e.currentTarget.style.borderColor = '#cbd5e1';
                          e.currentTarget.style.transform = 'translateY(-2px)';
                          e.currentTarget.style.boxShadow = '0 6px 16px rgba(0,0,0,0.06)';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!isOutOfStock && !inCartItem) {
                          e.currentTarget.style.borderColor = 'var(--border)';
                          e.currentTarget.style.transform = 'translateY(0)';
                          e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.02)';
                        }
                      }}
                    >
                      {/* Badge Qty jika sudah di keranjang */}
                      {inCartItem && (
                        <div
                          style={{
                            position: 'absolute',
                            top: '8px',
                            right: '8px',
                            backgroundColor: 'var(--primary)',
                            color: 'white',
                            fontSize: '11px',
                            fontWeight: 700,
                            padding: '2px 8px',
                            borderRadius: '12px',
                            boxShadow: '0 2px 4px rgba(14, 165, 233, 0.3)',
                            zIndex: 2
                          }}
                        >
                          {inCartItem.qty}x di keranjang
                        </div>
                      )}

                      <div>
                        {/* Top info: Icon & SKU + Stok */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                          <div
                            style={{
                              width: '32px',
                              height: '32px',
                              borderRadius: '8px',
                              backgroundColor:
                                p.category === 'Sembako'
                                  ? '#e0f2fe'
                                  : p.category === 'Makanan'
                                  ? '#fef3c7'
                                  : '#dcfce7',
                              color:
                                p.category === 'Sembako'
                                  ? '#0284c7'
                                  : p.category === 'Makanan'
                                  ? '#d97706'
                                  : '#15803d',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center'
                            }}
                          >
                            {p.category === 'Sembako' ? (
                              <Package size={18} weight="duotone" />
                            ) : p.category === 'Makanan' ? (
                              <CookingPot size={18} weight="duotone" />
                            ) : (
                              <Drop size={18} weight="duotone" />
                            )}
                          </div>

                          <div style={{ textAlign: 'right' }}>
                            <div className="badge-code" style={{ fontSize: '10.5px', padding: '1px 5px' }}>
                              {p.id}
                            </div>
                            <div
                              style={{
                                fontSize: '10.5px',
                                fontWeight: 600,
                                marginTop: '2px',
                                color: isOutOfStock ? '#ef4444' : isLowStock ? '#d97706' : '#15803d'
                              }}
                            >
                              {isOutOfStock ? 'Stok Habis' : `Stok: ${p.stock}`}
                            </div>
                          </div>
                        </div>

                        <h4
                          style={{
                            fontSize: '13.5px',
                            fontWeight: 600,
                            color: '#0f172a',
                            lineHeight: 1.35,
                            minHeight: '38px',
                            marginBottom: '4px'
                          }}
                        >
                          {p.name}
                        </h4>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span
                            style={{
                              fontSize: '11px',
                              backgroundColor: '#f1f5f9',
                              color: '#64748b',
                              padding: '2px 6px',
                              borderRadius: '4px',
                              fontWeight: 500
                            }}
                          >
                            {p.category}
                          </span>
                          <span style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>
                            per {p.unit}
                          </span>
                        </div>
                      </div>

                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginTop: '14px',
                          paddingTop: '10px',
                          borderTop: '1px solid #f1f5f9'
                        }}
                      >
                        <div>
                          <div style={{ fontSize: '14.5px', fontWeight: 700, color: '#0f172a' }}>
                            {formatRupiah(p.price)}
                          </div>
                        </div>
                        <button
                          type="button"
                          disabled={isOutOfStock}
                          onClick={(e) => {
                            e.stopPropagation();
                            addToCart(p);
                          }}
                          style={{
                            width: '30px',
                            height: '30px',
                            borderRadius: '8px',
                            border: 'none',
                            backgroundColor: inCartItem ? 'var(--primary)' : '#f1f5f9',
                            color: inCartItem ? 'white' : '#0f172a',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: isOutOfStock ? 'not-allowed' : 'pointer',
                            transition: '0.15s'
                          }}
                        >
                          <Plus size={15} weight="bold" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Kolom Kanan: Panel Keranjang & Pembayaran Kasir */}
          <div
            style={{
              background: 'white',
              borderRadius: '16px',
              border: '1px solid var(--border)',
              boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
              display: 'flex',
              flexDirection: 'column',
              position: 'sticky',
              top: '24px',
              overflow: 'hidden'
            }}
          >
            {/* Header Panel Kasir */}
            <div
              style={{
                padding: '16px 20px',
                borderBottom: '1px solid var(--border)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                backgroundColor: '#fafbfc'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ShoppingBag size={20} color="var(--primary)" weight="fill" />
                <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#0f172a' }}>
                  Keranjang Kasir
                </h3>
                <span
                  style={{
                    backgroundColor: '#e0f2fe',
                    color: 'var(--primary)',
                    fontSize: '11px',
                    fontWeight: 700,
                    padding: '2px 8px',
                    borderRadius: '12px'
                  }}
                >
                  {cart.length} Item
                </span>
              </div>

              {cart.length > 0 && (
                <button
                  onClick={clearCart}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#ef4444',
                    fontSize: '12px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  <ArrowCounterClockwise size={14} /> Reset
                </button>
              )}
            </div>

            {/* Input Data Pelanggan */}
            <div style={{ padding: '12px 20px', borderBottom: '1px solid #f1f5f9' }}>
              <div style={{ position: 'relative' }}>
                <User
                  size={16}
                  style={{
                    position: 'absolute',
                    left: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--text-muted)'
                  }}
                />
                <input
                  type="text"
                  placeholder="Nama Pelanggan (opsional, default: Umum)"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px 12px 8px 36px',
                    borderRadius: '8px',
                    border: '1px solid var(--border)',
                    fontSize: '13px',
                    outline: 'none',
                    backgroundColor: '#f8fafc'
                  }}
                />
              </div>
            </div>

            {/* List Barang di Keranjang */}
            <div
              style={{
                maxHeight: '260px',
                overflowY: 'auto',
                padding: '12px 20px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px'
              }}
            >
              {cart.length === 0 ? (
                <div
                  style={{
                    padding: '36px 12px',
                    textAlign: 'center',
                    color: 'var(--text-muted)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <ShoppingCart size={32} color="#cbd5e1" />
                  <p style={{ fontSize: '13px', fontWeight: 500 }}>
                    Keranjang masih kosong
                  </p>
                  <span style={{ fontSize: '12px', color: '#94a3b8' }}>
                    Klik produk di katalog untuk menambahkan pesanan
                  </span>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '8px 0',
                      borderBottom: '1px solid #f1f5f9'
                    }}
                  >
                    <div style={{ flex: 1, minWidth: 0, paddingRight: '8px' }}>
                      <div
                        style={{
                          fontSize: '13px',
                          fontWeight: 600,
                          color: '#0f172a',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis'
                        }}
                      >
                        {item.name}
                      </div>
                      <div style={{ fontSize: '11.5px', color: 'var(--text-muted)', marginTop: '2px' }}>
                        {formatRupiah(item.price)} / {item.unit}
                      </div>
                    </div>

                    {/* Qty Controls */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <button
                        onClick={() => updateCartQty(item.id, -1)}
                        style={{
                          width: '24px',
                          height: '24px',
                          borderRadius: '6px',
                          border: '1px solid var(--border)',
                          background: 'white',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer'
                        }}
                      >
                        <Minus size={12} />
                      </button>

                      <span style={{ width: '24px', textAlign: 'center', fontSize: '13px', fontWeight: 600 }}>
                        {item.qty}
                      </span>

                      <button
                        onClick={() => updateCartQty(item.id, 1)}
                        style={{
                          width: '24px',
                          height: '24px',
                          borderRadius: '6px',
                          border: '1px solid var(--border)',
                          background: 'white',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer'
                        }}
                      >
                        <Plus size={12} />
                      </button>

                      <div style={{ minWidth: '70px', textAlign: 'right', fontWeight: 600, fontSize: '13px' }}>
                        {formatRupiah(item.price * item.qty)}
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        title="Hapus"
                        style={{
                          background: 'none',
                          border: 'none',
                          color: '#94a3b8',
                          cursor: 'pointer',
                          marginLeft: '4px',
                          display: 'flex'
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = '#ef4444')}
                        onMouseLeave={(e) => (e.currentTarget.style.color = '#94a3b8')}
                      >
                        <Trash size={15} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Bagian Perhitungan & Pembayaran */}
            <div style={{ padding: '16px 20px', backgroundColor: '#f8fafc', borderTop: '1px solid var(--border)' }}>
              {/* Rincian Angka */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '14px', fontSize: '13px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                  <span>Subtotal</span>
                  <span>{formatRupiah(cartSubtotal)}</span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Diskon (Rp)</span>
                  <input
                    type="number"
                    min="0"
                    placeholder="0"
                    value={discountAmount || ''}
                    onChange={(e) => setDiscountAmount(Number(e.target.value) || 0)}
                    style={{
                      width: '90px',
                      padding: '4px 8px',
                      borderRadius: '6px',
                      border: '1px solid var(--border)',
                      fontSize: '12.5px',
                      textAlign: 'right',
                      outline: 'none',
                      backgroundColor: 'white'
                    }}
                  />
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    paddingTop: '8px',
                    borderTop: '1px dashed #cbd5e1',
                    fontSize: '16px',
                    fontWeight: 700,
                    color: '#0f172a'
                  }}
                >
                  <span>Total Tagihan</span>
                  <span style={{ fontSize: '18px', color: 'var(--primary)' }}>{formatRupiah(cartTotal)}</span>
                </div>
              </div>

              {/* Pilihan Metode Bayar */}
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '6px' }}>
                  Metode Pembayaran
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px' }}>
                  {[
                    { id: 'Tunai', label: 'Tunai', icon: CurrencyCircleDollar },
                    { id: 'QRIS', label: 'QRIS', icon: QrCode },
                    { id: 'Transfer', label: 'Transfer', icon: CreditCard }
                  ].map((m) => {
                    const isSelected = paymentMethod === m.id;
                    const IconComp = m.icon;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setPaymentMethod(m.id)}
                        style={{
                          padding: '8px 4px',
                          borderRadius: '8px',
                          border: isSelected ? '1.5px solid var(--primary)' : '1px solid var(--border)',
                          backgroundColor: isSelected ? '#e0f2fe' : 'white',
                          color: isSelected ? '#0369a1' : 'var(--text-main)',
                          fontSize: '12px',
                          fontWeight: 600,
                          cursor: 'pointer',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          gap: '4px',
                          transition: '0.15s'
                        }}
                      >
                        <IconComp size={18} weight={isSelected ? 'fill' : 'regular'} />
                        {m.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Input Uang Tunai & Kembalian Otomatis */}
              {paymentMethod === 'Tunai' && (
                <div style={{ marginBottom: '14px', backgroundColor: 'white', padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                    <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)' }}>
                      Uang Diterima (Rp)
                    </label>
                    {/* Tombol Cepat Nominal */}
                    <div style={{ display: 'flex', gap: '4px' }}>
                      <button
                        type="button"
                        onClick={() => handleQuickAmount('pas')}
                        style={{
                          fontSize: '11px',
                          padding: '2px 6px',
                          borderRadius: '4px',
                          border: '1px solid var(--border)',
                          background: '#f1f5f9',
                          cursor: 'pointer'
                        }}
                      >
                        Uang Pas
                      </button>
                      <button
                        type="button"
                        onClick={() => handleQuickAmount(50000)}
                        style={{
                          fontSize: '11px',
                          padding: '2px 6px',
                          borderRadius: '4px',
                          border: '1px solid var(--border)',
                          background: '#f1f5f9',
                          cursor: 'pointer'
                        }}
                      >
                        50k
                      </button>
                      <button
                        type="button"
                        onClick={() => handleQuickAmount(100000)}
                        style={{
                          fontSize: '11px',
                          padding: '2px 6px',
                          borderRadius: '4px',
                          border: '1px solid var(--border)',
                          background: '#f1f5f9',
                          cursor: 'pointer'
                        }}
                      >
                        100k
                      </button>
                    </div>
                  </div>

                  <input
                    type="number"
                    placeholder="Contoh: 100000"
                    value={amountPaid}
                    onChange={(e) => setAmountPaid(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '8px 10px',
                      borderRadius: '6px',
                      border: '1px solid var(--border)',
                      fontSize: '14px',
                      fontWeight: 600,
                      outline: 'none',
                      color: '#0f172a'
                    }}
                  />

                  {/* Kalkulator Kembalian */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px', fontSize: '12.5px' }}>
                    <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>Kembalian:</span>
                    <span
                      style={{
                        fontWeight: 700,
                        fontSize: '13.5px',
                        color: changeAmount >= 0 ? '#15803d' : '#ef4444'
                      }}
                    >
                      {numericPaid === 0
                        ? 'Rp 0'
                        : changeAmount >= 0
                        ? formatRupiah(changeAmount)
                        : `Kurang ${formatRupiah(Math.abs(changeAmount))}`}
                    </span>
                  </div>
                </div>
              )}

              {/* Tampilan QRIS Preview */}
              {paymentMethod === 'QRIS' && (
                <div
                  style={{
                    backgroundColor: 'white',
                    padding: '10px',
                    borderRadius: '8px',
                    border: '1px solid var(--border)',
                    textAlign: 'center',
                    marginBottom: '12px'
                  }}
                >
                  <div style={{ fontSize: '11.5px', color: 'var(--text-muted)', marginBottom: '4px' }}>
                    Scan QRIS Dinamis melalui GoPay, OVO, Dana, BCA:
                  </div>
                  <div
                    style={{
                      display: 'inline-flex',
                      padding: '8px',
                      backgroundColor: '#f8fafc',
                      borderRadius: '8px',
                      border: '1px solid var(--border)'
                    }}
                  >
                    <QrCode size={64} color="#0f172a" />
                  </div>
                  <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--primary)', marginTop: '4px' }}>
                    NMID: ID102938475839 (Sistem Kios)
                  </div>
                </div>
              )}

              {/* Tampilan Transfer Preview */}
              {paymentMethod === 'Transfer' && (
                <div
                  style={{
                    backgroundColor: 'white',
                    padding: '10px 12px',
                    borderRadius: '8px',
                    border: '1px solid var(--border)',
                    marginBottom: '12px',
                    fontSize: '12px'
                  }}
                >
                  <div style={{ fontWeight: 600, color: '#0f172a' }}>Bank BCA Kios:</div>
                  <div style={{ fontFamily: 'monospace', fontSize: '13px', fontWeight: 700, color: 'var(--primary)' }}>
                    8830-1928-3344
                  </div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '11px' }}>a.n. Zahid Sistem Kios</div>
                </div>
              )}

              {/* Tombol Proses Transaksi */}
              <button
                className="btn-primary"
                disabled={!isPaymentValid}
                onClick={handleProcessCheckout}
                style={{
                  width: '100%',
                  padding: '12px',
                  fontSize: '14px',
                  fontWeight: 700,
                  borderRadius: '10px',
                  opacity: isPaymentValid ? 1 : 0.5,
                  cursor: isPaymentValid ? 'pointer' : 'not-allowed'
                }}
              >
                <Check size={18} weight="bold" /> Selesaikan & Cetak Struk
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================= TAB 2: RIWAYAT TRANSAKSI PENJUALAN ======================= */}
      {activeTab === 'history' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* 4 Kartu KPI Ringkasan Penjualan */}
          <div className="cards-grid">
            <div className="stat-card">
              <div className="stat-icon blue">
                <TrendUp size={22} weight="fill" />
              </div>
              <div className="stat-details">
                <h3>Total Omset Penjualan</h3>
                <p style={{ fontSize: '18px' }}>{formatRupiah(stats.totalOmset)}</p>
                <span>{transactions.length} transaksi selesai</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon green">
                <Receipt size={22} weight="fill" />
              </div>
              <div className="stat-details">
                <h3>Transaksi Selesai</h3>
                <p style={{ color: '#15803d' }}>
                  {stats.totalOrders} <span>Nota</span>
                </p>
                <span>Status berhasil 100%</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon purple">
                <Coins size={22} weight="fill" />
              </div>
              <div className="stat-details">
                <h3>Rata-rata Belanja (AOV)</h3>
                <p style={{ fontSize: '18px' }}>{formatRupiah(stats.avgOrderValue)}</p>
                <span>Per keranjang pelanggan</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon amber">
                <Storefront size={22} weight="fill" />
              </div>
              <div className="stat-details">
                <h3>Metode Bayar</h3>
                <p style={{ fontSize: '15px' }}>
                  {stats.cashCount} Tunai • {stats.qrisCount} QRIS
                </p>
                <span>Paling dominan Tunai</span>
              </div>
            </div>
          </div>

          {/* Tabel Riwayat Transaksi */}
          <div className="table-card">
            {/* Toolbar Filter */}
            <div className="table-toolbar">
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, flexWrap: 'wrap' }}>
                <div style={{ position: 'relative', minWidth: '260px', flex: '1 1 280px' }}>
                  <MagnifyingGlass
                    size={18}
                    style={{
                      position: 'absolute',
                      left: '14px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: 'var(--text-muted)'
                    }}
                  />
                  <input
                    type="text"
                    placeholder="Cari no faktur, pelanggan, atau barang..."
                    value={historySearch}
                    onChange={(e) => setHistorySearch(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px 36px 10px 40px',
                      borderRadius: '8px',
                      border: '1px solid var(--border)',
                      fontSize: '13.5px',
                      outline: 'none',
                      backgroundColor: '#f8fafc',
                      color: 'var(--text-main)'
                    }}
                  />
                  {historySearch && (
                    <button
                      onClick={() => setHistorySearch('')}
                      style={{
                        position: 'absolute',
                        right: '10px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        color: 'var(--text-muted)'
                      }}
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>
              </div>

              {/* Filter Metode Bayar */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Funnel size={16} color="var(--text-muted)" />
                <select
                  value={historyMethodFilter}
                  onChange={(e) => setHistoryMethodFilter(e.target.value)}
                  style={{
                    padding: '8px 12px',
                    borderRadius: '8px',
                    border: '1px solid var(--border)',
                    backgroundColor: 'white',
                    fontSize: '13px',
                    color: 'var(--text-main)',
                    cursor: 'pointer',
                    outline: 'none',
                    fontWeight: 500
                  }}
                >
                  <option value="all">Semua Metode Pembayaran</option>
                  <option value="Tunai">Tunai</option>
                  <option value="QRIS">QRIS</option>
                  <option value="Transfer">Transfer</option>
                </select>
              </div>
            </div>

            {/* Container Tabel */}
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th style={{ width: '130px' }}>No. Faktur</th>
                    <th style={{ width: '150px' }}>Waktu & Tanggal</th>
                    <th>Pelanggan</th>
                    <th>Rincian Barang</th>
                    <th style={{ width: '130px' }}>Total</th>
                    <th style={{ width: '120px' }}>Metode</th>
                    <th style={{ width: '110px' }}>Status</th>
                    <th style={{ width: '100px', textAlign: 'center' }}>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTransactions.length === 0 ? (
                    <tr>
                      <td colSpan={8} style={{ textAlign: 'center', padding: '48px 20px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                          <Receipt size={40} color="#94a3b8" />
                          <p style={{ fontWeight: 600, color: '#334155', fontSize: '15px' }}>
                            Tidak ada transaksi penjualan yang cocok
                          </p>
                          <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>
                            Ubah kata kunci pencarian atau reset filter metode pembayaran.
                          </p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    filteredTransactions.map((trx) => (
                      <tr key={trx.id}>
                        {/* No Faktur */}
                        <td>
                          <span className="badge-code">{trx.id}</span>
                        </td>

                        {/* Waktu & Tanggal */}
                        <td>
                          <div style={{ fontSize: '13px', color: '#1e293b', fontWeight: 500 }}>
                            {trx.date}
                          </div>
                          <div style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>
                            {trx.time}
                          </div>
                        </td>

                        {/* Pelanggan & Kasir */}
                        <td>
                          <div style={{ fontWeight: 600, color: '#0f172a' }}>{trx.customer}</div>
                          <div style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>
                            Kasir: {trx.cashier}
                          </div>
                        </td>

                        {/* Rincian Barang */}
                        <td>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                            {trx.items.map((item, idx) => (
                              <div key={idx} style={{ fontSize: '12.5px', color: '#1e293b' }}>
                                • <strong>{item.name}</strong>{' '}
                                <span style={{ color: 'var(--text-muted)' }}>
                                  ({item.qty} {item.unit})
                                </span>
                              </div>
                            ))}
                          </div>
                        </td>

                        {/* Total Belanja */}
                        <td>
                          <span style={{ fontWeight: 700, color: '#0f172a', fontSize: '14px' }}>
                            {formatRupiah(trx.total)}
                          </span>
                        </td>

                        {/* Metode Pembayaran */}
                        <td>
                          <span
                            className={`status-badge ${
                              trx.paymentMethod === 'QRIS'
                                ? 'badge-purple'
                                : trx.paymentMethod === 'Transfer'
                                ? 'badge-blue'
                                : 'badge-green'
                            }`}
                          >
                            {trx.paymentMethod}
                          </span>
                        </td>

                        {/* Status */}
                        <td>
                          <span className="status-badge badge-green">
                            <CheckCircle size={13} weight="fill" />
                            {trx.status}
                          </span>
                        </td>

                        {/* Aksi */}
                        <td style={{ textAlign: 'center' }}>
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                            <button
                              title="Lihat Struk Nota"
                              onClick={() => setSelectedReceipt(trx)}
                              style={{
                                background: '#f8fafc',
                                border: '1px solid var(--border)',
                                borderRadius: '6px',
                                width: '32px',
                                height: '32px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                color: '#334155',
                                transition: '0.15s'
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = '#e0f2fe';
                                e.currentTarget.style.color = '#0284c7';
                                e.currentTarget.style.borderColor = '#bae6fd';
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = '#f8fafc';
                                e.currentTarget.style.color = '#334155';
                                e.currentTarget.style.borderColor = 'var(--border)';
                              }}
                            >
                              <Eye size={16} weight="bold" />
                            </button>

                            <button
                              title="Hapus Transaksi"
                              onClick={() => setTransactionToDelete(trx)}
                              style={{
                                background: '#f8fafc',
                                border: '1px solid var(--border)',
                                borderRadius: '6px',
                                width: '32px',
                                height: '32px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                color: '#64748b',
                                transition: '0.15s'
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = '#fee2e2';
                                e.currentTarget.style.color = '#dc2626';
                                e.currentTarget.style.borderColor = '#fecaca';
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = '#f8fafc';
                                e.currentTarget.style.color = '#64748b';
                                e.currentTarget.style.borderColor = 'var(--border)';
                              }}
                            >
                              <Trash size={16} weight="bold" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Footer Tabel */}
            <div className="table-footer">
              <div>
                Menampilkan <strong>{filteredTransactions.length}</strong> dari <strong>{transactions.length}</strong> total transaksi penjualan
              </div>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <button className="btn-secondary" style={{ padding: '6px 12px', fontSize: '12px' }} disabled>
                  Sebelumnya
                </button>
                <span
                  style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '6px',
                    backgroundColor: 'var(--primary)',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 600,
                    fontSize: '12px'
                  }}
                >
                  1
                </span>
                <button className="btn-secondary" style={{ padding: '6px 12px', fontSize: '12px' }} disabled>
                  Selanjutnya
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ======================= MODAL STRUK / NOTA KASIR THERMAL ======================= */}
      {selectedReceipt && (
        <div className="modal-overlay" onClick={() => setSelectedReceipt(null)}>
          <div
            className="modal-content"
            style={{ maxWidth: '420px', padding: '0' }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="modal-header" style={{ padding: '14px 20px' }}>
              <h3 style={{ fontSize: '15px' }}>Struk Nota Penjualan</h3>
              <button
                onClick={() => setSelectedReceipt(null)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Body Struk Kasir Thermal (Sangat Rapi & Profesional) */}
            <div
              className="modal-body"
              style={{
                backgroundColor: '#ffffff',
                fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
                fontSize: '12.5px',
                color: '#1e293b',
                padding: '24px 20px',
                maxHeight: '65vh'
              }}
            >
              {/* Header Toko */}
              <div style={{ textAlign: 'center', marginBottom: '14px' }}>
                <div style={{ fontWeight: 800, fontSize: '16px', letterSpacing: '0.5px' }}>
                  SISTEM KIOS KELOMPOK 10
                </div>
                <div style={{ fontSize: '11px', color: '#64748b', marginTop: '2px' }}>
                  Pusat Sembako & Kebutuhan Harian
                </div>
                <div style={{ fontSize: '11px', color: '#64748b' }}>
                  Jl. Raya Kampus No. 10 • Telp: 0812-3456-7890
                </div>
              </div>

              {/* Garis Pemisah Putus-putus */}
              <div style={{ borderBottom: '1px dashed #94a3b8', margin: '8px 0' }} />

              {/* Info Nota */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', fontSize: '11.5px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>No. Faktur</span>
                  <strong>{selectedReceipt.id}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Waktu</span>
                  <span>{selectedReceipt.date} {selectedReceipt.time}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Kasir</span>
                  <span>{selectedReceipt.cashier}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Pelanggan</span>
                  <span>{selectedReceipt.customer}</span>
                </div>
              </div>

              <div style={{ borderBottom: '1px dashed #94a3b8', margin: '10px 0' }} />

              {/* Daftar Barang */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {selectedReceipt.items.map((it, idx) => (
                  <div key={idx}>
                    <div style={{ fontWeight: 700, fontSize: '12px' }}>{it.name}</div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: '#475569', fontSize: '11.5px' }}>
                      <span>
                        {it.qty} {it.unit} x {formatRupiah(it.price)}
                      </span>
                      <span>{formatRupiah(it.subtotal || it.price * it.qty)}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ borderBottom: '1px dashed #94a3b8', margin: '12px 0' }} />

              {/* Ringkasan Angka */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Subtotal</span>
                  <span>{formatRupiah(selectedReceipt.subtotal)}</span>
                </div>
                {selectedReceipt.discount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#e11d48' }}>
                    <span>Diskon</span>
                    <span>-{formatRupiah(selectedReceipt.discount)}</span>
                  </div>
                )}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontWeight: 800,
                    fontSize: '14px',
                    paddingTop: '4px',
                    borderTop: '1px solid #e2e8f0'
                  }}
                >
                  <span>TOTAL</span>
                  <span>{formatRupiah(selectedReceipt.total)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '4px' }}>
                  <span>Metode Bayar</span>
                  <span>{selectedReceipt.paymentMethod}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Bayar</span>
                  <span>{formatRupiah(selectedReceipt.amountPaid)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Kembalian</span>
                  <span>{formatRupiah(selectedReceipt.change)}</span>
                </div>
              </div>

              <div style={{ borderBottom: '1px dashed #94a3b8', margin: '14px 0' }} />

              {/* Ucapan Terima Kasih */}
              <div style={{ textAlign: 'center', fontSize: '11px', color: '#64748b' }}>
                <div>*** TERIMA KASIH ***</div>
                <div>Barang yang dibeli tidak dapat ditukar/dikembalikan</div>
                <div style={{ marginTop: '4px', fontSize: '10px' }}>Powered by Sistem Kios POS</div>
              </div>
            </div>

            {/* Footer Modal dengan Tombol Cetak */}
            <div className="modal-footer" style={{ padding: '12px 20px' }}>
              <button className="btn-secondary" onClick={() => setSelectedReceipt(null)}>
                Tutup
              </button>
              <button className="btn-primary" onClick={handlePrintReceipt}>
                <Printer size={16} weight="bold" /> Cetak Struk
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================= MODAL KONFIRMASI HAPUS ======================= */}
      {transactionToDelete && (
        <div className="modal-overlay" onClick={() => setTransactionToDelete(null)}>
          <div className="modal-content" style={{ maxWidth: '420px' }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Hapus Transaksi</h3>
              <button
                onClick={() => setTransactionToDelete(null)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
              >
                <X size={20} />
              </button>
            </div>
            <div className="modal-body">
              <p style={{ fontSize: '14px', color: '#334155', lineHeight: 1.5 }}>
                Apakah Anda yakin ingin menghapus catatan transaksi{' '}
                <strong>{transactionToDelete.id}</strong> ({transactionToDelete.customer} - {formatRupiah(transactionToDelete.total)})? Tindakan ini tidak dapat dibatalkan.
              </p>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setTransactionToDelete(null)}>
                Batal
              </button>
              <button
                style={{
                  backgroundColor: '#ef4444',
                  color: 'white',
                  border: 'none',
                  padding: '10px 18px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: 600,
                  fontSize: '14px'
                }}
                onClick={handleConfirmDelete}
              >
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sales;
