const token = localStorage.getItem("token");

if (!token) {
  window.location.href = "/";
}

try {
  const payload = JSON.parse(atob(token.split(".")[1]));

  if (payload.exp * 1000 < Date.now()) {
    localStorage.clear();

    window.location.href = "/";
  }
} catch {
  localStorage.clear();

  window.location.href = "/";
}
