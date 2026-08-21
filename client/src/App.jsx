import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from 'react-router-dom';

import Login from './pages/Login';
import Register from './pages/Register';

import Dashboard from './pages/Dashboard';

import Topbar from './components/Topbar';

import { useSensorData } from './hooks/useSensorData';

function App() {

  const user = JSON.parse(
    localStorage.getItem('user')
  );

  const { latest, history } = useSensorData();

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/dashboard"
          element={
            user ? (
              <div>

                <Topbar
                  mode={user.role}
                  setMode={() => {}}
                />

                <Dashboard
                  mode={user.role}
                  sensorData={latest}
                  historyData={history}
                />

              </div>
            ) : (
              <Navigate to="/" />
            )
          }
        />

      </Routes>

    </BrowserRouter>

  );

}

export default App;