// 电商管理驾驶舱 - 交互逻辑

// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    initCharts();
    initInteractions();
    startRealtimeUpdates();
});

// 初始化图表
function initCharts() {
    initFunnelChart();
    initGMVChart();
    initCategoryChart();
    initUserChart();
    initChannelChart();
}

// 流量转化漏斗图
function initFunnelChart() {
    const chartDom = document.getElementById('funnelChart');
    if (!chartDom) return;
    
    const myChart = echarts.init(chartDom);
    const option = {
        tooltip: {
            trigger: 'item',
            formatter: '{b}: {c}人 ({d}%)'
        },
        series: [
            {
                name: '转化漏斗',
                type: 'funnel',
                left: '10%',
                top: 10,
                bottom: 10,
                width: '80%',
                min: 0,
                max: 100000,
                minSize: '0%',
                maxSize: '100%',
                sort: 'descending',
                gap: 2,
                label: {
                    show: true,
                    position: 'inside',
                    formatter: '{b}\n{c}',
                    fontSize: 11,
                    color: '#fff'
                },
                labelLine: {
                    length: 10,
                    lineStyle: {
                        width: 1,
                        type: 'solid'
                    }
                },
                itemStyle: {
                    borderColor: '#fff',
                    borderWidth: 1
                },
                emphasis: {
                    label: {
                        fontSize: 12
                    }
                },
                data: [
                    { value: 100000, name: '访问', itemStyle: { color: '#5470c6' } },
                    { value: 68500, name: '浏览', itemStyle: { color: '#91cc75' } },
                    { value: 22300, name: '加购', itemStyle: { color: '#fac858' } },
                    { value: 8630, name: '下单', itemStyle: { color: '#ee6666' } },
                    { value: 7960, name: '支付', itemStyle: { color: '#73c0de' } }
                ]
            }
        ]
    };
    
    myChart.setOption(option);
    
    // 响应式
    window.addEventListener('resize', () => myChart.resize());
}

// GMV趋势图
function initGMVChart() {
    const chartDom = document.getElementById('gmvChart');
    if (!chartDom) return;
    
    const myChart = echarts.init(chartDom);
    
    const days = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
    const gmvData = [320, 332, 301, 334, 390, 450, 420];
    const orderData = [120, 132, 101, 134, 90, 230, 210];
    
    const option = {
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow'
            }
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            top: '10%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            data: days,
            axisLine: {
                lineStyle: {
                    color: '#e2e8f0'
                }
            },
            axisLabel: {
                color: '#64748b',
                fontSize: 11
            }
        },
        yAxis: {
            type: 'value',
            axisLine: {
                show: false
            },
            axisTick: {
                show: false
            },
            axisLabel: {
                color: '#64748b',
                fontSize: 11
            },
            splitLine: {
                lineStyle: {
                    color: '#f1f5f9'
                }
            }
        },
        series: [
            {
                name: 'GMV(万元)',
                type: 'line',
                smooth: true,
                data: gmvData,
                lineStyle: {
                    color: '#667eea',
                    width: 3
                },
                itemStyle: {
                    color: '#667eea'
                },
                areaStyle: {
                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                        { offset: 0, color: 'rgba(102, 126, 234, 0.3)' },
                        { offset: 1, color: 'rgba(102, 126, 234, 0.05)' }
                    ])
                },
                symbol: 'circle',
                symbolSize: 6
            }
        ]
    };
    
    myChart.setOption(option);
    
    // 切换Tab功能
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            tabBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const tab = this.dataset.tab;
            if (tab === 'gmv') {
                myChart.setOption({
                    series: [{
                        name: 'GMV(万元)',
                        data: gmvData,
                        lineStyle: { color: '#667eea' },
                        itemStyle: { color: '#667eea' },
                        areaStyle: {
                            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                                { offset: 0, color: 'rgba(102, 126, 234, 0.3)' },
                                { offset: 1, color: 'rgba(102, 126, 234, 0.05)' }
                            ])
                        }
                    }]
                });
            } else {
                myChart.setOption({
                    series: [{
                        name: '订单数',
                        data: orderData,
                        lineStyle: { color: '#10b981' },
                        itemStyle: { color: '#10b981' },
                        areaStyle: {
                            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                                { offset: 0, color: 'rgba(16, 185, 129, 0.3)' },
                                { offset: 1, color: 'rgba(16, 185, 129, 0.05)' }
                            ])
                        }
                    }]
                });
            }
        });
    });
    
    window.addEventListener('resize', () => myChart.resize());
}

