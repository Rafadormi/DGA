import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import AttendanceQueue from './pages/AttendanceQueue';
import OrdersKanban from './pages/OrdersKanban';
import Deliveries from './pages/Deliveries';
import Inventory from './pages/Inventory';
import Customers from './pages/Customers';
import Settings from './pages/Settings';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/login" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="fila" element={<AttendanceQueue />} />
          <Route path="pedidos" element={<OrdersKanban />} />
          <Route path="entregas" element={<Deliveries />} />
          <Route path="estoque" element={<Inventory />} />
          <Route path="clientes" element={<Customers />} />
          <Route path="configuracoes" element={<Settings />} />
        </Route>
      </Routes>
    </Router>
  );
}
