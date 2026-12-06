import { Navigate, Route, Routes } from 'react-router';
import { LocalePage } from './pages/LocalePage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/en" replace />} />
      <Route path="/:lang" element={<LocalePage />} />
      <Route path="*" element={<Navigate to="/en" replace />} />
    </Routes>
  );
}
