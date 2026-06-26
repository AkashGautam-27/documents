import AppRouter from './routes/AppRouter';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
        <AppRouter />
      </div>
    </AuthProvider>
  );
}

export default App;
