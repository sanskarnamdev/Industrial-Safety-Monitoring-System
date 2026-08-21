function ActivityLog({ logs }) {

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
        📋 Activity Log
      </div>

      <div style={{
        maxHeight:'180px',
        overflowY:'auto'
      }}>

        {logs.map((log, i) => (

          <div
            key={i}
            style={{
              display:'flex',
              alignItems:'flex-start',
              gap:'8px',
              padding:'5px 0',
              borderBottom:'1px solid #f3f4f6',
              fontSize:'12px'
            }}
          >

            <span style={{
              color:'#aaa',
              minWidth:'50px'
            }}>
              {log.time}
            </span>

            <span style={{
              fontSize:'10px',
              fontWeight:'600',
              padding:'1px 6px',
              borderRadius:'4px',
              whiteSpace:'nowrap',
              background:
                log.type === 'ALERT'
                  ? '#FAECE7'
                  : log.type === 'OK'
                  ? '#E1F5EE'
                  : '#E6F1FB',
              color:
                log.type === 'ALERT'
                  ? '#993C1D'
                  : log.type === 'OK'
                  ? '#0F6E56'
                  : '#185FA5'
            }}>
              {log.type}
            </span>

            <span style={{ color:'#333' }}>
              {log.msg}
            </span>

          </div>

        ))}

      </div>

    </div>

  );

}

export default ActivityLog;