// 品类销售占比图
function initCategoryChart() {
    const chartDom = document.getElementById('categoryChart');
    if (!chartDom) return;
    
    const myChart = echarts.init(chartDom);
    const option = {
        tooltip: {
            trigger: 'item',
            formatter: '{b}: {c}%'
        },
        series: [
            {
                name: '品类占比',
                type: 'pie',
                radius: ['40%', '70%'],
                center: ['50%', '50%'],
                avoidLabelOverlap: false,
                itemStyle: {
                    borderRadius: 6,
                    borderColor: '#fff',
                    borderWidth: 2
                },
                label: {
                    show: false
                },
                emphasis: {
                    label: {
                        show: true,
                        fontSize: 12,
                        fontWeight: 'bold'
                    }
                },
                labelLine: {
                    show: false
                },
                data: [
                    { value: 32.5, name: '数码电器', itemStyle: { color: '#5470c6' } },
                    { value: 24.8, name: '服装服饰', itemStyle: { color: '#91cc75' } },
                    { value: 18.3, name: '美妆护肤', itemStyle: { color: '#fac858' } },
                    { value: 15.2, name: '家居生活', itemStyle: { color: '#ee6666' } },
                    { value: 9.2, name: '食品饮料', itemStyle: { color: '#73c0de' } }
                ]
            }
        ]
    };
    
    myChart.setOption(option);
    window.addEventListener('resize', () => myChart.resize());
}

// 用户分析图
function initUserChart() {
    const chartDom = document.getElementById('userChart');
    if (!chartDom) return;
    
    const myChart = echarts.init(chartDom);
    
    const days = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
    const newUserData = [820, 932, 901, 934, 1290, 1330, 1320];
    const activeUserData = [2200, 2432, 2201, 2534, 2890, 3130, 3020];
    const retentionData = [35, 38, 40, 42, 41, 43, 42.6];
    
    let currentData = newUserData;
    let currentName = '新增用户';
    let currentColor = '#667eea';
    
    const option = {
        tooltip: {
            trigger: 'axis'
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            top: '10%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            data: days,
            axisLine: {
                lineStyle: { color: '#e2e8f0' }
            },
            axisLabel: {
                color: '#64748b',
                fontSize: 10
            }
        },
        yAxis: {
            type: 'value',
            axisLine: { show: false },
            axisTick: { show: false },
            axisLabel: {
                color: '#64748b',
                fontSize: 10
            },
            splitLine: {
                lineStyle: { color: '#f1f5f9' }
            }
        },
        series: [{
            name: currentName,
            type: 'bar',
            data: currentData,
            itemStyle: {
                color: currentColor,
                borderRadius: [4, 4, 0, 0]
            },
            barWidth: '60%'
        }]
    };
    
    myChart.setOption(option);
    
    // 用户Tab切换
    const userTabs = document.querySelectorAll('.user-tab');
    userTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            userTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            const tabType = this.dataset.tab;
            let newData, newName, newColor;
            
            switch(tabType) {
                case 'new':
                    newData = newUserData;
                    newName = '新增用户';
                    newColor = '#667eea';
                    break;
                case 'active':
                    newData = activeUserData;
                    newName = '活跃用户';
                    newColor = '#10b981';
                    break;
                case 'retention':
                    newData = retentionData;
                    newName = '留存率(%)';
                    newColor = '#f59e0b';
                    break;
            }
            
            myChart.setOption({
                series: [{
                    name: newName,
                    data: newData,
                    itemStyle: { color: newColor }
                }]
            });
        });
    });
    
    window.addEventListener('resize', () => myChart.resize());
}

