import { useState, useEffect } from 'react';
import SensorCard from '../components/SensorCard';
import LiveGraph from '../components/LiveGraph';
import RadarChart from '../components/RadarChart';
import OutputControls from '../components/OutputControls';
import Thresholds from '../components/Thresholds';
import ActivityLog from '../components/ActivityLog';
import AlertBanner from '../components/AlertBanner';

const LABELS = {
  gas:'Gas (MQ2)',
  temp:'Temperature',
  humidity:'Humidity',
  sound:'Sound',
  flame:'Flame',
  motion:'Motion'
};

const UNITS = {
  gas:'ADC',
  temp:'°C',
  humidity:'%',
  sound:'ADC',
  flame:'Digital',
  motion:'Digital'
};

function Dashboard({ mode, sensorData, historyData }) {

  const [selSensor, setSelSensor] = useState('gas');
  const [graphRange, setGraphRange] = useState(30);

  const [outputs, setOutputs] = useState({
    relay:false,
    buzzer:false,
    light:false,
    fan:false
  });

  const [thresholds, setThresholds] = useState({
    gas:1000,
    sound:2000,
    temp:35
  });

  const [logs, setLogs] = useState([
    { time:'--:--', type:'OK', msg:'System online.' }
  ]);

  useEffect(() => {

    const alerts = [];

    if (sensorData.gas > thresholds.gas)
      alerts.push(`Gas: ${Math.round(sensorData.gas)}`);

    if (sensorData.temp > thresholds.temp)
      alerts.push(`Temp: ${Math.round(sensorData.temp)}°C`);

    if (sensorData.flame)
      alerts.push('Flame detected!');

    alerts.forEach(msg => {

      const time = new Date().toTimeString().slice(0,5);

      setLogs(prev => [
        { time, type:'ALERT', msg },
        ...prev
      ].slice(0,30));

    });

  }, [sensorData]);

  useEffect(() => {

    if (mode === 'auto') {

      setOutputs(prev => ({
        ...prev,
        relay: sensorData.gas > thresholds.gas,
        buzzer:
          sensorData.gas > thresholds.gas ||
          sensorData.flame ||
          sensorData.temp > thresholds.temp
      }));

    }

  }, [mode, sensorData, thresholds]);

  const thrVal =
    selSensor==='gas'
      ? thresholds.gas
      : selSensor==='sound'
      ? thresholds.sound
      : selSensor==='temp'
      ? thresholds.temp
      : null;

  const sensors = [
    {
      id:'gas',
      value:sensorData.gas,
      pct:(sensorData.gas/2000)*100,
      isAlert:sensorData.gas>thresholds.gas
    },
    {
      id:'temp',
      value:sensorData.temp,
      pct:(sensorData.temp/50)*100,
      isAlert:sensorData.temp>thresholds.temp
    },
    {
      id:'humidity',
      value:sensorData.humidity,
      pct:sensorData.humidity,
      isAlert:false
    },
    {
      id:'sound',
      value:sensorData.sound,
      pct:(sensorData.sound/3000)*100,
      isAlert:sensorData.sound>thresholds.sound
    },
    {
      id:'flame',
      value:sensorData.flame ? 'FIRE!' : 'NO FIRE',
      isAlert:sensorData.flame
    },
    {
      id:'motion',
      value:sensorData.motion ? 'DETECTED' : 'NONE',
      isAlert:sensorData.motion
    }
  ];

  return (

    <div style={{
      padding:'16px',
      maxWidth:'1200px',
      margin:'0 auto'
    }}>

      <AlertBanner
        sensorData={sensorData}
        thresholds={thresholds}
      />

      <div style={{
        display:'grid',
        gridTemplateColumns:'repeat(auto-fit,minmax(150px,1fr))',
        gap:'10px',
        marginBottom:'14px'
      }}>

        {sensors.map(s => (

          <SensorCard
            key={s.id}
            label={LABELS[s.id]}
            value={s.value}
            unit={UNITS[s.id]}
            pct={s.pct}
            isAlert={s.isAlert}
            selected={selSensor===s.id}
            onClick={() => setSelSensor(s.id)}
          />

        ))}

      </div>

      <div style={{
        background:'#fff',
        border:'1px solid #e5e7eb',
        borderRadius:'12px',
        padding:'14px',
        marginBottom:'14px'
      }}>

        <div style={{
          display:'flex',
          alignItems:'center',
          justifyContent:'space-between',
          marginBottom:'10px'
        }}>

          <span style={{
            fontSize:'13px',
            fontWeight:'600',
            color:'#111'
          }}>
            📈 {LABELS[selSensor]} — Live History
          </span>

        </div>

        <div style={{ height:'200px' }}>

          <LiveGraph
            selectedSensor={selSensor}
            historyData={historyData}
            threshold={thrVal}
            range={graphRange}
          />

        </div>

      </div>

      <div style={{
        display:'grid',
        gridTemplateColumns:'1fr 1fr',
        gap:'12px',
        marginBottom:'14px'
      }}>

        <div style={{
          background:'#fff',
          border:'1px solid #e5e7eb',
          borderRadius:'12px',
          padding:'14px'
        }}>

          <div style={{
            fontSize:'12px',
            fontWeight:'600',
            color:'#888',
            marginBottom:'8px'
          }}>
            📡 Radar View
          </div>

          <div style={{ height:'180px' }}>
            <RadarChart sensorData={sensorData} />
          </div>

        </div>

        <OutputControls
          outputs={outputs}
          setOutputs={setOutputs}
          mode={mode}
        />

      </div>

      <div style={{
        display:'grid',
        gridTemplateColumns:'1fr 1fr',
        gap:'12px'
      }}>

        <Thresholds
          thresholds={thresholds}
          setThresholds={setThresholds}
          mode={mode}
        />

        <ActivityLog logs={logs} />

      </div>

    </div>

  );

}

export default Dashboard;