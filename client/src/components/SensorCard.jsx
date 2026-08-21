function SensorCard({ label, value, unit, pct, isAlert, selected, onClick }) {
  return (
    <div onClick={onClick} style={{
      background: isAlert ? '#FAECE7' : '#fff',
      border: selected ? '2px solid #1D9E75' : isAlert ? '1px solid #F0997B' : '1px solid #e5e7eb',
      borderRadius: '12px', padding: '14px', cursor: 'pointer', transition: 'all .2s'
    }}>
      <div style={{ fontSize: '11px', color: '#888', fontWeight: '600',
        textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: '6px' }}>
        {label}
      </div>
      <div style={{ fontSize: '26px', fontWeight: '700',
        color: isAlert ? '#D85A30' : '#111', lineHeight: 1 }}>
        {typeof value === 'number' ? Math.round(value) : value}
      </div>
      <div style={{ fontSize: '12px', color: '#888', marginBottom: '8px' }}>{unit}</div>
      {pct !== undefined && (
        <div style={{ height: '4px', background: '#f3f4f6', borderRadius: '2px', overflow: 'hidden', marginBottom: '8px' }}>
          <div style={{
            height: '100%', width: `${Math.min(100, pct)}%`,
            background: pct > 90 ? '#D85A30' : pct > 70 ? '#EF9F27' : '#1D9E75',
            borderRadius: '2px', transition: 'width .4s'
          }} />
        </div>
      )}
      <span style={{
        display: 'inline-flex', alignItems: 'center', gap: '4px',
        fontSize: '11px', fontWeight: '600', padding: '2px 8px', borderRadius: '20px',
        background: isAlert ? '#FAECE7' : '#E1F5EE',
        color: isAlert ? '#993C1D' : '#0F6E56'
      }}>
        <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'currentColor' }} />
        {isAlert ? 'Alert' : 'Normal'}
      </span>
    </div>
  );
}

export default SensorCard;