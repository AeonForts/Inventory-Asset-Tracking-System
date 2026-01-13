/**
 * Toko Sukses Bersama - Portfolio Demo
 * Mock Data Store - No Backend Required
 * This file contains all the demo data for the application
 */

// Product Inventory Data
const products = [
    { id: 1, name: 'Rice Premium', unit: 'Kg', stock: 150, price: 12000, category: 'Food' },
    { id: 2, name: 'Coca Cola 1.5L', unit: 'Botol', stock: 75, price: 8000, category: 'Beverage' },
    { id: 3, name: 'Chicken Eggs', unit: 'Kg', stock: 200, price: 25000, category: 'Food' },
    { id: 4, name: 'Milk 1L', unit: 'Botol', stock: 45, price: 15000, category: 'Beverage' },
    { id: 5, name: 'Bread White', unit: 'Pcs', stock: 120, price: 5000, category: 'Food' },
    { id: 6, name: 'Cooking Oil', unit: 'Liter', stock: 80, price: 18000, category: 'Food' },
    { id: 7, name: 'Sugar', unit: 'Kg', stock: 95, price: 13000, category: 'Food' },
    { id: 8, name: 'Instant Noodles', unit: 'Pack', stock: 200, price: 3000, category: 'Food' }
];

// Sales Transaction Data
const salesData = [
    {
        id: 1,
        date: '2026-01-10',
        items: ['Rice Premium', 'Coca Cola 1.5L'],
        quantities: [2, 3],
        totalItems: 5,
        totalAmount: 48000,
        status: 'Lunas',
        paymentMethod: 'Cash'
    },
    {
        id: 2,
        date: '2026-01-10',
        items: ['Chicken Eggs', 'Milk 1L'],
        quantities: [1, 3],
        totalItems: 4,
        totalAmount: 70000,
        status: 'Lunas',
        paymentMethod: 'Transfer'
    },
    {
        id: 3,
        date: '2026-01-11',
        items: ['Bread White', 'Coca Cola 1.5L'],
        quantities: [10, 2],
        totalItems: 12,
        totalAmount: 66000,
        status: 'Piutang',
        paymentMethod: 'Credit'
    },
    {
        id: 4,
        date: '2026-01-12',
        items: ['Rice Premium', 'Milk 1L', 'Bread White'],
        quantities: [3, 2, 8],
        totalItems: 13,
        totalAmount: 106000,
        status: 'Lunas',
        paymentMethod: 'Cash'
    },
    {
        id: 5,
        date: '2026-01-12',
        items: ['Chicken Eggs', 'Coca Cola 1.5L'],
        quantities: [1, 2],
        totalItems: 3,
        totalAmount: 41000,
        status: 'Lunas',
        paymentMethod: 'Transfer'
    },
    {
        id: 6,
        date: '2026-01-13',
        items: ['Cooking Oil', 'Sugar'],
        quantities: [2, 3],
        totalItems: 5,
        totalAmount: 75000,
        status: 'Lunas',
        paymentMethod: 'Cash'
    }
];

// Monthly Financial Data
const monthlyFinancialData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    netMargin: [291000, 300000, 300000, 350000, 400000, 450000, 420000, 480000, 460000, 520000, 300000, 300000],
    margin: [217000, 234000, 261000, 280000, 320000, 360000, 340000, 390000, 370000, 420000, 261000, 234000],
    expenses: [74000, 66000, 39000, 70000, 80000, 90000, 80000, 90000, 90000, 100000, 39000, 66000],
    sales: [1341000, 1280000, 1150000, 1450000, 1680000, 1520000, 1620000, 1380000, 1320000, 1250000, 1150000, 1280000]
};


// Daily Sales Data (last 7 days)
const dailySalesData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    sales: [125000, 98000, 156000, 134000, 187000, 223000, 198000],
    items: [45, 38, 52, 44, 61, 78, 65]
};

// Payment Methods Distribution
const paymentMethodsData = {
    labels: ['Cash', 'Transfer', 'Piutang'],
    amounts: [450000, 280000, 120000],
    percentages: [52.9, 32.9, 14.2]
};

// Category Distribution
const categoryData = {
    labels: ['Food', 'Beverage', 'Household', 'Others'],
    percentages: [45, 30, 15, 10],
    colors: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0']
};

// Outstanding Payments (Piutang)
const piutangData = [
    {
        id: 1,
        customerName: 'Toko Sumber Rezeki',
        date: '2026-01-11',
        amount: 120000,
        dueDate: '2026-01-25',
        status: 'Outstanding'
    },
    {
        id: 2,
        customerName: 'Warung Pak Budi',
        date: '2026-01-08',
        amount: 88000,
        dueDate: '2026-01-22',
        status: 'Outstanding'
    }
];

// Company Expenses Data
const expensesData = [
    {
        id: 1,
        date: '2026-01-10',
        totalCost: 150000,
        details: [
            { cost: 50000, description: 'Electricity bill' },
            { cost: 30000, description: 'Water bill' },
            { cost: 70000, description: 'Office supplies' }
        ]
    },
    {
        id: 2,
        date: '2026-01-09',
        totalCost: 200000,
        details: [
            { cost: 80000, description: 'Transportation' },
            { cost: 120000, description: 'Marketing' }
        ]
    },
    {
        id: 3,
        date: '2026-01-08',
        totalCost: 75000,
        details: [
            { cost: 25000, description: 'Maintenance' },
            { cost: 50000, description: 'Cleaning supplies' }
        ]
    }
];

// Monthly Report Summary
const monthlyReportData = [
    {
        month: 'January 2026',
        totalSales: 1341000,
        totalPurchases: 1050000,
        profit: 291000,
        marginPercent: 21.7
    },
    {
        month: 'December 2025',
        totalSales: 1280000,
        totalPurchases: 980000,
        profit: 300000,
        marginPercent: 23.4
    },
    {
        month: 'November 2025',
        totalSales: 1150000,
        totalPurchases: 850000,
        profit: 300000,
        marginPercent: 26.1
    }
];

// Dashboard Quick Stats
const dashboardStats = {
    todaySales: 1341000,
    todayProfit: 291000,
    totalProducts: 8,
    lowStockItems: 2,
    pendingPayments: 1,
    totalCustomers: 45
};

// Helper Functions
const AppData = {
    // Get all products
    getProducts: () => products,
    
    // Get product by ID
    getProductById: (id) => products.find(p => p.id === id),
    
    // Get all sales
    getSales: () => salesData,
    
    // Get sales by date range
    getSalesByDateRange: (startDate, endDate) => {
        return salesData.filter(sale => {
            const saleDate = new Date(sale.date);
            return saleDate >= new Date(startDate) && saleDate <= new Date(endDate);
        });
    },
    
    // Get financial data
    getFinancialData: () => monthlyFinancialData,
    
    // Get daily sales
    getDailySales: () => dailySalesData,
    
    // Get payment methods
    getPaymentMethods: () => paymentMethodsData,
    
    // Get category data
    getCategoryData: () => categoryData,
    
    // Get piutang (outstanding payments)
    getPiutang: () => piutangData,
    
    // Get expenses
    getExpenses: () => expensesData,
    
    // Get monthly reports
    getMonthlyReports: () => monthlyReportData,
    
    // Get dashboard stats
    getDashboardStats: () => dashboardStats,
    
    // Format currency
    formatCurrency: (amount) => {
        return 'Rp ' + amount.toLocaleString('id-ID');
    },
    
    // Format date
    formatDate: (dateString) => {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('id-ID', options);
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AppData;
}