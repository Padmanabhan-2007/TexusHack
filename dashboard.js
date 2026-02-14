// js/dashboard.js
document.addEventListener('DOMContentLoaded', () => {
    const radarCtx = document.getElementById('performanceChart').getContext('2d');
    
    new Chart(radarCtx, {
        type: 'radar',
        data: {
            labels: ['Speed', 'Strength', 'Endurance', 'Agility', 'Recovery', 'Mental'],
            datasets: [{
                label: 'Athlete Potential',
                data: [95, 80, 90, 85, 70, 88],
                fill: true,
                // Using the Blue/Primary color from your UI Kit
                backgroundColor: 'rgba(59, 130, 246, 0.2)', 
                borderColor: 'rgba(59, 130, 246, 1)',
                pointBackgroundColor: '#fff',
                pointBorderColor: '#3b82f6',
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    angleLines: { color: 'rgba(255,255,255,0.1)' },
                    grid: { color: 'rgba(255,255,255,0.1)' },
                    pointLabels: { 
                        color: '#9ca3af',
                        font: { size: 10 }
                    },
                    ticks: { display: false, count: 5 }
                }
            },
            plugins: {
                legend: { display: false } // Hiding legend makes it look cleaner like a scout card
            }
        }
    });
});