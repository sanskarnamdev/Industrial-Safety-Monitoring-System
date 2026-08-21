function Topbar({ mode, setMode }) {
  return (
    <div style={{
      background: '#fff',
      borderBottom: '1px solid #e5e7eb',
      padding: '0 20px',
      height: '56px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px'
      }}>

        <div style={{
          width: '32px',
          height: '32px',
          borderRadius: '8px',
          background: '#1D9E75',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          fontSize: '18px'
        }}>
          ⚙
        </div>

        <div>
          <div style={{
            fontSize: '15px',
            fontWeight: '600',
            color: '#111'
          }}>
            Industrial Safety Monitoring System
          </div>

          <div style={{
            fontSize: '11px',
            color: '#888'
          }}>
            Team SenSquad
          </div>
        </div>

      </div>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px'
      }}>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '5px',
          fontSize: '12px',
          color: '#0F6E56'
        }}>

          <span style={{
            width: '7px',
            height: '7px',
            borderRadius: '50%',
            background: '#1D9E75',
            display: 'inline-block',
            animation: 'blink 2s infinite'
          }}></span>

          Live

        </div>

        <div style={{
          display: 'flex',
          background: '#f3f4f6',
          borderRadius: '8px',
          padding: '3px',
          gap: '2px'
        }}>

          {['admin', 'user', 'auto'].map(m => (

            <button
              key={m}
              onClick={() => setMode(m)}
              style={{
                padding: '5px 14px',
                borderRadius: '6px',
                border: mode === m
                  ? '1px solid #A7E7CF'
                  : 'none',

                background: mode === m
                  ? '#CFF7E8'
                  : 'transparent',

                fontWeight: '500',
                fontSize: '12px',
                cursor: 'pointer',

                color: mode === m
                  ? (
                      m === 'admin'
                        ? '#185FA5'
                        : m === 'auto'
                        ? '#0F6E56'
                        : '#111'
                    )
                  : '#888'
              }}
            >

              {
                m === 'admin'
                  ? '🔒 Admin'
                  : m === 'user'
                  ? '👁 User'
                  : '🤖 Auto'
              }

            </button>

          ))}

        </div>

      </div>

      <style>{`
        @keyframes blink {
          0%,100% { opacity:1 }
          50% { opacity:.3 }
        }
      `}</style>

    </div>
  );
}

export default Topbar;