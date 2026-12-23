import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import ProductsPage from "./pages/ProductsPage";
import { loginUser, logoutUser } from "./services/authService";

function App() {
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem("token")
  );
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await loginUser(username, password);
      setToken(data.accessToken);
    } catch {
      setError("Username atau password salah.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logoutUser();
    setToken(null);
    setUsername("");
    setPassword("");
  };

  // 1. Jika belum login -> tampilkan halaman Login
  if (!token) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-red-700">
              Arkatama Product Management
            </CardTitle>
          </CardHeader>

          <CardContent>
            <p className="text-gray-500 mb-5">
              Silakan login untuk mengelola produk.
            </p>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Username
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="emilys"
                  required
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="emilyspass"
                  required
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                />
              </div>

              {error && (
                <p className="text-sm text-red-600 font-medium">{error}</p>
              )}

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-red-700 hover:bg-red-800"
              >
                {loading ? "Memproses..." : "Login"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  // 2. Jika sudah login -> tampilkan Sidebar + halaman produk
  return (
    <div className="min-h-screen flex bg-gray-100">
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col justify-between p-5">
        <div>
          <h1 className="text-xl font-bold text-red-700 mb-6">
            Arkatama
          </h1>
          <nav className="space-y-2">
            <div className="px-3 py-2 rounded-md bg-red-50 text-red-700 font-medium text-sm">
              Daftar Produk
            </div>
          </nav>
        </div>

        <Button
          variant="outline"
          onClick={handleLogout}
          className="w-full border-red-200 text-red-700 hover:bg-red-50"
        >
          Logout
        </Button>
      </aside>

      <main className="flex-1 p-6 overflow-y-auto">
        <ProductsPage />
      </main>
    </div>
  );
}

export default App;
