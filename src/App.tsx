/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { Brain, Trophy, Library, Zap, Lock } from "lucide-react";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import StudySession from "./pages/StudySession";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (localStorage.getItem("nirral_auth") === "true") {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === "0" && password === "0") {
      setIsAuthenticated(true);
      localStorage.setItem("nirral_auth", "true");
    } else {
      alert("Credenciais incorretas.");
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl mx-auto flex items-center justify-center shadow-lg shadow-blue-500/20 mb-4">
            <Lock className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Acesso Restrito</h1>
          <p className="text-slate-400 mt-2">Área de estudo exclusivo do Nirral.</p>
        </div>

        <form onSubmit={handleLogin} className="bg-slate-900 border border-slate-800 p-8 rounded-3xl w-full max-w-sm shadow-2xl">
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-400 block mb-2">Usuário</label>
              <input 
                type="text" 
                value={username} 
                onChange={(e) => setUsername(e.target.value)} 
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                placeholder="Insira o seu usuário..."
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-400 block mb-2">Senha</label>
              <input 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                placeholder="Insira sua senha..."
              />
            </div>
          </div>
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl mt-8 transition-colors">
            Entrar no Portal
          </button>
        </form>
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-slate-900 text-slate-200 font-sans selection:bg-blue-500/30">
        <nav className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <Link to="/" className="flex items-center gap-2 group">
                <div className="p-2 bg-blue-600 rounded-lg group-hover:bg-blue-500 transition-colors">
                  <Brain className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-lg tracking-tight text-white hover:text-blue-400 transition-colors">
                  NIRRALRESENHA
                </span>
              </Link>
              <div className="flex gap-6">
                <Link to="/" className="flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition-colors">
                  <Zap className="w-4 h-4" />
                  <span>Modo Entenda Tudo</span>
                </Link>
                <Link to="/dashboard" className="flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition-colors">
                  <Trophy className="w-4 h-4" />
                  <span>Dashboard</span>
                </Link>
              </div>
            </div>
          </div>
        </nav>

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/study" element={<StudySession />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
