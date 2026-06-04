export const MOCK_USER = {
  name: "John Doe",
  email: "john@acme.store",
};

export function isAuthenticated(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem("admin_auth") === "true";
}

export function signIn() {
  localStorage.setItem("admin_auth", "true");
}

export function signOut() {
  localStorage.removeItem("admin_auth");
}
