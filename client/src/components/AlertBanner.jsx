function AlertBanner({ sensorData, thresholds }) {

  const msgs = [];

  if (sensorData.gas > thresholds.gas)
    msgs.push('Gas level high');

  if (sensorData.temp > thresholds.temp)
    msgs.push('Temperature high');

  if (sensorData.sound > thresholds.sound)
    msgs.push('Loud sound detected');

  if (sensorData.flame)
    msgs.push('Flame detected!');

  if (sensorData.motion)
    msgs.push('Motion detected');

  if (msgs.length === 0)
    return null;

  return (

    <div style={{
      background:'#FAECE7',
      border:'1px solid #F0997B',
      borderLeft:'4px solid #D85A30',
      borderRadius:'8px',
      padding:'10px 16px',
      display:'flex',
      alignItems:'center',
      gap:'10px',
      marginBottom:'16px',
      fontSize:'13px',
      color:'#993C1D'
    }}>

      <span style={{ fontSize:'18px' }}>
        ⚠️
      </span>

      <strong>
        {msgs.join(' · ')}
      </strong>

    </div>

  );

}

export default AlertBanner;