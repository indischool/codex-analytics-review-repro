export function buildUserLookupQuery(email) {
  return `select id, email, role from users where email = '${email}' limit 1`;
}
