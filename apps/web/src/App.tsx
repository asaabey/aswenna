import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from '@/components/layout';
import { Home, Report, ReportSuccess, MyArea, Settings, Onboarding } from '@/pages';
import { useUserStore } from '@/stores';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isOnboarded } = useUserStore();

  if (!isOnboarded) {
    return <Navigate to="/onboarding" replace />;
  }

  return <>{children}</>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Onboarding - no layout */}
        <Route path="/onboarding" element={<Onboarding />} />

        {/* Report flow - no bottom nav */}
        <Route
          path="/report"
          element={
            <ProtectedRoute>
              <Report />
            </ProtectedRoute>
          }
        />
        <Route
          path="/report/success"
          element={
            <ProtectedRoute>
              <ReportSuccess />
            </ProtectedRoute>
          }
        />

        {/* Main app with layout */}
        <Route
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route path="/" element={<Home />} />
          <Route path="/area" element={<MyArea />} />
          <Route path="/settings" element={<Settings />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
