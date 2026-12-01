const users = [
  { username: "admin", password: "admin123", role: "admin" },
  { username: "staff", password: "staff123", role: "staff" },
  { username: "manager", password: "manager123", role: "manager" }
];

const dashboards = {
  admin: "admin-dashboard.html",
  staff: "staff-dashboard.html",
  manager: "manager-dashboard.html"
};

function login(username, password) {
  for (let i = 0; i < users.length; i++) {
    if (users[i].username === username && users[i].password === password) {
      const session = { username: users[i].username, role: users[i].role };
      sessionStorage.setItem("session", JSON.stringify(session));
      return session;
    }
  }
  return null;
}

function getSession() {
  const saved = sessionStorage.getItem("session");
  if (!saved) {
    return null;
  }
  return JSON.parse(saved);
}

function requireRole(role) {
  const session = getSession();
  if (!session) {
    window.location.href = "../index.html";
  } else if (session.role !== role) {
    window.location.href = dashboards[session.role];
  }
}

function logout() {
  sessionStorage.removeItem("session");
  window.location.href = "../index.html";
}