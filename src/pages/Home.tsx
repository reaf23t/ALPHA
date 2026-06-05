import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link2, FileText, UploadCloud, PlayCircle, Loader2, File, X, Target } from "lucide-react";

export interface Source {
  id: string;
  type: 'text' | 'file';
  content: string; // text string or base64 data
  name?: string;
  mimeType?: string;
}

export default function Home() {
  const [sources, setSources] = useState<Source[]>([{ id: '1', type: 'text', content: '' }]);
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleAddTextSource = () => {
    setSources([...sources, { id: crypto.randomUUID(), type: 'text', content: '' }]);
  };

  const handleSourceChange = (id: string, value: string) => {
    setSources(sources.map(s => s.id === id ? { ...s, content: value } : s));
  };

  const handleRemoveSource = (id: string) => {
    setSources(sources.filter(s => s.id !== id));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const newSources: Source[] = [];
    Array.from(files).forEach(file => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64 = (event.target?.result as string).split(',')[1];
        newSources.push({
          id: crypto.randomUUID(),
          type: 'file',
          content: base64,
          name: file.name,
          mimeType: file.type
        });
        
        // Se for o último arquivo
        if (newSources.length === files.length) {
          setSources(prev => [...prev, ...newSources]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleAnalyze = async () => {
    const validSources = sources.filter((s) => s.content && s.content.trim().length > 0);
    if (validSources.length === 0) return;

    setLoading(true);
    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sources: validSources,
          level: "Intermediário",
          topic: topic
        }),
      });

      if (!response.ok) {
        throw new Error("Falha na análise");
      }

      const data = await response.json();
      
      // Armazenando o resultado em sessionStorage para passar para a próxima página
      sessionStorage.setItem("lastAnalysis", JSON.stringify(data));
      navigate("/study");
    } catch (error) {
      console.error(error);
      alert("Ocorreu um erro ao processar as fontes. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
          Modo <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Entenda Tudo</span>
        </h1>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto">
          Adicione múltiplas fontes de conhecimento (textos curtos, notas de aula, PDF ou imagens). Escolha o tópico e deixe a IA gerar seu guia.
        </p>
      </div>

      <div className="bg-slate-800/50 border border-slate-700/50 p-6 md:p-8 rounded-2xl backdrop-blur-sm shadow-xl mb-6">
         <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <Target className="text-blue-400" />
          Qual assunto deseja focar? (Opcional)
        </h2>
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Ex: Revolução Industrial - Movimento Operário"
          className="w-full bg-slate-900 border border-slate-700 rounded-xl py-4 px-4 text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all font-medium"
        />
      </div>

      <div className="bg-slate-800/50 border border-slate-700/50 p-6 md:p-8 rounded-2xl backdrop-blur-sm shadow-xl">
        <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
          <UploadCloud className="text-blue-400" />
          Suas Fontes de Conhecimento
        </h2>
        
        <div className="space-y-4 mb-8">
          {sources.map((source, index) => (
            <div key={source.id} className="relative group">
              {source.type === 'text' ? (
                <>
                  <div className="absolute left-4 top-4 text-slate-500">
                    <FileText className="w-5 h-5" />
                  </div>
                  <textarea
                    value={source.content}
                    onChange={(e) => handleSourceChange(source.id, e.target.value)}
                    placeholder="Cole aqui o texto, anotações de aula..."
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl py-4 pl-12 pr-12 text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all min-h-[120px] resize-y"
                  />
                  {sources.length > 1 && (
                     <button onClick={() => handleRemoveSource(source.id)} className="absolute right-4 top-4 text-slate-500 hover:text-red-400">
                       <X className="w-5 h-5" />
                     </button>
                  )}
                </>
              ) : (
                <div className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 flex items-center justify-between">
                   <div className="flex items-center gap-3">
                     <File className="w-6 h-6 text-blue-400" />
                     <span className="text-slate-200 font-medium">{source.name}</span>
                   </div>
                   <button onClick={() => handleRemoveSource(source.id)} className="text-slate-500 hover:text-red-400">
                      <X className="w-5 h-5" />
                   </button>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
          <div className="flex gap-4 w-full sm:w-auto">
            <button
              onClick={handleAddTextSource}
              className="text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-2 px-4 py-2 border border-blue-500/30 rounded-xl bg-blue-500/10"
            >
              + Adicionar Texto
            </button>
            <label className="text-sm cursor-pointer font-medium text-emerald-400 hover:text-emerald-300 transition-colors flex items-center gap-2 px-4 py-2 border border-emerald-500/30 rounded-xl bg-emerald-500/10">
              <input type="file" multiple className="hidden" onChange={handleFileUpload} accept=".pdf,image/*,.txt" />
              + Carregar Arquivo
            </label>
          </div>
          
          <button
            onClick={handleAnalyze}
            disabled={loading || sources.every(s => !s.content || s.content.trim().length === 0)}
            className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-bold py-3 px-8 rounded-xl shadow-lg shadow-blue-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Processando Conhecimento...
              </>
            ) : (
              <>
                <PlayCircle className="w-5 h-5" />
                Analisar Tudo Junto
              </>
            )}
          </button>
        </div>
      </div>
      
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
        <div className="p-6 rounded-2xl bg-slate-800/30 border border-slate-700/50">
          <div className="text-3xl mb-2">⚡</div>
          <h3 className="font-semibold text-white mb-2">Super Rápido</h3>
          <p className="text-sm text-slate-400">Processa documentos, PDFs e imagens em instantes.</p>
        </div>
        <div className="p-6 rounded-2xl bg-slate-800/30 border border-slate-700/50">
          <div className="text-3xl mb-2">🎯</div>
          <h3 className="font-semibold text-white mb-2">Foco Total</h3>
          <p className="text-sm text-slate-400">Determine o assunto e crie resumos do que realmente cai na prova.</p>
        </div>
        <div className="p-6 rounded-2xl bg-slate-800/30 border border-slate-700/50">
          <div className="text-3xl mb-2">🧠</div>
          <h3 className="font-semibold text-white mb-2">Quizzes Adaptativos</h3>
          <p className="text-sm text-slate-400">Gera testes interativos baseados no tópico que você determinou.</p>
        </div>
      </div>

    </div>
  );
}
