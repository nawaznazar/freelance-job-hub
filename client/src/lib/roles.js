export const roleHome = (role) => {
  if(role==="admin") return "/admin/dashboard";
  if(role==="freelancer") return "/freelancer/dashboard";
  return "/client/dashboard";
};
