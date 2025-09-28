import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";
const PrivateRout = ({ children }) => {
  const { currentUser } = useAuth();
  if (currentUser) {
    return children;
  }
  return <Navigate to="/login" replace />;
};

export default PrivateRout;
