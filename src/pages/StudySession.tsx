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
  const [activeTab, setActiveTab] = useState<"resumo" | "quiz" | "conceitos" | "extras">("resumo");
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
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

  useEffect(() => {
    // If finished, save to history locally (Firestore could be used here)
    if (isFinished && data) {
      const historyStr = localStorage.getItem("nirral_history");
      const history = historyStr ? JSON.parse(historyStr) : [];
      const score = (correctAnswers / data.quiz.length) * 100;
      history.push({
        date: new Date().toISOString(),
        overview: data.visaoGeral,
        score: Math.round(score),
        topic: "Sessão de Estudo"
      });
      localStorage.setItem("nirral_history", JSON.stringify(history));
    }
  }, [isFinished, correctAnswers, data]);

  if (!data) return null;

  const handleAnswerSubmit = () => {
    if (selectedAnswer === null) return;
    setShowExplanation(true);
    if (selectedAnswer === data.quiz[currentQuestion].respostaCorreta) {
      setCorrectAnswers(c => c + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestion < data.quiz.length - 1) {
      setCurrentQuestion(curr => curr + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
       setIsFinished(true);
    }
  };

  const scorePercentage = Math.round((correctAnswers / data.quiz.length) * 100);
  const isPerfect = isFinished && scorePercentage === 100;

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
        {data.extras && (
          <button
            onClick={() => setActiveTab("extras")}
            className={`px-6 py-3 font-medium text-sm flex items-center gap-2 whitespace-nowrap transition-colors ${
              activeTab === "extras" 
                ? "text-blue-400 border-b-2 border-blue-400" 
                : "text-slate-400 hover:text-slate-300"
            }`}
          >
            <Lightbulb className="w-4 h-4" />
            Mídia Extra
          </button>
        )}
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

        {activeTab === "extras" && data.extras && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8">
            {data.extras.videoUrl && (
              <div className="bg-slate-800 border border-slate-700 p-6 rounded-2xl">
                <h2 className="text-xl font-bold text-white mb-4">Material de Vídeo Complementar</h2>
                <div className="aspect-video w-full rounded-xl overflow-hidden bg-slate-900">
                  {data.extras.videoUrl.includes("youtube.com/watch?v=") ? (
                    <iframe 
                      className="w-full h-full"
                      src={`https://www.youtube.com/embed/${data.extras.videoUrl.split('v=')[1]?.split('&')[0]}`} 
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                      allowFullScreen
                    ></iframe>
                  ) : (
                    <a href={data.extras.videoUrl} target="_blank" rel="noreferrer" className="flex items-center justify-center h-full text-blue-400 hover:text-blue-300 underline">
                      Abrir link do vídeo
                    </a>
                  )}
                </div>
              </div>
            )}
            {data.extras.memeQuery && (
              <div className="bg-slate-800 border border-slate-700 p-6 rounded-2xl">
                <h2 className="text-xl font-bold text-white mb-4">Um pouco de humor</h2>
                <p className="text-slate-300 mb-4">Busca recomendada: "{data.extras.memeQuery}"</p>
                <div className="aspect-video w-full rounded-xl overflow-hidden bg-slate-900 flex items-center justify-center font-bold text-slate-500 italic">
                   Buscando meme... (Simulação)
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === "quiz" && (
          <div className="max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
             {data.quiz && data.quiz.length > 0 ? (
               isFinished ? (
                 <div className="bg-slate-800 border border-slate-700 rounded-3xl p-10 text-center shadow-xl animate-in fade-in zoom-in-95 duration-500">
                   {isPerfect && (
                     <iframe 
                       width="0" height="0" 
                       src="https://www.youtube.com/embed/Zi_XLOBDo_Y?autoplay=1" 
                       allow="autoplay" 
                       style={{display: 'none'}} 
                     />
                   )}
                   <div className="w-24 h-24 rounded-full bg-slate-900 border-4 border-slate-800 mx-auto flex items-center justify-center mb-6">
                     <span className={`text-4xl font-black ${isPerfect ? 'text-emerald-400' : 'text-blue-400'}`}>
                       {scorePercentage}%
                     </span>
                   </div>
                   
                   <h2 className="text-3xl font-bold text-white mb-4">
                     {isPerfect ? "PERFEITO! BILLIE JEAN TOCA PRA VOCÊ!" : "Sessão Finalizada!"}
                   </h2>
                   
                   <p className="text-slate-400 mb-8 max-w-sm mx-auto">
                     Você acertou {correctAnswers} de {data.quiz.length} perguntas. 
                     {isPerfect ? " Domínio absoluto do conteúdo." : " Continue revisando para alcançar 100%."}
                   </p>

                   <button 
                     onClick={() => navigate("/dashboard")}
                     className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 px-8 rounded-xl transition-colors"
                   >
                     Ir para o Dashboard
                   </button>
                 </div>
               ) : (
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
               )
             ) : (
               <p className="text-slate-500 text-center py-12">Nenhum quiz gerado para essas fontes.</p>
             )}
          </div>
        )}

      </div>
    </div>
  );
}
