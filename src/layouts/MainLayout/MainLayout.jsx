import { useAuth } from "../../hooks/useAuth";
import Loader from "../../components/Loader.jsx";
import PublicLayout from "../PublicLayout/PublicLayout";
import AppLayout from "../AppLayout/AppLayout";

function MainLayout() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <Loader size={240} fullPage />;
  }

  return user ? <AppLayout /> : <PublicLayout />;
}

export default MainLayout;
