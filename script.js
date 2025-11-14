document.addEventListener('DOMContentLoaded', () => {

    const magneticBtns = document.querySelectorAll('.magnetic-btn');

    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0, 0)';
        });
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animated-block').forEach(block => {
        observer.observe(block);
    });
    
    function drawChart() {
        const chartArea = document.getElementById('mainChart');
        if (!chartArea) return;

        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute('width', '100%');
        svg.setAttribute('height', '150');
        svg.setAttribute('viewBox', '0 0 400 150');
        svg.setAttribute('preserveAspectRatio', 'none');
        
        const heights = [30, 45, 20, 50, 60, 35, 70, 40, 55, 65];
        const barWidth = 30;
        const gap = 10;
        let x = 10;

        heights.forEach((h, index) => {
            const barHeight = h * 1.5; 
            const y = 150 - barHeight;

            const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
            rect.setAttribute('x', x);
            rect.setAttribute('y', y);
            rect.setAttribute('width', barWidth);
            rect.setAttribute('height', barHeight);
            rect.setAttribute('rx', '5');
            rect.setAttribute('fill', '#9D4EDD');

            rect.style.transition = 'height 1s ease-out 0.5s';
            rect.style.height = '0';
            
            svg.appendChild(rect);
            x += barWidth + gap;
        });

        chartArea.appendChild(svg);
        
        setTimeout(() => {
            svg.querySelectorAll('rect').forEach(rect => {
                rect.style.height = rect.getAttribute('height') + 'px';
            });
        }, 100);
    }
    
    drawChart();
});

document.addEventListener('DOMContentLoaded', () => {

    const sidebar = document.querySelector('.sidebar');
    const burgerBtn = document.querySelector('.burger-menu-btn');

    const icon = burgerBtn.querySelector('i');
    icon.classList.remove('fa-bars');
    icon.classList.add('fa-bars'); 

    burgerBtn.addEventListener('click', () => {
        const isOpen = sidebar.classList.toggle('is-open');
        
        icon.classList.toggle('fa-bars', !isOpen);
        icon.classList.toggle('fa-times', isOpen);
    });

    sidebar.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('is-open');
                icon.classList.add('fa-bars');
                icon.classList.remove('fa-times');
            }
        });
    });

    const magneticBtns = document.querySelectorAll('.magnetic-btn');

    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0, 0)';
        });
    });
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                if (entry.target.classList.contains('card-chart')) {
                    animateChartBars(entry.target);
                }
                obs.unobserve(entry.target); 
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animated-block').forEach(block => {
        observer.observe(block);
    });
    
    function drawChart(chartElement) {
        if (!chartElement) return;

        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute('width', '100%');
        svg.setAttribute('height', '150');
        svg.setAttribute('viewBox', '0 0 400 150');
        svg.setAttribute('preserveAspectRatio', 'none');
        
        const heights = [30, 45, 20, 50, 60, 35, 70, 40, 55, 65];
        const barWidth = 30;
        const gap = 10;
        let x = 10;

        heights.forEach((h, index) => {
            const initialHeight = 1; 
            const targetHeight = h * 1.5;
            const y = 150 - targetHeight;

            const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
            rect.setAttribute('x', x);
            rect.setAttribute('y', 150 - initialHeight);
            rect.setAttribute('width', barWidth);
            rect.setAttribute('height', initialHeight);
            rect.setAttribute('data-target-height', targetHeight); 
            rect.setAttribute('data-target-y', 150 - targetHeight);
            rect.setAttribute('rx', '5');
            rect.setAttribute('fill', '#9D4EDD');
            rect.classList.add('chart-bar-animated');
            rect.style.transitionDelay = `${index * 0.05}s`; 

            svg.appendChild(rect);
            x += barWidth + gap;
        });

        chartElement.appendChild(svg);
    }
    
    function animateChartBars(cardChart) {
        const bars = cardChart.querySelectorAll('.chart-bar-animated');
        if (!bars.length) return;

        bars.forEach(bar => {
            const targetHeight = bar.getAttribute('data-target-height');
            const targetY = bar.getAttribute('data-target-y');
            bar.setAttribute('height', targetHeight);
            bar.setAttribute('y', targetY);
        });
    }
    const mainChartArea = document.getElementById('mainChart');
    if (mainChartArea) {
        drawChart(mainChartArea);
    }
});

function drawThinLineChart(chartElement) {
    if (!chartElement) return;

    chartElement.innerHTML = ''; 

    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute('width', '100%');
    svg.setAttribute('height', '150');
    svg.setAttribute('viewBox', '0 0 400 150');
    svg.setAttribute('preserveAspectRatio', 'none');

    const dataPoints = [20, 35, 10, 50, 65, 30, 80, 45, 60, 75];
    const totalPoints = dataPoints.length;
    const padding = 20;
    const chartWidth = 400 - padding * 2;
    const pointInterval = chartWidth / (totalPoints - 1);
    const scaleFactor = 1.5; 

    for (let i = 0; i < totalPoints - 1; i++) {
        const x1 = padding + i * pointInterval;
        const targetY1 = 150 - (dataPoints[i] * scaleFactor);
        
        const x2 = padding + (i + 1) * pointInterval;
        const targetY2 = 150 - (dataPoints[i + 1] * scaleFactor);
        
        const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        
        line.setAttribute('x1', x1);
        line.setAttribute('x2', x2);
        line.setAttribute('y1', 150);
        line.setAttribute('y2', 150);
        
        line.setAttribute('data-target-y1', targetY1);
        line.setAttribute('data-target-y2', targetY2);

        line.setAttribute('stroke', 'var(--cyber-pink)');
        line.setAttribute('stroke-width', '4');
        line.classList.add('chart-line-animated');
        line.style.transitionDelay = `${i * 0.1}s`;

        svg.appendChild(line);
    }

    chartElement.appendChild(svg);
}

