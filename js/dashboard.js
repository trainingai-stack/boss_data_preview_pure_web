document.addEventListener('DOMContentLoaded', function() {
    initTabs();
    initCharts();
    initRefresh();
    initTimeSelector();
});

function initTabs() {
    const tabs = document.querySelectorAll('.tab-item');
    const contents = document.querySelectorAll('.tab-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetTab = this.dataset.tab;
            
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));
            
            this.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });
}

function initCharts() {
    Chart.defaults.color = 'rgba(255, 255, 255, 0.7)';
    Chart.defaults.borderColor = 'rgba(255, 255, 255, 0.1)';

    const gradient1 = createGradient('gmvTrendChart', ['#667eea', '#764ba2']);
    const gradient2 = createGradient('gmvTrendChart', ['#11998e', '#38ef7d']);

    new Chart(document.getElementById('gmvTrendChart'), {
        type: 'line',
        data: {
            labels: ['3/17', '3/20', '3/23', '3/26', '3/29', '4/1', '4/4', '4/7', '4/10', '4/13'],
            datasets: [{
                label: 'GMV (万元)',
                data: [320, 380, 350, 420, 480, 520, 490, 560, 580, 650],
                borderColor: '#667eea',
                backgroundColor: gradient1,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#667eea',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 4
            }, {
                label: '订单量 (万)',
                data: [2.1, 2.5, 2.3, 2.8, 3.2, 3.5, 3.3, 3.8, 3.9, 4.3],
                borderColor: '#38ef7d',
                backgroundColor: gradient2,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#38ef7d',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 4,
                yAxisID: 'y1'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                intersect: false,
                mode: 'index'
            },
            plugins: {
                legend: {
                    position: 'top',
                    labels: { usePointStyle: true, padding: 20 }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: 'rgba(255, 255, 255, 0.05)' }
                },
                y1: {
                    beginAtZero: true,
                    position: 'right',
                    grid: { display: false }
                },
                x: {
                    grid: { display: false }
                }
            }
        }
    });

    new Chart(document.getElementById('categoryChart'), {
        type: 'bar',
        data: {
            labels: ['3C数码', '家用电器', '美妆护肤', '服饰鞋包', '食品生鲜', '母婴用品', '家居家装', '运动户外'],
            datasets: [{
                data: [2850, 1980, 1650, 1520, 1380, 1120, 980, 850],
                backgroundColor: [
                    '#667eea', '#764ba2', '#f093fb', '#f5576c',
                    '#4facfe', '#00f2fe', '#43e97b', '#fa709a'
                ],
                borderRadius: 6,
                borderSkipped: false
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: 'y',
            plugins: {
                legend: { display: false }
            },
            scales: {
                x: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)' }
                },
                y: {
                    grid: { display: false }
                }
            }
        }
    });

    new Chart(document.getElementById('trafficSourceChart'), {
        type: 'doughnut',
        data: {
            labels: ['抖音', '微信', '小红书', '微博', '搜索', '其他'],
            datasets: [{
                data: [28, 22, 18, 12, 12, 8],
                backgroundColor: [
                    '#fe2c55', '#07c160', '#ff2442',
                    '#e6162d', '#4285f4', '#667eea'
                ],
                borderWidth: 0,
                hoverOffset: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '60%',
            plugins: {
                legend: {
                    position: 'right',
                    labels: { usePointStyle: true, padding: 15 }
                }
            }
        }
    });

    new Chart(document.getElementById('marketingChart'), {
        type: 'bar',
        data: {
            labels: ['满减活动', '优惠券', '限时秒杀', '拼团', '直播带货', '会员日'],
            datasets: [{
                label: '投入(万元)',
                data: [85, 120, 65, 45, 180, 50],
                backgroundColor: 'rgba(239, 68, 68, 0.7)',
                borderRadius: 6
            }, {
                label: '产出(万元)',
                data: [520, 720, 390, 260, 1250, 380],
                backgroundColor: 'rgba(16, 185, 129, 0.7)',
                borderRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: { usePointStyle: true, padding: 20 }
                }
            },
            scales: {
                x: {
                    grid: { display: false }
                },
                y: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)' }
                }
            }
        }
    });

    new Chart(document.getElementById('userRfmChart'), {
        type: 'bubble',
        data: {
            datasets: [{
                label: '重要价值用户',
                data: [{ x: 85, y: 80, r: 25 }],
                backgroundColor: 'rgba(16, 185, 129, 0.7)'
            }, {
                label: '重要发展用户',
                data: [{ x: 75, y: 45, r: 20 }],
                backgroundColor: 'rgba(59, 130, 246, 0.7)'
            }, {
                label: '重要保持用户',
                data: [{ x: 40, y: 78, r: 18 }],
                backgroundColor: 'rgba(251, 191, 36, 0.7)'
            }, {
                label: '重要挽留用户',
                data: [{ x: 35, y: 40, r: 15 }],
                backgroundColor: 'rgba(239, 68, 68, 0.7)'
            }, {
                label: '一般价值用户',
                data: [{ x: 60, y: 55, r: 22 }],
                backgroundColor: 'rgba(139, 92, 246, 0.7)'
            }, {
                label: '低价值用户',
                data: [{ x: 20, y: 20, r: 28 }],
                backgroundColor: 'rgba(107, 114, 128, 0.5)'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: { usePointStyle: true, padding: 12, font: { size: 11 } }
                }
            },
            scales: {
                x: {
                    title: { display: true, text: '消费金额分' },
                    grid: { color: 'rgba(255, 255, 255, 0.05)' }
                },
                y: {
                    title: { display: true, text: '消费频次分' },
                    grid: { color: 'rgba(255, 255, 255, 0.05)' }
                }
            }
        }
    });

    new Chart(document.getElementById('userNewOldChart'), {
        type: 'pie',
        data: {
            labels: ['新用户', '老用户'],
            datasets: [{
                data: [35, 65],
                backgroundColor: ['#3b82f6', '#10b981'],
                borderWidth: 0,
                hoverOffset: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { usePointStyle: true, padding: 30 }
                }
            }
        }
    });
}

