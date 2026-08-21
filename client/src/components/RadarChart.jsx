import { Radar } from 'react-chartjs-2';
import { Chart as ChartJS, RadialLinearScale, PointElement, LineElement, Filler, Tooltip } from 'chart.js';

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip);

function RadarChart({ sensorData }) {
  const data = {
    labels: ['Gas', 'Temp', 'Humidity', 'Sound'],
    datasets: [{
      data: [
        Math.min(100, Math.round((sensorData.gas / 2000) * 100)),
        Math.min(100, Math.round((sensorData.temp / 50) * 100)),
        Math.min(100, Math.round(sensorData.humidity)),
        Math.min(100, Math.round((sensorData.sound / 3000) * 100))
      ],
      borderColor: '#1D9E75', borderWidth: 2,
      backgroundColor: 'rgba(29,158,117,0.12)',
      pointBackgroundColor: ['#378ADD', '#D85A30', '#1D9E75', '#EF9F27'],
      pointRadius: 4
    }]
  };

  const options = {
    responsive: true, maintainAspectRatio: false, animation: false,
    plugins: { legend: { display: false } },
    scales: {
      r: {
        min: 0, max: 100,
        ticks: { stepSize: 25, font: { size: 10 }, color: '#888', backdropColor: 'transparent' },
        grid: { color: '#e5e7eb' },
        pointLabels: { font: { size: 11 }, color: '#555' }
      }
    }
  };

  return <Radar data={data} options={options} />;
}

export default RadarChart;