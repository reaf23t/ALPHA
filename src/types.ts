export interface Concept {
  titulo: string;
  fontes: number[];
  descricao: string;
}

export interface QuizQuestion {
  pergunta: string;
  opcoes: string[];
  respostaCorreta: number;
  explicacao: string;
}

export interface AnalysisResult {
  visaoGeral: string;
  consenso: string;
  conceitosChave: Concept[];
  divergencias: string[];
  resumoUnificado: string;
  explicacoesAdaptativas: {
    NívelBásico: string;
    NívelAvançado: string;
  };
  quiz: QuizQuestion[];
  metaphors: string[];
  extras?: {
    videoUrl?: string;
    memeQuery?: string;
  };
}
