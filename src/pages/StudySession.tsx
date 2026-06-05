import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnalysisResult } from "../types";
import { 
  BookOpen, 
  BrainCircuit, 
  CheckCircle2, 
  ChevronRight, 
  AlertTriangle,
  Lightbulb,
  Gamepad2
} from "lucide-react";

export default function StudySession() {
  const [data, setData] = useState<AnalysisResult | null>(null);
  const [activeTab, setActiveTab] = useState<"resumo" | "quiz" | "conceitos">("resumo");
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  
  const navigate = useNavigate();

  useEffect(() => {
    const rawData = sessionStorage.getItem("lastAnalysis");
    if (rawData) {
      setData(JSON.parse(rawData));
    } else {
      navigate("/");
    }
  }, [navigate]);

  if (!data) return null;

  const handleAnswerSubmit = () => {
    if (selectedAnswer === null) return;
    setShowExplanation(true);
  };

  const handleNextQuestion = () => {
    const isCorrect = selectedAnswer === data.quiz[currentQuestion].respostaCorreta;
    
    if (currentQuestion < data.quiz.length - 1) {
      setCurrentQuestion(curr => curr + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
       // finish
       setQuizScore(50); // MOCK score
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Top Header */}
      <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 mb-8 flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="bg-indigo-500/20 text-indigo-400 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase">
              Consenso de Fontes: {data.consenso}
            </span>
          </div>
          <h1 className="text-2xl font-bold text-white leading-tight">Painel de Estudo Unificado</h1>
          <p className="text-slate-400 mt-2">{data.visaoGeral}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-2 border-b border-slate-700/50 mb-8 overflow-x-auto">
        <button
          onClick={() => setActiveTab("resumo")}
          className={`px-6 py-3 font-medium text-sm flex items-center gap-2 whitespace-nowrap transition-colors ${
            activeTab === "resumo" 
              ? "text-blue-400 border-b-2 border-blue-400" 
              : "text-slate-400 hover:text-slate-300"
          }`}
        >
          <BookOpen className="w-4 h-4" />
          Resumo Inteligente
        </button>
        <button
          onClick={() => setActiveTab("conceitos")}
          className={`px-6 py-3 font-medium text-sm flex items-center gap-2 whitespace-nowrap transition-colors ${
            activeTab === "conceitos" 
              ? "text-blue-400 border-b-2 border-blue-400" 
              : "text-slate-400 hover:text-slate-300"
          }`}
        >
          <BrainCircuit className="w-4 h-4" />
          Conceitos e Metáforas
        </button>
        <button
          onClick={() => setActiveTab("quiz")}
          className={`px-6 py-3 font-medium text-sm flex items-center gap-2 whitespace-nowrap transition-colors ${
            activeTab === "quiz" 
              ? "text-blue-400 border-b-2 border-blue-400" 
              : "text-slate-400 hover:text-slate-300"
          }`}
        >
          <Gamepad2 className="w-4 h-4" />
          Desafio Quiz
        </button>
      </div>

      {/* Content Area */}
      <div className="bg-slate-900 min-h-[500px]">
        {activeTab === "resumo" && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Unified Summary Text */}
            <div className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700">
              <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                <BookOpen className="text-blue-400" />
                Resumo Aprofundado
              </h2>
              <div 
                className="prose prose-invert prose-blue max-w-none prose-p:leading-relaxed prose-headings:text-slate-100"
                dangerouslySetInnerHTML={{ __html: data.resumoUnificado.replace(/\n/g, '<br/>') }}
              />
            </div>

            {/* Divergencies (if any) */}
            {data.divergencias && data.divergencias.length > 0 && (
              <div className="bg-amber-500/10 border border-amber-500/20 p-6 rounded-2xl">
                <h3 className="text-amber-400 font-semibold mb-4 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  Atenção: Divergências Encontradas nas Fontes
                </h3>
                <ul className="space-y-3">
                  {data.divergencias.map((d, i) => (
                    <li key={i} className="flex gap-3 text-amber-200/80 text-sm">
                      <span className="text-amber-500 mt-0.5">•</span>
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {activeTab === "conceitos" && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 grid md:grid-cols-2 gap-6">
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                <CheckCircle2 className="text-emerald-400" />
                Conceitos-Chave
              </h2>
              {data.conceitosChave.map((c, i) => (
                <div key={i} className="bg-slate-800 border border-slate-700 p-5 rounded-2xl shadow-sm hover:border-slate-600 transition-colors">
                  <h3 className="font-bold text-lg text-emerald-300 mb-2">{c.titulo}</h3>
                  <p className="text-slate-300 text-sm leading-relaxed">{c.descricao}</p>
                </div>
              ))}
            </div>

            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                <Lightbulb className="text-yellow-400" />
                Hackeando o Cérebro (Metáforas)
              </h2>
              {data.metaphors && data.metaphors.map((m, i) => (
                <div key={i} className="bg-slate-800 border border-slate-700 p-5 rounded-2xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <BrainCircuit className="w-16 h-16 text-yellow-400" />
                  </div>
                  <p className="text-slate-300 relative z-10 italic">"{m}"</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "quiz" && (
          <div className="max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
             {data.quiz && data.quiz.length > 0 ? (
               <div className="bg-slate-800 border border-slate-700 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-slate-700">
                    <div 
                      className="h-full bg-blue-500 transition-all duration-500"
                      style={{ width: `${((currentQuestion) / data.quiz.length) * 100}%` }}
                    />
                  </div>

                  <div className="text-sm font-medium text-slate-500 mb-6 uppercase tracking-wider">
                    Pergunta {currentQuestion + 1} de {data.quiz.length}
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-8">
                    {data.quiz[currentQuestion].pergunta}
                  </h3>

                  <div className="space-y-4 mb-8">
                    {data.quiz[currentQuestion].opcoes.map((opt, i) => {
                      const isSelected = selectedAnswer === i;
                      const isCorrect = i === data.quiz[currentQuestion].respostaCorreta;
                      
                      let btnClass = "border-slate-600 bg-slate-800/50 hover:bg-slate-700 text-slate-300";
                      
                      if (showExplanation) {
                        if (isCorrect) btnClass = "border-emerald-500 bg-emerald-500/10 text-emerald-400";
                        else if (isSelected) btnClass = "border-red-500 bg-red-500/10 text-red-400";
                        else btnClass = "border-slate-700 bg-slate-800 text-slate-500 opacity-50";
                      } else if (isSelected) {
                        btnClass = "border-blue-500 bg-blue-500/10 text-blue-400";
                      }

                      return (
                        <button
                          key={i}
                          disabled={showExplanation}
                          onClick={() => setSelectedAnswer(i)}
                          className={`w-full text-left p-5 rounded-2xl border-2 transition-all font-medium ${btnClass}`}
                        >
                          <div className="flex items-center gap-4">
                            <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center shrink-0 ${showExplanation ? (isCorrect ? 'border-emerald-500' : isSelected ? 'border-red-500' : 'border-slate-600') : isSelected ? 'border-blue-500 bg-blue-500/20' : 'border-slate-600'}`}>
                              {String.fromCharCode(65 + i)}
                            </div>
                            {opt}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {!showExplanation ? (
                    <button
                      disabled={selectedAnswer === null}
                      onClick={handleAnswerSubmit}
                      className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 disabled:text-slate-500 text-white font-bold py-4 rounded-xl transition-colors"
                    >
                      Confirmar Resposta
                    </button>
                  ) : (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
                       <div className={`p-5 rounded-xl border ${selectedAnswer === data.quiz[currentQuestion].respostaCorreta ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-amber-500/10 border-amber-500/30'}`}>
                          <h4 className={`font-bold mb-2 flex items-center gap-2 ${selectedAnswer === data.quiz[currentQuestion].respostaCorreta ? 'text-emerald-400' : 'text-amber-400'}`}>
                            {selectedAnswer === data.quiz[currentQuestion].respostaCorreta ? 'Acertou!' : 'Quase lá!'}
                          </h4>
                          <p className="text-slate-300 text-sm leading-relaxed">
                            {data.quiz[currentQuestion].explicacao}
                          </p>
                       </div>
                       
                       <button
                        onClick={handleNextQuestion}
                        className="w-full flex items-center justify-center gap-2 bg-slate-100 hover:bg-white text-slate-900 font-bold py-4 rounded-xl transition-colors"
                       >
                         {currentQuestion < data.quiz.length - 1 ? 'Próxima Pergunta' : 'Finalizar Quiz'}
                         <ChevronRight className="w-5 h-5" />
                       </button>
                    </div>
                  )}

               </div>
             ) : (
               <p className="text-slate-500 text-center py-12">Nenhum quiz gerado para essas fontes.</p>
             )}
          </div>
        )}

      </div>
    </div>
  );
}
