import { useAuth } from "../../hooks/useAuth";
import { AnimatedCompass } from "../../components/ProtectedRoute";
import PublicLayout from "../PublicLayout/PublicLayout";
import AppLayout from "../AppLayout/AppLayout";

function MainLayout() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <AnimatedCompass size={240} spinning />;
  }

  return user ? <AppLayout /> : <PublicLayout />;
}

export default MainLayout;
