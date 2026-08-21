import axios from 'axios';

function OutputControls({ outputs, setOutputs, mode }) {

  const locked = mode !== 'admin';

  const toggle = async (name) => {

    if (locked) return;

    const newOutputs = {
      ...outputs,
      [name]: !outputs[name]
    };

    setOutputs(newOutputs);

    try {

      await axios.post(
        'http://localhost:5000/api/sensors/controls',
        newOutputs
      );

    } catch (err) {

      console.error('Control update error:', err);

    }

  };

  const items = [
    { key: 'relay', label: 'Relay' },
    { key: 'buzzer', label: 'Buzzer' },
    { key: 'light', label: 'Warning Light' },
    { key: 'fan', label: 'Exhaust Fan' }
  ];

  return (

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
        marginBottom:'12px'
      }}>
        ⚙ Output Controls
      </div>

      {items.map(item => (

        <div
          key={item.key}
          style={{
            display:'flex',
            alignItems:'center',
            justifyContent:'space-between',
            padding:'8px 0',
            borderBottom:'1px solid #f3f4f6'
          }}
        >

          <span style={{
            fontSize:'13px',
            color:'#111'
          }}>
            {item.label}
          </span>

          <div
            onClick={() => toggle(item.key)}
            style={{
              width:'38px',
              height:'22px',

              background: outputs[item.key]
                ? '#1D9E75'
                : '#e5e7eb',

              borderRadius:'11px',

              cursor: locked
                ? 'not-allowed'
                : 'pointer',

              position:'relative',

              transition:'background .2s',

              opacity: locked ? 0.5 : 1
            }}
          >

            <div style={{
              position:'absolute',
              top:'3px',

              left: outputs[item.key]
                ? '18px'
                : '3px',

              width:'16px',
              height:'16px',

              background:'#fff',

              borderRadius:'50%',

              transition:'left .2s'
            }} />

          </div>

        </div>

      ))}

      {locked && (

        <div style={{
          fontSize:'11px',
          color:'#aaa',
          marginTop:'8px'
        }}>
          🔒 View-only in {mode} mode
        </div>

      )}

    </div>

  );

}

export default OutputControls;