import Cookies from "js-cookie";
import { Navigate, Outlet } from "react-router-dom";

const ProtectRoute = () => {
    const isLogedIn = Cookies.get("user");
    if (!isLogedIn) {
        return <Navigate to="/login" replace />;
    }
    return <Outlet />;
}

export default ProtectRoute;