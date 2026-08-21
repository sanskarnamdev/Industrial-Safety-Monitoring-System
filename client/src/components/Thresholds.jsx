function Thresholds({ thresholds, setThresholds, mode }) {
  const locked = mode !== 'admin';
  const items = [
    { key: 'gas', label: 'Gas limit', min: 500, max: 2000, step: 50, unit: '' },
    { key: 'sound', label: 'Sound limit', min: 500, max: 3000, step: 100, unit: '' },
    { key: 'temp', label: 'Temp limit', min: 20, max: 60, step: 1, unit: '°C' }
  ];

  return (
    <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: '12px', padding: '14px' }}>
      <div style={{ fontSize: '12px', fontWeight: '600', color: '#888', marginBottom: '12px' }}>🎚 Alert Thresholds</div>
      {items.map(item => (
        <div key={item.key} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '5px 0', fontSize: '12px' }}>
          <label style={{ color: '#555', flex: 1 }}>{item.label}</label>
          <input type="range" min={item.min} max={item.max} step={item.step}
            value={thresholds[item.key]}
            onChange={e => !locked && setThresholds(prev => ({ ...prev, [item.key]: parseFloat(e.target.value) }))}
            disabled={locked} style={{ flex: 1.5 }}
          />
          <span style={{ fontWeight: '600', minWidth: '48px', textAlign: 'right', color: '#111' }}>
            {thresholds[item.key]}{item.unit}
          </span>
        </div>
      ))}
      {locked && <div style={{ fontSize: '11px', color: '#aaa', marginTop: '8px' }}>🔒 Locked in {mode} mode</div>}
    </div>
  );
}

export default Thresholds;