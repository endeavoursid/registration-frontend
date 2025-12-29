import ProtectedRoute from '../auth/ProtectedRoute.jsx';
import ExpoRegistration_l from '../pages/ExpoRegistration_1.jsx';

const routes = [
   { path: '/expo-1', element: <ExpoRegistration_l /> },
  {
    path: '/',
    element: <ProtectedRoute><ExpoRegistration_l /></ProtectedRoute>
  },
];

export default routes;
