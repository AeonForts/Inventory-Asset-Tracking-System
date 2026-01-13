/**
 * Toko Sukses Bersama - Portfolio Demo
 * Core Application Functions
 * This file contains reusable functions for the application
 */

// Show loading spinner
function showLoading() {
    const overlay = document.getElementById('overlay');
    const spinner = document.getElementById('spinner');
    if (overlay) overlay.style.display = 'block';
    if (spinner) spinner.style.display = 'block';
}

// Hide loading spinner
function hideLoading() {
    const overlay = document.getElementById('overlay');
    const spinner = document.getElementById('spinner');
    if (overlay) overlay.style.display = 'none';
    if (spinner) spinner.style.display = 'none';
}

// Show success notification
function showSuccess(message) {
    alert('✅ Success: ' + message);
}

// Show error notification
function showError(message) {
    alert('❌ Error: ' + message);
}

// Show info notification
function showInfo(message) {
    alert('ℹ️ Info: ' + message);
}

// Confirm dialog
function confirmAction(message) {
    return confirm(message);
}

// Format currency to Rupiah
function formatRupiah(amount) {
    return 'Rp ' + parseInt(amount).toLocaleString('id-ID');
}

// Format date to Indonesian format
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('id-ID', options);
}

// Format date for input fields (YYYY-MM-DD)
function formatDateInput(date) {
    const d = new Date(date);
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${month}-${day}`;
}

// Get today's date in YYYY-MM-DD format
function getTodayDate() {
    return formatDateInput(new Date());
}

// Get date X days ago
function getDateDaysAgo(days) {
    const date = new Date();
    date.setDate(date.getDate() - days);
    return formatDateInput(date);
}

// Calculate percentage
function calculatePercentage(part, total) {
    if (total === 0) return 0;
    return ((part / total) * 100).toFixed(2);
}

// Generate random color
function generateRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

// Initialize DataTable with Indonesian language
function initDataTable(tableId, options = {}) {
    const defaultOptions = {
        language: {
            search: "Cari:",
            lengthMenu: "Tampilkan _MENU_ data per halaman",
            info: "Menampilkan _START_ sampai _END_ dari _TOTAL_ data",
            infoEmpty: "Menampilkan 0 sampai 0 dari 0 data",
            infoFiltered: "(difilter dari _MAX_ total data)",
            paginate: {
                first: "Pertama",
                last: "Terakhir",
                next: "Selanjutnya",
                previous: "Sebelumnya"
            },
            zeroRecords: "Tidak ada data yang ditemukan"
        },
        pageLength: 10,
        ordering: true,
        ...options
    };
    
    return $(`#${tableId}`).DataTable(defaultOptions);
}

// Print functionality
function printElement(elementId) {
    const element = document.getElementById(elementId);
    if (!element) {
        showError('Element tidak ditemukan');
        return;
    }
    
    const printWindow = window.open('', '', 'height=600,width=800');
    printWindow.document.write('<html><head><title>Print</title>');
    printWindow.document.write('<link rel="stylesheet" href="assets/compiled/css/app.css">');
    printWindow.document.write('<style>body{padding:20px;}</style>');
    printWindow.document.write('</head><body>');
    printWindow.document.write(element.innerHTML);
    printWindow.document.write('</body></html>');
    printWindow.document.close();
    
    setTimeout(() => {
        printWindow.print();
        printWindow.close();
    }, 250);
}

// Export table to CSV
function exportTableToCSV(tableId, filename = 'export.csv') {
    const table = document.getElementById(tableId);
    if (!table) {
        showError('Tabel tidak ditemukan');
        return;
    }
    
    let csv = [];
    const rows = table.querySelectorAll('tr');
    
    for (let row of rows) {
        const cols = row.querySelectorAll('td, th');
        const csvRow = [];
        for (let col of cols) {
            csvRow.push('"' + col.innerText.replace(/"/g, '""') + '"');
        }
        csv.push(csvRow.join(','));
    }
    
    const csvContent = csv.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showSuccess('File CSV berhasil diunduh');
}

// Create chart with common options
function createChart(canvasId, type, data, options = {}) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) {
        console.error('Canvas not found:', canvasId);
        return null;
    }
    
    const defaultOptions = {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            legend: {
                position: 'top',
            },
            tooltip: {
                callbacks: {
                    label: function(context) {
                        let label = context.dataset.label || '';
                        if (label) {
                            label += ': ';
                        }
                        if (context.parsed.y !== null) {
                            label += formatRupiah(context.parsed.y);
                        }
                        return label;
                    }
                }
            }
        }
    };
    
    return new Chart(ctx.getContext('2d'), {
        type: type,
        data: data,
        options: { ...defaultOptions, ...options }
    });
}

// Local Storage helpers (optional - for demo purposes)
const Storage = {
    save: function(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (e) {
            console.error('Storage error:', e);
            return false;
        }
    },
    
    load: function(key) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (e) {
            console.error('Storage error:', e);
            return null;
        }
    },
    
    remove: function(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (e) {
            console.error('Storage error:', e);
            return false;
        }
    },
    
    clear: function() {
        try {
            localStorage.clear();
            return true;
        } catch (e) {
            console.error('Storage error:', e);
            return false;
        }
    }
};

// Demo mode helpers
const DemoMode = {
    showFeature: function(featureName) {
        showInfo(`Demo Mode: ${featureName}\n\nThis is a portfolio demonstration. In a production environment, this would connect to a real backend server.`);
    },
    
    showAddFeature: function(itemType) {
        showInfo(`Demo Mode: Add ${itemType}\n\nIn a production environment, this would open a form modal to add a new ${itemType} to the database.`);
    },
    
    showEditFeature: function(itemType, itemName) {
        showInfo(`Demo Mode: Edit ${itemType}\n\nEditing: ${itemName}\n\nIn a production environment, this would open a form modal with existing data to update the ${itemType}.`);
    },
    
    showDeleteFeature: function(itemType, itemName) {
        if (confirmAction(`Demo Mode: Are you sure you want to delete ${itemName}?`)) {
            showSuccess(`${itemType} "${itemName}" has been deleted (demo only - no actual deletion occurred)`);
        }
    },
    
    showViewFeature: function(itemType, itemName) {
        showInfo(`Demo Mode: View ${itemType}\n\nViewing: ${itemName}\n\nIn a production environment, this would display detailed information about this ${itemType}.`);
    },
    
    showPrintFeature: function(itemType) {
        showInfo(`Demo Mode: Print ${itemType}\n\nIn a production environment, this would generate a PDF or open a print dialog for the ${itemType}.`);
    },
    
    showChartFeature: function() {
        showInfo(`Demo Mode: Chart View\n\nIn a production environment, this would display interactive charts with real-time data from the database.`);
    },
    
    showFilterFeature: function() {
        showInfo(`Demo Mode: Filter Applied\n\nIn a production environment, this would filter the data based on your selected criteria and fetch results from the database.`);
    }
};

// Initialize app
function initializeApp() {
    console.log('🚀 Toko Sukses Bersama - Portfolio Demo Initialized');
    console.log('📅 Date:', getTodayDate());
    console.log('💡 This is a frontend-only demonstration for portfolio purposes');
}

// Call on page load
document.addEventListener('DOMContentLoaded', initializeApp);