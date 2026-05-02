export function canAccessAdminPanel(user) {
  if (!user) {
    return false;
  }

  return user.role === "admin" || user.email.endsWith("@example.com");
}