function createGradient(canvasId, colors) {
    const canvas = document.getElementById(canvasId);
    const ctx = canvas.getContext('2d');
    const gradient = ctx.createLinearGradient(0, 0, 0, 220);
    gradient.addColorStop(0, colors[0] + '40');
    gradient.addColorStop(1, colors[1] + '05');
    return gradient;
}

function initRefresh() {
    const refreshBtn = document.getElementById('refreshBtn');
    refreshBtn.addEventListener('click', function() {
        this.style.transform = 'rotate(360deg)';
        setTimeout(() => {
            this.style.transform = '';
            animateNumbers();
        }, 500);
    });
}

function initTimeSelector() {
    const timeRange = document.getElementById('timeRange');
    timeRange.addEventListener('change', function() {
        animateNumbers();
    });
}

function animateNumbers() {
    const kpiValues = {
        gmv: ['¥11,256.9万', '¥12,856.9万', '¥13,456.9万', '¥14,156.9万'],
        orders: ['75.4万', '86.4万', '92.4万', '98.4万'],
        users: ['298.5万', '328.5万', '356.5万', '385.5万'],
        atv: ['¥142.5', '¥148.8', '¥153.2', '¥158.6']
    };
    
    const rangeIndex = document.getElementById('timeRange').selectedIndex;
    
    Object.keys(kpiValues).forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.style.opacity = '0.5';
            setTimeout(() => {
                el.textContent = kpiValues[id][rangeIndex];
                el.style.opacity = '1';
            }, 300);
        }
    });
}

function createParticles() {
    const container = document.querySelector('.app-container');
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            width: 4px;
            height: 4px;
            background: rgba(102, 126, 234, 0.3);
            border-radius: 50%;
            pointer-events: none;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float ${3 + Math.random() * 4}s ease-in-out infinite;
            z-index: 0;
        `;
        container.appendChild(particle);
    }
}

const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0%, 100% { transform: translateY(0) translateX(0); }
        50% { transform: translateY(-20px) translateX(10px); }
    }
`;
document.head.appendChild(style);
