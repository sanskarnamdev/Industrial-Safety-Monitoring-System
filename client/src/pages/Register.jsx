import { useState } from 'react';
import axios from 'axios';

function Register() {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [role, setRole] = useState('user');

  const [passcode, setPasscode] = useState('');

  const register = async () => {

    try {

      await axios.post(
        'http://10.172.222.115/api/auth/register',
        {
          name,
          email,
          password,
          role,
          passcode
        }
      );

      alert('Registration successful');

      window.location.href = '/';

    } catch (err) {

      alert(
        err.response?.data?.message ||
        'Registration failed'
      );

    }

  };

  return (

    <div style={{
      padding:'40px',
      maxWidth:'400px',
      margin:'auto'
    }}>

      <h2>Register</h2>

      <input
        placeholder="Name"
        value={name}
        onChange={e =>
          setName(e.target.value)
        }
        style={{
          width:'100%',
          marginBottom:'10px',
          padding:'10px'
        }}
      />

      <input
        placeholder="Email"
        value={email}
        onChange={e =>
          setEmail(e.target.value)
        }
        style={{
          width:'100%',
          marginBottom:'10px',
          padding:'10px'
        }}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e =>
          setPassword(e.target.value)
        }
        style={{
          width:'100%',
          marginBottom:'10px',
          padding:'10px'
        }}
      />

      <select
        value={role}
        onChange={e =>
          setRole(e.target.value)
        }
        style={{
          width:'100%',
          marginBottom:'10px',
          padding:'10px'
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
            placeholder="Admin Passcode"
            value={passcode}
            onChange={e =>
              setPasscode(e.target.value)
            }
            style={{
              width:'100%',
              marginBottom:'10px',
              padding:'10px'
            }}
          />

        )
      }

      <button
        onClick={register}
        style={{
          width:'100%',
          padding:'10px'
        }}
      >
        Register
      </button>

      <br /><br />

      <p
        style={{
          cursor:'pointer',
          color:'blue'
        }}
        onClick={() =>
          window.location.href='/'
        }
      >
        Already have account? Login
      </p>

    </div>

  );

}

export default Register;