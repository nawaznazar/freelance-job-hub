import React from "react";
import { Navigate } from "react-router-dom";
import { getUser } from "../../lib/api.js";
import { roleHome } from "../../lib/roles.js";

export function RequireAuth({ children }){
  const user = getUser();
  if(!user) return <Navigate to="/login" replace />;
  return children;
}

export function RequireRole({ role, children }){
  const user = getUser();
  if(!user) return <Navigate to="/login" replace />;
  if(user.role !== role) return <Navigate to={roleHome(user.role)} replace />;
  return children;
}
