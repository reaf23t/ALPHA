import { Trophy, Flame, Target, Zap, Clock, Book, BrainCircuit } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Dashboard() {
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    const historyStr = localStorage.getItem("nirral_history");
    if (historyStr) {
      setHistory(JSON.parse(historyStr).reverse());
    }
  }, []);

  const totalSessions = history.length;
  const bestScore = history.reduce((max, h) => h.score > max ? h.score : max, 0);
  const averageScore = history.length > 0 ? Math.round(history.reduce((sum, h) => sum + h.score, 0) / history.length) : 0;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white mb-2">Seu Dashboard, Nirral</h1>
        <p className="text-slate-400">Acompanhe seu progresso e mantenha a ofensiva de estudos.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
        <div className="bg-slate-800/50 border border-slate-700/50 p-6 rounded-2xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-orange-500/20 flex items-center justify-center shrink-0">
            <Flame className="w-6 h-6 text-orange-500" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-400">Sessões Totais</p>
            <p className="text-2xl font-bold text-white">{totalSessions}</p>
          </div>
        </div>

        <div className="bg-slate-800/50 border border-slate-700/50 p-6 rounded-2xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0">
            <Clock className="w-6 h-6 text-blue-500" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-400">Último Estudo</p>
            <p className="text-xl font-bold text-white">{history.length > 0 ? new Date(history[0].date).toLocaleDateString('pt-BR') : 'Nenhum'}</p>
          </div>
        </div>

        <div className="bg-slate-800/50 border border-slate-700/50 p-6 rounded-2xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
            <Target className="w-6 h-6 text-emerald-500" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-400">Precisão Média</p>
            <p className="text-2xl font-bold text-white">{averageScore}%</p>
          </div>
        </div>

        <div className="bg-slate-800/50 border border-slate-700/50 p-6 rounded-2xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0">
            <Trophy className="w-6 h-6 text-purple-500" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-400">Melhor Nota</p>
            <p className="text-2xl font-bold text-white">{bestScore}%</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-bold text-white">Todas as Aulas Realizadas</h2>
          <div className="bg-slate-800 border border-slate-700 rounded-3xl overflow-hidden shadow-xl">
            {history.length > 0 ? history.map((session, i) => (
              <div key={i} className={`p-6 flex items-center justify-between ${i !== history.length - 1 ? 'border-b border-slate-700/50' : ''}`}>
                <div className="flex items-center gap-4 w-3/4">
                  <div className="w-10 h-10 rounded-xl bg-slate-700 flex items-center justify-center shrink-0">
                    <Book className="w-5 h-5 text-slate-400" />
                  </div>
                  <div className="truncate pr-4">
                    <h3 className="font-semibold text-white truncate">{session.overview}</h3>
                    <p className="text-sm text-slate-500 capitalize">
                      {new Date(session.date).toLocaleDateString('pt-BR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className={`${session.score === 100 ? 'text-emerald-400' : 'text-blue-400'} font-bold`}>{session.score}% Acertos</div>
                  <div className="text-xs text-slate-500">Quiz Completo</div>
                </div>
              </div>
            )) : (
              <div className="p-8 text-center text-slate-500">
                Você ainda não finalizou nenhuma sessão de estudos hoje.
              </div>
            )}
          </div>

          <Link to="/" className="inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-6 py-4 rounded-xl font-bold transition-all">
            <Zap className="w-5 h-5" />
            Nova Sessão de Estudo
          </Link>
        </div>

        <div className="space-y-6">
          <h2 className="text-xl font-bold text-white">Conquistas</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-800 border border-slate-700 p-4 rounded-2xl flex flex-col items-center justify-center text-center opacity-100">
              <div className="w-12 h-12 bg-yellow-500/20 rounded-full flex items-center justify-center mb-3">
                <Trophy className="text-yellow-500 w-6 h-6" />
              </div>
              <h4 className="font-bold text-white text-sm mb-1">Polímata</h4>
              <p className="text-xs text-slate-400">Usou 3+ fontes</p>
            </div>
            
            <div className="bg-slate-800 border border-slate-700 p-4 rounded-2xl flex flex-col items-center justify-center text-center opacity-50 sepia">
              <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center mb-3">
                <BrainCircuit className="text-slate-400 w-6 h-6" />
              </div>
              <h4 className="font-bold text-white text-sm mb-1">Mestre</h4>
              <p className="text-xs text-slate-400">10h de estudo</p>
            </div>
            
            <div className="bg-slate-800 border border-slate-700 p-4 rounded-2xl flex flex-col items-center justify-center text-center opacity-100">
              <div className="w-12 h-12 bg-emerald-500/20 rounded-full flex items-center justify-center mb-3">
                <Target className="text-emerald-500 w-6 h-6" />
              </div>
              <h4 className="font-bold text-white text-sm mb-1">Atirador</h4>
              <p className="text-xs text-slate-400">100% no Quiz</p>
            </div>

            <div className="bg-slate-800 border border-slate-700 p-4 rounded-2xl flex flex-col items-center justify-center text-center opacity-50 sepia">
              <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center mb-3">
                <Flame className="text-slate-400 w-6 h-6" />
              </div>
              <h4 className="font-bold text-white text-sm mb-1">Insano</h4>
              <p className="text-xs text-slate-400">7 dias seguidos</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
