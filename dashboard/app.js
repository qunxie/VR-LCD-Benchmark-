// VR LCD Benchmark Dashboard - Interactive Charts & Functionality

document.addEventListener('DOMContentLoaded', () => {
    initCharts();
    initTableFilters();
    initAnimations();
});

// ===== Chart Configuration =====
const chartColors = {
    jdi: '#ef4444',
    boe: '#3b82f6',
    sharp: '#8b5cf6',
    csot: '#6366f1',
    cyan: '#22d3ee',
    purple: '#a78bfa',
    gold: '#fbbf24',
    green: '#34d399'
};

const chartDefaults = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            labels: {
                color: '#94a3b8',
                font: {
                    family: "'Outfit', sans-serif",
                    size: 12
                },
                padding: 20
            }
        },
        tooltip: {
            backgroundColor: '#1a1f2e',
            titleColor: '#f1f5f9',
            bodyColor: '#94a3b8',
            borderColor: 'rgba(34, 211, 238, 0.3)',
            borderWidth: 1,
            padding: 12,
            cornerRadius: 8,
            titleFont: {
                family: "'Outfit', sans-serif",
                size: 14,
                weight: 600
            },
            bodyFont: {
                family: "'JetBrains Mono', monospace",
                size: 12
            }
        }
    }
};

// ===== Initialize All Charts =====
function initCharts() {
    createPPIChart();
    createRadarChart();
    createPortfolioChart();
}

// ===== PPI Comparison Bar Chart =====
function createPPIChart() {
    const ctx = document.getElementById('ppiChart').getContext('2d');
    
    const data = {
        labels: [
            'JDI 4K×4K',
            'BOE 4K×4K',
            'TCL-CSOT MiniLED',
            'TCL-CSOT Ultra-Low',
            'BOE Fast LCD',
            'JDI LTPS',
            'BOE MiniLED',
            'BOE 5.46"',
            'Sharp'
        ],
        datasets: [{
            label: 'Pixel Density (PPI)',
            data: [2527, 2117, 1512, 1500, 1192, 1058, 1058, 773, 700],
            backgroundColor: [
                chartColors.jdi,
                chartColors.boe,
                chartColors.csot,
                chartColors.csot,
                chartColors.boe,
                chartColors.jdi,
                chartColors.boe,
                chartColors.boe,
                chartColors.sharp
            ],
            borderRadius: 6,
            borderSkipped: false
        }]
    };
    
    new Chart(ctx, {
        type: 'bar',
        data: data,
        options: {
            ...chartDefaults,
            indexAxis: 'y',
            plugins: {
                ...chartDefaults.plugins,
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    grid: {
                        color: 'rgba(148, 163, 184, 0.1)',
                        drawBorder: false
                    },
                    ticks: {
                        color: '#64748b',
                        font: {
                            family: "'JetBrains Mono', monospace",
                            size: 11
                        },
                        callback: (value) => value.toLocaleString() + ' PPI'
                    }
                },
                y: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#94a3b8',
                        font: {
                            family: "'Outfit', sans-serif",
                            size: 12
                        }
                    }
                }
            }
        }
    });
}

// ===== Technology Radar Chart =====
function createRadarChart() {
    const ctx = document.getElementById('radarChart').getContext('2d');
    
    const data = {
        labels: ['PPI', 'Refresh Rate', 'Color Gamut', 'Portfolio', 'Production', 'Innovation'],
        datasets: [
            {
                label: 'JDI',
                data: [100, 50, 70, 40, 80, 95],
                backgroundColor: 'rgba(239, 68, 68, 0.2)',
                borderColor: chartColors.jdi,
                borderWidth: 2,
                pointBackgroundColor: chartColors.jdi
            },
            {
                label: 'BOE',
                data: [84, 90, 100, 100, 95, 85],
                backgroundColor: 'rgba(59, 130, 246, 0.2)',
                borderColor: chartColors.boe,
                borderWidth: 2,
                pointBackgroundColor: chartColors.boe
            },
            {
                label: 'TCL-CSOT',
                data: [60, 90, 96, 60, 95, 80],
                backgroundColor: 'rgba(99, 102, 241, 0.2)',
                borderColor: chartColors.csot,
                borderWidth: 2,
                pointBackgroundColor: chartColors.csot
            },
            {
                label: 'Sharp',
                data: [28, 90, 70, 40, 95, 40],
                backgroundColor: 'rgba(139, 92, 246, 0.2)',
                borderColor: chartColors.sharp,
                borderWidth: 2,
                pointBackgroundColor: chartColors.sharp
            }
        ]
    };
    
    new Chart(ctx, {
        type: 'radar',
        data: data,
        options: {
            ...chartDefaults,
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        display: false
                    },
                    grid: {
                        color: 'rgba(148, 163, 184, 0.1)'
                    },
                    angleLines: {
                        color: 'rgba(148, 163, 184, 0.1)'
                    },
                    pointLabels: {
                        color: '#94a3b8',
                        font: {
                            family: "'Outfit', sans-serif",
                            size: 11
                        }
                    }
                }
            },
            plugins: {
                ...chartDefaults.plugins,
                legend: {
                    position: 'bottom',
                    labels: {
                        ...chartDefaults.plugins.legend.labels,
                        usePointStyle: true,
                        pointStyle: 'circle'
                    }
                }
            }
        }
    });
}

// ===== Portfolio Doughnut Chart =====
function createPortfolioChart() {
    const ctx = document.getElementById('portfolioChart').getContext('2d');
    
    const data = {
        labels: ['BOE', 'TCL-CSOT', 'JDI', 'Sharp'],
        datasets: [{
            data: [5, 3, 2, 2],
            backgroundColor: [
                chartColors.boe,
                chartColors.csot,
                chartColors.jdi,
                chartColors.sharp
            ],
            borderWidth: 0,
            hoverOffset: 10
        }]
    };
    
    new Chart(ctx, {
        type: 'doughnut',
        data: data,
        options: {
            ...chartDefaults,
            cutout: '65%',
            plugins: {
                ...chartDefaults.plugins,
                legend: {
                    position: 'right',
                    labels: {
                        ...chartDefaults.plugins.legend.labels,
                        usePointStyle: true,
                        pointStyle: 'circle',
                        generateLabels: (chart) => {
                            const data = chart.data;
                            return data.labels.map((label, i) => ({
                                text: `${label}: ${data.datasets[0].data[i]}`,
                                fillStyle: data.datasets[0].backgroundColor[i],
                                strokeStyle: data.datasets[0].backgroundColor[i],
                                pointStyle: 'circle',
                                hidden: false,
                                index: i
                            }));
                        }
                    }
                }
            }
        }
    });
}

// ===== Table Filtering =====
function initTableFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const tableRows = document.querySelectorAll('.specs-table tbody tr');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.dataset.filter;
            
            tableRows.forEach(row => {
                const status = row.dataset.status;
                
                if (filter === 'all') {
                    row.classList.remove('hidden');
                } else if (filter === 'production' && status === 'production') {
                    row.classList.remove('hidden');
                } else if (filter === 'development' && (status === 'development' || status === 'prototype')) {
                    row.classList.remove('hidden');
                } else {
                    row.classList.add('hidden');
                }
            });
        });
    });
}

// ===== Scroll Animations =====
function initAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all cards and vendor cards
    document.querySelectorAll('.card, .vendor-card, .metric-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });
}

// ===== Utility: Format Numbers =====
function formatNumber(num) {
    return num.toLocaleString('en-US');
}

// ===== Responsive Chart Resize =====
window.addEventListener('resize', () => {
    Chart.instances.forEach(chart => {
        chart.resize();
    });
});