function animateChartLines(cardChart) {
    const lines = cardChart.querySelectorAll('.chart-line-animated');
    if (!lines.length) return;

    lines.forEach(line => {
        const targetY1 = line.getAttribute('data-target-y1');
        const targetY2 = line.getAttribute('data-target-y2');
        line.setAttribute('y1', targetY1);
        line.setAttribute('y2', targetY2);
    });
}

const chartObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            if (entry.target.classList.contains('card-chart')) {
                animateChartLines(entry.target);
            }
            obs.unobserve(entry.target); 
        }
    });
}, { threshold: 0.1 }); 

document.querySelectorAll('.animated-block').forEach(block => {
    chartObserver.observe(block);
});

const mainChartArea = document.getElementById('mainChart');
if (mainChartArea) {
    drawThinLineChart(mainChartArea);
}

document.addEventListener('DOMContentLoaded', () => {

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                if (entry.target.classList.contains('card-chart')) {
                    animateBarChart(entry.target);
                }
                obs.unobserve(entry.target); 
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animated-block').forEach(block => {
        observer.observe(block);
    });
    
    document.querySelectorAll('.glass-card').forEach(card => {
        card.classList.add('hover-scale-animation');
    });

    function drawBarChart(cardChartElement) {
        let chartSvgContainer = cardChartElement.querySelector('.chart-svg-container');
        if (!chartSvgContainer) {
            chartSvgContainer = document.createElement('div');
            chartSvgContainer.classList.add('chart-svg-container');
            cardChartElement.querySelector('.system-settings').after(chartSvgContainer);
        }
        chartSvgContainer.innerHTML = ''; 

        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute('width', '100%');
        svg.setAttribute('height', '100%');
        svg.setAttribute('viewBox', '0 0 400 150');
        svg.setAttribute('preserveAspectRatio', 'none');
        svg.classList.add('chart-svg');

        const data = [
            { label: 'M', value1: 60, value2: 110 },
            { label: 'J', value1: 80, value2: 120 },
            { label: 'A', value1: 50, value2: 75 },
            { label: 'C', value1: 40, value2: 90 },
            { label: '1', value1: 30, value2: 125 },
            { label: '9', value1: 60, value2: 105 },
            { label: '10', value1: 15, value2: 95 },
            { label: '20', value1: 45, value2: 85 }
        ];

        const chartHeight = 140;
        const chartYOffset = 10;
        const barWidth = 12;
        const barGap = 4;
        const groupGap = 20;
        const totalBarWidth = barWidth * 2 + barGap;
        
        const totalGraphWidth = data.length * totalBarWidth + (data.length - 1) * groupGap;
        const startX = (400 - totalGraphWidth) / 2 + 5;

        const yAxisValues = [0, 20, 60, 100, 140];
        yAxisValues.forEach(labelValue => {
            const yPos = chartHeight - labelValue + chartYOffset;
            
            const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
            line.setAttribute('x1', 0);
            line.setAttribute('y1', yPos);
            line.setAttribute('x2', 400);
            line.setAttribute('y2', yPos);
            line.classList.add('chart-grid-line');
            svg.appendChild(line);

            const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
            text.setAttribute('x', 5);
            text.setAttribute('y', yPos - 3);
            text.classList.add('chart-axis-label');
            text.textContent = labelValue;
            svg.appendChild(text);
        });

        data.forEach((item, index) => {
            let currentX = startX + index * (totalBarWidth + groupGap);

            const bar1 = document.createElementNS("http://www.w3.org/2000/svg", "rect");
            bar1.setAttribute('x', currentX);
            bar1.setAttribute('y', chartHeight - item.value1 + chartYOffset);
            bar1.setAttribute('width', barWidth);
            bar1.setAttribute('height', item.value1);
            bar1.setAttribute('fill', 'var(--chart-bar-color-primary)');
            bar1.setAttribute('rx', '3');
            bar1.classList.add('chart-bar-animated');
            bar1.style.transitionDelay = `${index * 0.1}s`; 
            svg.appendChild(bar1);

            const bar2 = document.createElementNS("http://www.w3.org/2000/svg", "rect");
            bar2.setAttribute('x', currentX + barWidth + barGap);
            bar2.setAttribute('y', chartHeight - item.value2 + chartYOffset);
            bar2.setAttribute('width', barWidth);
            bar2.setAttribute('height', item.value2);
            bar2.setAttribute('fill', 'var(--chart-bar-color-secondary)');
            bar2.setAttribute('rx', '3');
            bar2.classList.add('chart-bar-animated');
            bar2.style.transitionDelay = `${index * 0.1 + 0.05}s`; 
            svg.appendChild(bar2);

            const labelX = document.createElementNS("http://www.w3.org/2000/svg", "text");
            labelX.setAttribute('x', currentX + totalBarWidth / 2);
            labelX.setAttribute('y', chartHeight + chartYOffset + 15);
            labelX.classList.add('x-axis-label');
            labelX.textContent = item.label;
            svg.appendChild(labelX);
        });

        chartSvgContainer.appendChild(svg);
    }
    
    function animateBarChart(cardChartElement) {
        const svgElement = cardChartElement.querySelector('.chart-svg');
        if (svgElement) {
            svgElement.classList.add('is-animated');
        }
    }

    const mainChartContainer = document.getElementById('mainChart');
    if (mainChartContainer) {
        drawBarChart(mainChartContainer);
    }
});