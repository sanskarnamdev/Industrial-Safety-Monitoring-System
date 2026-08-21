import { useState } from 'react';
import axios from 'axios';

function Login() {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [passcode, setPasscode] = useState('');

  const login = async () => {

    try {

      const res = await axios.post(
        'http://10.172.222.115/api/auth/login',
        {
          email,
          password,
          role,
          passcode
        }
      );

      localStorage.setItem(
        'user',
        JSON.stringify(res.data.user)
      );

      alert('Login Successful');

      window.location.href = '/dashboard';

    } catch (err) {

      alert(
        err.response?.data?.message ||
        'Login Failed'
      );

    }

  };

  return (

    <div style={{
      maxWidth:'400px',
      margin:'50px auto',
      padding:'30px',
      background:'#fff',
      borderRadius:'12px',
      boxShadow:'0 0 10px rgba(0,0,0,0.1)'
    }}>

      <h2 style={{ marginBottom:'20px' }}>
        Login
      </h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) =>
          setEmail(e.target.value)
        }
        style={{
          width:'100%',
          padding:'10px',
          marginBottom:'10px'
        }}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) =>
          setPassword(e.target.value)
        }
        style={{
          width:'100%',
          padding:'10px',
          marginBottom:'10px'
        }}
      />

      <select
        value={role}
        onChange={(e) =>
          setRole(e.target.value)
        }
        style={{
          width:'100%',
          padding:'10px',
          marginBottom:'10px'
        }}
      >

        <option value="user">
          User
        </option>

        <option value="admin">
          Admin
        </option>

      </select>

      {
        role === 'admin' && (

          <input
            type="password"
            placeholder="Admin Passcode"
            value={passcode}
            onChange={(e) =>
              setPasscode(e.target.value)
            }
            style={{
              width:'100%',
              padding:'10px',
              marginBottom:'10px'
            }}
          />

        )
      }

      <button
        onClick={login}
        style={{
          width:'100%',
          padding:'10px',
          background:'#1D9E75',
          color:'#fff',
          border:'none',
          borderRadius:'8px',
          cursor:'pointer'
        }}
      >
        Login
      </button>

      <br /><br />

      <p
        style={{
          cursor:'pointer',
          color:'blue'
        }}
        onClick={() =>
          window.location.href='/register'
        }
      >
        New user? Register
      </p>

    </div>

  );

}

export default Login;