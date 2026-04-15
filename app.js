let gmvChart, trafficSourceChart, channelChart, userGrowthChart;

const mockData = {
    today: {
        gmv: [85, 92, 78, 95, 88, 102, 98],
        labels: ['06:00', '09:00', '12:00', '15:00', '18:00', '21:00', '24:00']
    },
    week: {
        gmv: [1200, 1350, 1180, 1420, 1380, 1520, 1258],
        labels: ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
    },
    month: {
        gmv: [8500, 9200, 8800, 9500],
        labels: ['第1周', '第2周', '第3周', '第4周']
    },
    quarter: {
        gmv: [28000, 32000, 35000, 38000],
        labels: ['1月', '2月', '3月']
    }
};

function initApp() {
    updateDateTime();
    initCharts();
    initTimeSelector();
    initNavigation();
    
    setInterval(updateDateTime, 60000);
}

function updateDateTime() {
    const now = new Date();
    const dateStr = now.toLocaleDateString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    });
    const timeStr = now.toLocaleTimeString('zh-CN', {
        hour: '2-digit',
        minute: '2-digit'
    });
    
    document.getElementById('currentDate').textContent = dateStr;
    document.getElementById('updateTime').textContent = timeStr;
}

function initCharts() {
    initGMVChart();
    initTrafficSourceChart();
    initChannelChart();
    initUserGrowthChart();
}

function initGMVChart() {
    const ctx = document.getElementById('gmvChart').getContext('2d');
    gmvChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: mockData.today.labels,
            datasets: [{
                label: 'GMV（万元）',
                data: mockData.today.gmv,
                borderColor: '#4A90E2',
                backgroundColor: 'rgba(74, 144, 226, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4,
                pointRadius: 3,
                pointBackgroundColor: '#4A90E2'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    },
                    ticks: {
                        font: {
                            size: 11
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        font: {
                            size: 11
                        }
                    }
                }
            }
        }
    });
}

function initTrafficSourceChart() {
    const ctx = document.getElementById('trafficSourceChart').getContext('2d');
    trafficSourceChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['自然搜索', '付费推广', '社交媒体', '直接访问', '其他'],
            datasets: [{
                data: [35, 28, 18, 12, 7],
                backgroundColor: [
                    '#4A90E2',
                    '#52C41A',
                    '#FAAD14',
                    '#722ED1',
                    '#8C8C8C'
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'right',
                    labels: {
                        boxWidth: 12,
                        padding: 8,
                        font: {
                            size: 11
                        }
                    }
                }
            },
            cutout: '60%'
        }
    });
}

function initChannelChart() {
    const ctx = document.getElementById('channelChart').getContext('2d');
    channelChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['抖音', '快手', '小红书', '微信', '微博'],
            datasets: [{
                label: 'ROI',
                data: [4.2, 3.8, 3.5, 4.5, 2.8],
                backgroundColor: [
                    'rgba(74, 144, 226, 0.8)',
                    'rgba(82, 196, 26, 0.8)',
                    'rgba(250, 173, 20, 0.8)',
                    'rgba(114, 46, 209, 0.8)',
                    'rgba(140, 140, 140, 0.8)'
                ],
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    },
                    ticks: {
                        font: {
                            size: 11
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        font: {
                            size: 11
                        }
                    }
                }
            }
        }
    });
}

function initUserGrowthChart() {
    const ctx = document.getElementById('userGrowthChart').getContext('2d');
    userGrowthChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['1月', '2月', '3月', '4月', '5月', '6月'],
            datasets: [{
                label: '新增用户',
                data: [2800, 3200, 2950, 3400, 3100, 3256],
                borderColor: '#52C41A',
                backgroundColor: 'rgba(82, 196, 26, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4
            }, {
                label: '活跃用户',
                data: [22000, 24500, 23800, 26000, 27200, 28456],
                borderColor: '#722ED1',
                backgroundColor: 'rgba(114, 46, 209, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        boxWidth: 12,
                        padding: 8,
                        font: {
                            size: 11
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    },
                    ticks: {
                        font: {
                            size: 11
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        font: {
                            size: 11
                        }
                    }
                }
            }
        }
    });
}

function initTimeSelector() {
    const buttons = document.querySelectorAll('.time-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', function() {
            buttons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const range = this.dataset.range;
            updateChartsByRange(range);
        });
    });
}

function updateChartsByRange(range) {
    const data = mockData[range];
    
    gmvChart.data.labels = data.labels;
    gmvChart.data.datasets[0].data = data.gmv;
    gmvChart.update('active');
    
    updateKPIValues(range);
}

function updateKPIValues(range) {
    const multipliers = {
        today: 1,
        week: 7,
        month: 30,
        quarter: 90
    };
    
    const multiplier = multipliers[range];
    
    const baseValues = {
        gmv: 1258.6,
        orders: 8652,
        avgPrice: 145.5
    };
    
    if (range === 'today') {
        animateValue('gmv', baseValues.gmv);
        animateValue('orders', baseValues.orders, true);
        animateValue('avgPrice', baseValues.avgPrice);
    } else if (range === 'week') {
        animateValue('gmv', (baseValues.gmv * 7).toFixed(1));
        animateValue('orders', Math.round(baseValues.orders * 7), true);
        animateValue('avgPrice', baseValues.avgPrice);
    } else if (range === 'month') {
        animateValue('gmv', (baseValues.gmv * 30).toFixed(0));
        animateValue('orders', Math.round(baseValues.orders * 30), true);
        animateValue('avgPrice', baseValues.avgPrice);
    } else if (range === 'quarter') {
        animateValue('gmv', (baseValues.gmv * 90).toFixed(0));
        animateValue('orders', Math.round(baseValues.orders * 90), true);
        animateValue('avgPrice', baseValues.avgPrice);
    }
}

function animateValue(elementId, targetValue, isInteger = false) {
    const element = document.getElementById(elementId);
    const startValue = parseFloat(element.textContent.replace(/,/g, ''));
    const endValue = parseFloat(targetValue);
    const duration = 500;
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        const currentValue = startValue + (endValue - startValue) * easeProgress;
        
        if (isInteger) {
            element.textContent = Math.round(currentValue).toLocaleString();
        } else {
            element.textContent = currentValue.toLocaleString('zh-CN', {
                minimumFractionDigits: 0,
                maximumFractionDigits: 1
            });
        }
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    
    requestAnimationFrame(update);
}

function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            navItems.forEach(n => n.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

function refreshData() {
    const refreshBtn = document.querySelector('.refresh-btn');
    refreshBtn.style.animation = 'spin 1s linear';
    
    setTimeout(() => {
        refreshBtn.style.animation = '';
        updateDateTime();
        
        showNotification('数据已刷新');
    }, 1000);
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(0, 0, 0, 0.7);
        color: white;
        padding: 8px 16px;
        border-radius: 20px;
        font-size: 12px;
        z-index: 1000;
        animation: fadeInOut 2s ease-in-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 2000);
}

const style = document.createElement('style');
style.textContent = `
    @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
    
    @keyframes fadeInOut {
        0% { opacity: 0; transform: translateX(-50%) translateY(-10px); }
        20% { opacity: 1; transform: translateX(-50%) translateY(0); }
        80% { opacity: 1; transform: translateX(-50%) translateY(0); }
        100% { opacity: 0; transform: translateX(-50%) translateY(-10px); }
    }
`;
document.head.appendChild(style);

document.addEventListener('DOMContentLoaded', initApp);

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        console.log('PWA ready');
    });
}
