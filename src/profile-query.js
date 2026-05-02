export function buildProfileQuery(userId) {
  return `SELECT id, display_name FROM users WHERE id = ${userId}`;
}

