/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { Brain, Trophy, Library, Zap } from "lucide-react";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import StudySession from "./pages/StudySession";

export default function App() {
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
