import AdminPage from "@/pages/Admin";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function AdminRoute() {
  return (
    <ProtectedRoute>
      <AdminPage />
    </ProtectedRoute>
  );
}
