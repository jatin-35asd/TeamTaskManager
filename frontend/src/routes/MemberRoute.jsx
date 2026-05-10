import { Navigate } from "react-router-dom";

import useAuth from "../hooks/useAuth";

const MemberRoute = ({ children }) => {
  const { user } = useAuth();

  if (!user || user.role !== "member") {
    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }

  return children;
};

export default MemberRoute;