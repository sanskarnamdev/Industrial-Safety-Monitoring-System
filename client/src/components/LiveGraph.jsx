import { Line } from 'react-chartjs-2';

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip
);

const COLORS = {
  gas:'#378ADD',
  temp:'#D85A30',
  humidity:'#1D9E75',
  sound:'#EF9F27'
};

function LiveGraph({
  selectedSensor,
  historyData,
  threshold,
  range
}) {

  const pts = historyData.slice(-range);

  const labels = pts.map(d =>
    new Date(d.createdAt).toLocaleTimeString()
  );

  const values = pts.map(d =>
    Math.round(d[selectedSensor] || 0)
  );

  const col =
    COLORS[selectedSensor] || '#1D9E75';

  const data = {
    labels,
    datasets: [
      {
        label:selectedSensor,
        data:values,
        borderColor:col,
        borderWidth:2,
        pointRadius:0,
        tension:0.4,
        fill:false
      },

      ...(threshold !== null
        ? [{
            label:'Threshold',
            data:values.map(() => threshold),
            borderColor:'#D85A30',
            borderWidth:1.5,
            borderDash:[5,4],
            pointRadius:0,
            fill:false
          }]
        : [])
    ]
  };

  const options = {
    responsive:true,
    maintainAspectRatio:false,
    animation:false,

    plugins:{
      legend:{ display:false }
    },

    scales:{
      x:{
        ticks:{
          maxTicksLimit:8,
          font:{ size:11 },
          color:'#888'
        },
        grid:{ color:'#f3f4f6' }
      },

      y:{
        ticks:{
          font:{ size:11 },
          color:'#888'
        },
        grid:{ color:'#f3f4f6' }
      }
    }
  };

  return (
    <Line
      data={data}
      options={options}
    />
  );

}

export default LiveGraph;