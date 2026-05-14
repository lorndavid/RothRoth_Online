export const revenueSeries = [18, 24, 31, 28, 42, 55, 61, 74, 81, 96, 104, 124];
export const orderSeries = [42, 52, 49, 68, 74, 88, 93];

export const products = [
  { id: 'PRD-1001', name: 'Pearl Dew Barrier Cream', category: 'Moisturizers', stock: 62, price: 68, status: 'Active' },
  { id: 'PRD-1002', name: 'Botanical C Glow Serum', category: 'Serums', stock: 41, price: 92, status: 'Active' },
  { id: 'PRD-1003', name: 'Velvet Milk Cleanser', category: 'Cleansers', stock: 88, price: 44, status: 'Active' },
  { id: 'PRD-1004', name: 'Rose Quartz Mineral SPF 50', category: 'Sunscreens', stock: 53, price: 52, status: 'Active' }
];

export const orders = [
  { id: 'GP-10029', customer: 'Sophea L.', total: 212, status: 'Preparing', date: 'May 8, 2026' },
  { id: 'GP-10028', customer: 'Maya R.', total: 144, status: 'Paid', date: 'May 7, 2026' },
  { id: 'GP-10027', customer: 'Anika V.', total: 92, status: 'Shipped', date: 'May 6, 2026' },
  { id: 'GP-10026', customer: 'Lina C.', total: 308, status: 'Delivered', date: 'May 5, 2026' }
];

export const users = [
  { id: 'USR-301', name: 'Sophea L.', email: 'sophea@example.com', orders: 6, status: 'VIP' },
  { id: 'USR-302', name: 'Maya R.', email: 'maya@example.com', orders: 3, status: 'Active' },
  { id: 'USR-303', name: 'Anika V.', email: 'anika@example.com', orders: 4, status: 'Active' }
];

export const reviews = [
  { id: 'REV-1', product: 'Pearl Dew Barrier Cream', customer: 'Sophea L.', rating: 5, status: 'Approved' },
  { id: 'REV-2', product: 'Botanical C Glow Serum', customer: 'Maya R.', rating: 5, status: 'Pending' },
  { id: 'REV-3', product: 'Rose Quartz Mineral SPF 50', customer: 'Anika V.', rating: 4, status: 'Approved' }
];