// 渠道来源图
function initChannelChart() {
    const chartDom = document.getElementById('channelChart');
    if (!chartDom) return;
    
    const myChart = echarts.init(chartDom);
    const option = {
        tooltip: {
            trigger: 'item',
            formatter: '{b}: {c}%'
        },
        series: [
            {
                name: '渠道来源',
                type: 'pie',
                radius: '65%',
                center: ['50%', '50%'],
                roseType: 'radius',
                itemStyle: {
                    borderRadius: 4
                },
                label: {
                    show: true,
                    fontSize: 11,
                    formatter: '{b}\n{c}%'
                },
                data: [
                    { value: 35, name: '搜索推广', itemStyle: { color: '#5470c6' } },
                    { value: 28, name: '社交媒体', itemStyle: { color: '#91cc75' } },
                    { value: 22, name: '直接访问', itemStyle: { color: '#fac858' } },
                    { value: 15, name: '邮件营销', itemStyle: { color: '#ee6666' } }
                ]
            }
        ]
    };
    
    myChart.setOption(option);
    window.addEventListener('resize', () => myChart.resize());
}

// 初始化交互
function initInteractions() {
    // 时间选择器
    const timeRange = document.getElementById('timeRange');
    if (timeRange) {
        timeRange.addEventListener('change', function() {
            // 模拟数据刷新
            refreshData(this.value);
        });
    }
    
    // 底部导航
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            navItems.forEach(n => n.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// 实时数据更新
function startRealtimeUpdates() {
    // 模拟实时数据变化
    setInterval(() => {
        updateRealtimeData();
    }, 5000);
}

// 更新实时数据
function updateRealtimeData() {
    const onlineVisitors = document.getElementById('onlineVisitors');
    const cartUsers = document.getElementById('cartUsers');
    const orderUsers = document.getElementById('orderUsers');
    const todayGMV = document.getElementById('todayGMV');
    
    if (onlineVisitors) {
        const currentVisitors = parseInt(onlineVisitors.textContent.replace(',', ''));
        const change = Math.floor(Math.random() * 100) - 50;
        const newValue = Math.max(3000, currentVisitors + change);
        onlineVisitors.textContent = newValue.toLocaleString();
    }
    
    if (cartUsers) {
        const currentCart = parseInt(cartUsers.textContent.replace(',', ''));
        const change = Math.floor(Math.random() * 30) - 15;
        const newValue = Math.max(1000, currentCart + change);
        cartUsers.textContent = newValue.toLocaleString();
    }
    
    if (orderUsers) {
        const currentOrders = parseInt(orderUsers.textContent.replace(',', ''));
        const change = Math.floor(Math.random() * 20) - 5;
        const newValue = Math.max(400, currentOrders + change);
        orderUsers.textContent = newValue.toLocaleString();
    }
}

// 刷新数据（根据时间范围）
function refreshData(timeRange) {
    // 模拟不同时间范围的数据变化
    const kpiValues = document.querySelectorAll('.kpi-value');
    
    // 添加加载动画效果
    kpiValues.forEach(el => {
        el.style.opacity = '0.5';
    });
    
    setTimeout(() => {
        // 这里可以根据timeRange加载不同的数据
        kpiValues.forEach(el => {
            el.style.opacity = '1';
        });
    }, 300);
}

// 数字动画效果
function animateNumber(element, start, end, duration) {
    const range = end - start;
    const minTimer = 50;
    let stepTime = Math.abs(Math.floor(duration / range));
    stepTime = Math.max(stepTime, minTimer);
    
    let startTime = new Date().getTime();
    let endTime = startTime + duration;
    let timer;
    
    function run() {
        let now = new Date().getTime();
        let remaining = Math.max((endTime - now) / duration, 0);
        let value = Math.round(end - (remaining * range));
        element.textContent = value.toLocaleString();
        if (value == end) {
            clearInterval(timer);
        }
    }
    
    timer = setInterval(run, stepTime);
    run();
}

// 页面可见性变化处理
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // 页面不可见时暂停某些动画或更新
    } else {
        // 页面可见时恢复
    }
});

// 触摸滑动支持（用于图表区域）
let touchStartX = 0;
let touchEndX = 0;

const chartSections = document.querySelectorAll('.chart-section');
chartSections.forEach(section => {
    section.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    }, false);
    
    section.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, false);
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // 向左滑动
            console.log('Swiped left');
        } else {
            // 向右滑动
            console.log('Swiped right');
        }
    }
}
