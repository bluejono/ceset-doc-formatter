import { useRef, useState, useEffect } from "react";
import { CheckCircle2, AlertTriangle, Lightbulb, TrendingDown, Star, Printer, Pencil, Sparkles, Settings, Undo2, Copy, Check, Plus, Trash2, X } from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import heroBg from "@/imports/pawel-czerwinski-edxkIZwKvJk-unsplash.jpg";
import cesetLogo from "@/imports/c_set_avatar.png";

interface DiagnosticData {
  clientName: string;
  instagramHandle: string;
  clientDescription: string;
  posts: string;
  followers: string;
  following: string;
  ratioAlertText: string;
  strengths: string[];
  issues: { text: string; tag: string | null }[];
  proposals: string[];
  referenceName: string;
  referenceHandle: string;
  referenceCaseText: string;
}

const DEFAULT_DATA: DiagnosticData = {
  clientName: "Greicy Lima",
  instagramHandle: "@greicyfisio",
  clientDescription: "Fisioterapeuta especializada em gerontologia · Fortaleza",
  posts: "239",
  followers: "1.317",
  following: "3.410",
  ratioAlertText: "Está seguindo 3.410 perfis para ter apenas 1.317 seguidores — razão desproporcional. Indica crescimento por follow/unfollow, não por atração de audiência.",
  strengths: [
    "Nicho muito bem definido — \"fisioterapia para idosos em Fortaleza\" direto no nome do perfil. Isso é excelente para SEO no Instagram e para atrair o público certo.",
    "Conteúdo educativo e variado: posts de texto, vídeos com outros profissionais, Reels curtos com dicas. A temática de autonomia e mobilidade do idoso tem forte apelo emocional e compartilhamento.",
    "Já tem link na bio (bio.site/greicylima) e destaques organizados por ano — o básico de estrutura está presente.",
    "Seguidores notáveis: o perfil já é seguido por dr_danielgomes e firminofisio — conexões com outros profissionais da saúde em Fortaleza, o que indica credibilidade no meio."
  ],
  issues: [
    { text: "Proporção seguidor/seguindo invertida: seguir 3.410 para ter 1.317 seguidores passa a imagem de que o crescimento foi forçado, não orgânico. Isso reduz a percepção de autoridade do perfil.", tag: "prioridade alta" },
    { text: "Poucos Reels em relação ao volume de posts: com 239 publicações, a aba de Reels parece pouco explorada. O algoritmo hoje distribui muito mais vídeos curtos do que posts estáticos — isso explica o crescimento lento.", tag: null },
    { text: "Bio cortada com \"mais\": a descrição foi cortada pelo Instagram por ser longa demais. As primeiras palavras da bio são o que aparece antes do corte — precisam ser mais impactantes e diretas.", tag: null },
    { text: "Destaques só por ano (2024, 2025): arquivo cronológico não ajuda novos visitantes a entender o que ela faz. Destaques deveriam ser por tema: \"quem sou\", \"para quem atendo\", \"resultados\", \"dicas\".", tag: null }
  ],
  proposals: [
    "Reestruturar a bio para as primeiras linhas comunicarem em menos de 5 segundos: quem ela atende, onde fica e como agendar — com CTA direto para o link.",
    "Criar série de Reels educativos com roteiro, como \"5 exercícios que idosos podem fazer em casa\" ou \"quando é hora de procurar fisioterapia\" — conteúdo que gera compartilhamento e atinge filhos adultos.",
    "Reorganizar os destaques por tema relevante para quem chega pela primeira vez no perfil, facilitando a tomada de decisão de agendamento.",
    "Estratégia de conteúdo semanal com frequência definida — consistência é o que transforma seguidores em pacientes."
  ],
  referenceName: "Dr. Daniel Gomes",
  referenceHandle: "@dr_danielgomes",
  referenceCaseText: "Trabalhamos com o Dr. Daniel, ortopedista especializado em joelho aqui em Fortaleza — e coincidentemente ele já acompanha o trabalho da Greicy. Estruturamos a presença digital dele com foco em conteúdo educativo para pacientes. Podemos mostrar como esse mesmo modelo se aplica ao perfil de fisioterapia para idosos."
};

/* ── Editable text ── */
function E({
  as: Tag = "span",
  className = "",
  children,
  block = false,
  onChange,
}: {
  as?: keyof JSX.IntrinsicElements;
  className?: string;
  children: React.ReactNode;
  block?: boolean;
  onChange?: (val: string) => void;
}) {
  const handleBlur = (e: React.FocusEvent<HTMLElement>) => {
    if (onChange) {
      onChange(e.currentTarget.textContent || "");
    }
  };

  return (
    <Tag
      contentEditable
      suppressContentEditableWarning
      spellCheck={false}
      onBlur={handleBlur}
      className={`outline-none focus:outline-none focus:ring-1 focus:ring-[#e855c8]/40 focus:rounded-sm ${block ? "block" : "inline"} ${className}`}
    >
      {children}
    </Tag>
  );
}

/* ── Editable bullet list ── */
function EditableList({
  color,
  items,
  extra,
  onChange,
}: {
  color: "green" | "red" | "blue";
  items: { text: string; tag?: string | null }[];
  extra?: React.ReactNode;
  onChange?: (index: number, newText: string) => void;
}) {
  const dotColor = { green: "bg-[#1d9e75]", red: "bg-[#e24b4a]", blue: "bg-[#378add]" }[color];
  const tagStyle = "inline-block text-[9px] font-semibold tracking-wide px-1.5 py-px rounded-full bg-[#e24b4a]/18 text-[#f07070] ml-1 align-middle flex-shrink-0";

  return (
    <div className="px-3.5 py-2.5 space-y-1.5">
      {items.map(({ text, tag }, i) => (
        <div key={i} className="flex gap-2 items-start">
          <span className={`mt-[5px] w-1 h-1 rounded-full flex-shrink-0 ${dotColor}`} />
          <p className="text-[10.5px] leading-[1.45] text-[#9e96c4] flex-1">
            <E onChange={(val) => onChange && onChange(i, val)}>{text}</E>
            {tag && <span className={tagStyle}>{tag}</span>}
          </p>
        </div>
      ))}
      {extra}
    </div>
  );
}

/* ── Section card ── */
function SectionCard({
  color,
  icon: Icon,
  label,
  children,
  onLabelChange,
}: {
  color: "green" | "red" | "blue";
  icon: React.ElementType;
  label: string;
  children: React.ReactNode;
  onLabelChange?: (val: string) => void;
}) {
  const palette = {
    green: { border: "border-[#1d9e75]/25", bg: "bg-[#081410]", iconColor: "text-[#34d49e]", labelColor: "text-[#34d49e]", headerBg: "bg-[#0b1e16]" },
    red: { border: "border-[#e24b4a]/25", bg: "bg-[#130808]", iconColor: "text-[#f07070]", labelColor: "text-[#f07070]", headerBg: "bg-[#1d0c0c]" },
    blue: { border: "border-[#378add]/25", bg: "bg-[#080f1a]", iconColor: "text-[#6aadff]", labelColor: "text-[#6aadff]", headerBg: "bg-[#0c1828]" },
  }[color];

  return (
    <div className={`rounded-xl border ${palette.border} ${palette.bg} overflow-hidden`}>
      <div className={`flex items-center gap-2 px-3.5 py-2 ${palette.headerBg}`}>
        <Icon size={13} className={palette.iconColor} />
        <E as="span" onChange={onLabelChange} className={`text-[9px] font-semibold tracking-[0.12em] uppercase ${palette.labelColor}`}>{label}</E>
      </div>
      {children}
    </div>
  );
}

export default function App() {
  const docRef = useRef<HTMLDivElement>(null);

  // State management
  const [data, setData] = useState<DiagnosticData>(() => {
    const saved = localStorage.getItem("ceset_diagnostic_data");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return DEFAULT_DATA;
  });

  const [backupData, setBackupData] = useState<DiagnosticData | null>(() => {
    const savedBackup = localStorage.getItem("ceset_diagnostic_backup");
    if (savedBackup) {
      try {
        return JSON.parse(savedBackup);
      } catch (e) {
        console.error(e);
      }
    }
    return null;
  });

  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [scale, setScale] = useState(1);
  const [aiInput, setAiInput] = useState("");
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [importStatus, setImportStatus] = useState<{ type: "success" | "error" | null; msg: string }>({ type: null, msg: "" });

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem("ceset_diagnostic_data", JSON.stringify(data));
  }, [data]);

  useEffect(() => {
    if (backupData) {
      localStorage.setItem("ceset_diagnostic_backup", JSON.stringify(backupData));
    } else {
      localStorage.removeItem("ceset_diagnostic_backup");
    }
  }, [backupData]);

  // Scale the A4 page to fit the viewport on any device
  useEffect(() => {
    const update = () => {
      const s = Math.min(window.innerWidth / 794, window.innerHeight / 1123);
      setScale(s);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  // Prompt generation for screenshot upload
  const handleCopyPrompt = () => {
    const prompt = `Você é um consultor sênior de presença digital especializado em branding de Instagram, performance de marketing digital e produção audiovisual.

ATENÇÃO CRÍTICA: Ao definir o profissional de referência na etapa 3, COLOQUE PERFIS DE REFERÊNCIA REAIS, PERFIS QUE FAÇAM SENTIDO DE FATO. É expressamente proibido alucinar ou inventar contas fictícias.

TAREFA: Analise a imagem anexada (print do perfil e feed do Instagram) e gere um diagnóstico estruturado em formato JSON.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ETAPA 1 — EXTRAÇÃO FACTUAL (somente o que está visível na imagem)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Extraia EXATAMENTE da imagem:
• Nome do perfil, @ (handle), descrição da bio
• Números de posts, seguidores e seguindo
• Elementos visuais do feed: cores predominantes, tipo de conteúdo (Reels, carrosséis, fotos), consistência visual

NÃO INVENTE dados que não estejam visíveis na imagem. Se um número não estiver legível, escreva "N/D".

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ETAPA 2 — ANÁLISE ESTRATÉGICA (baseada nos 3 pilares)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Direcione toda sua análise para:
- **Audiovisual**: Qualidade dos Reels, iluminação, edição, ganchos nos primeiros 3s, sonorização.
- **Performance**: Proporção seguidores/seguindo, eficácia de CTAs, conversão da bio, consistência de publicação.
- **Branding**: Posicionamento de autoridade, clareza de nicho, identidade visual, conexão com audiência.

Cada ponto forte, limitação e proposta deve citar o pilar a que se refere (audiovisual, performance ou branding).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ETAPA 3 — PROFISSIONAL DE REFERÊNCIA (REGRAS CRÍTICAS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
COLOQUE PERFIS DE REFERÊNCIA REAIS, PERFIS QUE FAÇAM SENTIDO DE FATO. 

Indique UM profissional de referência no mesmo nicho seguindo TODAS estas regras:

1. DEVE ser uma pessoa REAL com perfil ATIVO e VERIFICÁVEL no Instagram.
2. DEVE atuar no mesmo nicho ou segmento do perfil analisado.
3. Prefira perfis que você tem CERTEZA que existem — perfis amplamente conhecidos e documentados na internet (ex: perfis com selo de verificação, mencionados em veículos de imprensa, ou com presença consolidada).
4. Se não tiver CERTEZA ABSOLUTA de que o perfil existe, escreva "referenceName": "A definir", "referenceHandle": "@a_definir" e "referenceCaseText": "Referência será adicionada manualmente após verificação."
5. NUNCA invente nomes ou @ de Instagram. Fabricar um perfil falso é INACEITÁVEL.
6. O campo "referenceCaseText" deve explicar brevemente o que esse profissional faz bem que serve de modelo para o perfil analisado.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FORMATO DE SAÍDA — JSON
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Retorne APENAS o JSON abaixo, sem texto antes ou depois:

{
  "clientName": "Nome Real do Cliente (extraído da imagem)",
  "instagramHandle": "${data.instagramHandle || "@usuario"}",
  "clientDescription": "Especialidade · Localização (máx. 70 caracteres)",
  "posts": "NÚMERO (extraído da imagem)",
  "followers": "NÚMERO (extraído da imagem)",
  "following": "NÚMERO (extraído da imagem)",
  "ratioAlertText": "Análise da proporção seguidor/seguindo e o que ela indica estrategicamente (máx. 140 caracteres)",
  "strengths": [
    "Ponto forte 1 — [pilar] — observação específica (máx. 140 caracteres)",
    "Ponto forte 2 — [pilar] — observação específica (máx. 140 caracteres)",
    "Ponto forte 3 — [pilar] — observação específica (máx. 140 caracteres)",
    "Ponto forte 4 — [pilar] — observação específica (máx. 140 caracteres)"
  ],
  "issues": [
    { "text": "Limitação 1 — [pilar] — diagnóstico específico (máx. 140 caracteres)", "tag": "prioridade alta" },
    { "text": "Limitação 2 — [pilar] — diagnóstico específico (máx. 140 caracteres)", "tag": null },
    { "text": "Limitação 3 — [pilar] — diagnóstico específico (máx. 140 caracteres)", "tag": null },
    { "text": "Limitação 4 — [pilar] — diagnóstico específico (máx. 140 caracteres)", "tag": null }
  ],
  "proposals": [
    "Proposta 1 — ação concreta e mensurável (máx. 140 caracteres)",
    "Proposta 2 — ação concreta e mensurável (máx. 140 caracteres)",
    "Proposta 3 — ação concreta e mensurável (máx. 140 caracteres)",
    "Proposta 4 — ação concreta e mensurável (máx. 140 caracteres)"
  ],
  "referenceName": "Nome REAL e verificável do profissional referência (COLOQUE PERFIS DE REFERÊNCIA REAIS, PERFIS QUE FAÇAM SENTIDO DE FATO)",
  "referenceHandle": "@handle_real_e_verificavel_no_instagram",
  "referenceCaseText": "O que esse profissional faz bem e como serve de modelo — SÓ se tiver certeza que o perfil existe (máx. 150 caracteres)"
}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CHECKLIST FINAL (verifique antes de responder)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
☐ Todos os números (posts, seguidores, seguindo) foram extraídos da imagem, não inventados?
☐ O profissional de referência é uma pessoa real com perfil ativo que você tem certeza que existe? (COLOQUE PERFIS DE REFERÊNCIA REAIS, PERFIS QUE FAÇAM SENTIDO DE FATO!)
☐ Se houve dúvida sobre a referência, usou "A definir" em vez de inventar?
☐ Cada ponto forte/fraco/proposta está dentro do limite de 140 caracteres?
☐ O JSON é válido e pode ser parseado sem erros?
☐ Nenhuma informação foi fabricada ou assumida sem evidência visual?`;

    navigator.clipboard.writeText(prompt).then(() => {
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2000);
    });
  };

  // Import JSON from Claude response
  const handleImportAI = () => {
    try {
      // Find JSON block {...} inside text
      const regex = /\{[\s\S]*\}/;
      const match = aiInput.match(regex);
      if (!match) {
        throw new Error("Nenhum objeto JSON válido encontrado na resposta. Certifique-se de copiar a resposta completa do Claude contendo a estrutura { ... }.");
      }

      const parsed = JSON.parse(match[0]);

      // Basic structure validation
      const required = ["clientName", "instagramHandle", "clientDescription", "posts", "followers", "following", "ratioAlertText", "strengths", "issues", "proposals"];
      for (const field of required) {
        if (!(field in parsed)) {
          throw new Error(`O JSON gerado pela IA está incompleto (campo '${field}' ausente).`);
        }
      }

      // Save current as backup before applying
      setBackupData(data);
      setData(parsed);
      setAiInput("");
      setImportStatus({ type: "success", msg: "Diagnóstico importado com sucesso da IA!" });
      setTimeout(() => setImportStatus({ type: null, msg: "" }), 4000);
    } catch (e: any) {
      setImportStatus({ type: "error", msg: e.message || "Erro desconhecido ao processar o JSON." });
    }
  };

  // Undo import
  const handleUndo = () => {
    if (backupData) {
      const current = data;
      setData(backupData);
      setBackupData(current); // Swaps them so clicking undo again toggles back!
      setImportStatus({ type: "success", msg: "Relatório anterior restaurado!" });
      setTimeout(() => setImportStatus({ type: null, msg: "" }), 4000);
    }
  };

  // Export JSON file
  const handleExportJSON = () => {
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(JSON.stringify(data, null, 2))}`;
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", jsonString);
    downloadAnchor.setAttribute("download", `diagnostico_${data.instagramHandle.replace("@", "") || "cliente"}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Import JSON file
  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileReader = new FileReader();
    if (e.target.files && e.target.files[0]) {
      fileReader.readAsText(e.target.files[0], "UTF-8");
      fileReader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target?.result as string);
          setBackupData(data);
          setData(parsed);
          setImportStatus({ type: "success", msg: "Arquivo JSON importado com sucesso!" });
          setTimeout(() => setImportStatus({ type: null, msg: "" }), 4000);
        } catch (err) {
          setImportStatus({ type: "error", msg: "Erro ao ler arquivo JSON. Formato inválido." });
        }
      };
    }
  };

  // Reset to default
  const handleResetDefault = () => {
    if (window.confirm("Tem certeza que deseja restaurar o diagnóstico padrão (Greicy Lima)? Seu trabalho atual será salvo no backup.")) {
      setBackupData(data);
      setData(DEFAULT_DATA);
    }
  };

  // Helper additions for lists
  const addStrength = () => {
    setData(prev => ({ ...prev, strengths: [...prev.strengths, "Novo ponto forte"] }));
  };

  const removeStrength = (idx: number) => {
    setData(prev => ({ ...prev, strengths: prev.strengths.filter((_, i) => i !== idx) }));
  };

  const addIssue = () => {
    setData(prev => ({ ...prev, issues: [...prev.issues, { text: "Nova limitação", tag: null }] }));
  };

  const removeIssue = (idx: number) => {
    setData(prev => ({ ...prev, issues: prev.issues.filter((_, i) => i !== idx) }));
  };

  const addProposal = () => {
    setData(prev => ({ ...prev, proposals: [...prev.proposals, "Nova proposta"] }));
  };

  const removeProposal = (idx: number) => {
    setData(prev => ({ ...prev, proposals: prev.proposals.filter((_, i) => i !== idx) }));
  };

  return (
    <>
      {/* ── Print styles injected in <head> ── */}
      <style>{`
        @media print {
          @page { size: A4 portrait; margin: 0; }
          html, body { margin: 0; padding: 0; background: #0d0b14 !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          .no-print { display: none !important; }
          .page-shell { position: static !important; height: auto !important; overflow: visible !important; background: #0d0b14 !important; }
          .print-page { position: static !important; box-shadow: none !important; margin: 0 !important; width: 210mm !important; height: 297mm !important; max-height: 297mm !important; overflow: hidden !important; transform: none !important; }
          [contenteditable]:focus { ring: none !important; outline: none !important; }
        }
        [contenteditable]:hover { background: rgba(232,85,200,0.04); border-radius: 2px; cursor: text; }
        [contenteditable]:focus { background: rgba(232,85,200,0.07); border-radius: 2px; }
      `}</style>

      {/* ── Settings toggle button (top-right) ── */}
      <button
        onClick={() => setIsPanelOpen(!isPanelOpen)}
        className="no-print fixed top-4 right-4 z-50 flex items-center justify-center gap-1.5 bg-[#e855c8] hover:bg-[#d040b5] transition-colors text-white text-[11px] font-semibold px-3 py-2 rounded-full shadow-xl border border-white/10"
      >
        <Settings size={13} className={isPanelOpen ? "rotate-90 transition-transform duration-300" : "transition-transform duration-300"} />
        {isPanelOpen ? "Fechar Painel" : "Painel & IA"}
      </button>

      {/* ── Floating toolbar ── */}
      <div className="no-print fixed top-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 bg-[#1a1530]/90 backdrop-blur-md border border-white/10 rounded-full px-3 py-1.5 shadow-xl">
        <Pencil size={12} className="text-[#e855c8]" />
        <span className="hidden sm:inline text-[11px] text-white/60 mr-1">Clique em qualquer texto para editar</span>
        <button
          onClick={() => window.print()}
          className="flex items-center gap-1.5 bg-[#e855c8] hover:bg-[#d040b5] transition-colors text-white text-[11px] font-semibold px-3 py-1.5 rounded-full"
        >
          <Printer size={12} />
          <span className="hidden sm:inline">Salvar </span>PDF
        </button>
      </div>

      {/* ── Control Panel Sidebar (Drawer) ── */}
      <div
        className={`no-print fixed top-0 right-0 z-50 h-full w-full sm:w-[460px] bg-[#0e0a1b]/98 backdrop-blur-lg border-l border-white/10 shadow-2xl overflow-y-auto transform transition-transform duration-300 ease-in-out flex flex-col font-['DM_Sans',_sans-serif] text-white ${isPanelOpen ? "translate-x-0" : "translate-x-full"
          }`}
      >
        {/* Header */}
        <div className="p-5 border-b border-white/10 flex items-center justify-between bg-[#140f25]/50">
          <div className="flex items-center gap-2">
            <Sparkles size={16} className="text-[#e855c8]" />
            <h2 className="text-sm font-bold tracking-wide uppercase">Configuração & IA</h2>
          </div>
          <button
            onClick={() => setIsPanelOpen(false)}
            className="p-1 hover:bg-white/10 rounded-full transition-colors text-white/60 hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 p-5 space-y-6">
          {/* Status Messages */}
          {importStatus.type && (
            <div
              className={`p-3 rounded-lg text-xs font-semibold ${importStatus.type === "success"
                ? "bg-[#1d9e75]/15 border border-[#1d9e75]/30 text-[#34d49e]"
                : "bg-[#e24b4a]/15 border border-[#e24b4a]/30 text-[#f07070]"
                }`}
            >
              {importStatus.msg}
            </div>
          )}

          {/* AI Integration Section */}
          <div className="space-y-3 bg-white/4 border border-white/5 rounded-xl p-4">
            <h3 className="text-[12px] font-bold text-[#e855c8] uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles size={12} />
              Integração com Claude (IA)
            </h3>
            <p className="text-[11px] text-white/50 leading-relaxed">
              1. Envie um print do perfil do Instagram no Claude.<br />
              2. Copie o prompt de imagem abaixo e cole no Claude.<br />
              3. Cole a resposta do Claude na caixa abaixo.
            </p>

            <button
              onClick={handleCopyPrompt}
              className="w-full flex items-center justify-center gap-1.5 bg-[#e855c8]/15 hover:bg-[#e855c8]/25 border border-[#e855c8]/30 transition-all text-[#e855c8] text-xs font-bold py-2 rounded-lg"
            >
              {copiedPrompt ? <Check size={14} /> : <Copy size={14} />}
              {copiedPrompt ? "Prompt Copiado!" : "1. Copiar Prompt de Print"}
            </button>

            <div className="space-y-1.5 pt-1">
              <label className="text-[10px] text-white/60 font-semibold uppercase tracking-wider block">
                2. Colar Resposta do Claude:
              </label>
              <textarea
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                placeholder="Cole o texto gerado pelo Claude aqui... O sistema extrairá o JSON de análise automaticamente."
                className="w-full h-24 bg-[#0d0a14]/60 border border-white/10 rounded-lg p-2.5 text-xs text-white/90 placeholder-white/30 focus:outline-none focus:ring-1 focus:ring-[#e855c8]/50 resize-none font-mono"
              />
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleImportAI}
                disabled={!aiInput.trim()}
                className="flex-1 bg-[#e855c8] hover:bg-[#d040b5] disabled:opacity-50 disabled:hover:bg-[#e855c8] transition-colors text-white text-xs font-bold py-2 rounded-lg"
              >
                Importar Dados da IA
              </button>

              {backupData && (
                <button
                  onClick={handleUndo}
                  title="Desfazer Importação (Restaurar Anterior)"
                  className="px-3 bg-white/10 hover:bg-white/18 border border-white/10 transition-colors rounded-lg flex items-center justify-center text-white"
                >
                  <Undo2 size={14} />
                </button>
              )}
            </div>
          </div>

          {/* Manual Editing Form */}
          <div className="space-y-4">
            <h3 className="text-[12px] font-bold text-white/80 uppercase tracking-wider border-b border-white/5 pb-1">
              Edição Manual
            </h3>

            {/* Profile Info */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[9.5px] text-white/50 uppercase font-semibold tracking-wider">Nome</label>
                <input
                  type="text"
                  value={data.clientName}
                  onChange={(e) => setData(p => ({ ...p, clientName: e.target.value }))}
                  className="w-full bg-[#0d0a14]/60 border border-white/10 rounded-md px-2.5 py-1.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#e855c8]/40"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[9.5px] text-white/50 uppercase font-semibold tracking-wider">Instagram</label>
                <input
                  type="text"
                  value={data.instagramHandle}
                  onChange={(e) => setData(p => ({ ...p, instagramHandle: e.target.value }))}
                  className="w-full bg-[#0d0a14]/60 border border-white/10 rounded-md px-2.5 py-1.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#e855c8]/40"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[9.5px] text-white/50 uppercase font-semibold tracking-wider">Descrição / Especialidade</label>
              <input
                type="text"
                value={data.clientDescription}
                onChange={(e) => setData(p => ({ ...p, clientDescription: e.target.value }))}
                className="w-full bg-[#0d0a14]/60 border border-white/10 rounded-md px-2.5 py-1.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#e855c8]/40"
              />
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-2">
              <div className="space-y-1">
                <label className="text-[9.5px] text-white/50 uppercase font-semibold tracking-wider">Posts</label>
                <input
                  type="text"
                  value={data.posts}
                  onChange={(e) => setData(p => ({ ...p, posts: e.target.value }))}
                  className="w-full bg-[#0d0a14]/60 border border-white/10 rounded-md px-2 py-1.5 text-xs text-center text-white focus:outline-none focus:ring-1 focus:ring-[#e855c8]/40"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[9.5px] text-white/50 uppercase font-semibold tracking-wider">Seguidores</label>
                <input
                  type="text"
                  value={data.followers}
                  onChange={(e) => setData(p => ({ ...p, followers: e.target.value }))}
                  className="w-full bg-[#0d0a14]/60 border border-white/10 rounded-md px-2 py-1.5 text-xs text-center text-white focus:outline-none focus:ring-1 focus:ring-[#e855c8]/40"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[9.5px] text-white/50 uppercase font-semibold tracking-wider">Seguindo</label>
                <input
                  type="text"
                  value={data.following}
                  onChange={(e) => setData(p => ({ ...p, following: e.target.value }))}
                  className="w-full bg-[#0d0a14]/60 border border-white/10 rounded-md px-2 py-1.5 text-xs text-center text-white focus:outline-none focus:ring-1 focus:ring-[#e855c8]/40"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[9.5px] text-white/50 uppercase font-semibold tracking-wider">Aviso da Proporção (Alerta)</label>
              <textarea
                value={data.ratioAlertText}
                onChange={(e) => setData(p => ({ ...p, ratioAlertText: e.target.value }))}
                className="w-full h-14 bg-[#0d0a14]/60 border border-white/10 rounded-md p-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#e855c8]/40 resize-none"
              />
            </div>

            {/* Strengths Edit list */}
            <div className="space-y-2">
              <div className="flex justify-between items-center border-b border-white/5 pb-1">
                <label className="text-[10.5px] text-white/60 font-bold uppercase tracking-wider">Pontos Fortes</label>
                <button
                  onClick={addStrength}
                  className="text-[10px] text-[#34d49e] hover:text-[#34d49e]/80 flex items-center gap-0.5"
                >
                  <Plus size={10} /> Adicionar
                </button>
              </div>
              {data.strengths.map((str, idx) => (
                <div key={idx} className="flex gap-2">
                  <input
                    type="text"
                    value={str}
                    onChange={(e) => {
                      const copy = [...data.strengths];
                      copy[idx] = e.target.value;
                      setData(p => ({ ...p, strengths: copy }));
                    }}
                    className="flex-1 bg-[#0d0a14]/60 border border-white/10 rounded-md px-2.5 py-1 text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#e855c8]/40"
                  />
                  <button
                    onClick={() => removeStrength(idx)}
                    className="p-1 text-[#f07070] hover:bg-white/5 rounded transition-colors"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
            </div>

            {/* Issues Edit list */}
            <div className="space-y-2">
              <div className="flex justify-between items-center border-b border-white/5 pb-1">
                <label className="text-[10.5px] text-white/60 font-bold uppercase tracking-wider">Limitações (Pontos Fracos)</label>
                <button
                  onClick={addIssue}
                  className="text-[10px] text-[#f07070] hover:text-[#f07070]/80 flex items-center gap-0.5"
                >
                  <Plus size={10} /> Adicionar
                </button>
              </div>
              {data.issues.map((issue, idx) => (
                <div key={idx} className="space-y-1 border border-white/5 rounded-lg p-2 bg-[#0d0a14]/20">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={issue.text}
                      onChange={(e) => {
                        const copy = [...data.issues];
                        copy[idx] = { ...copy[idx], text: e.target.value };
                        setData(p => ({ ...p, issues: copy }));
                      }}
                      className="flex-1 bg-[#0d0a14]/60 border border-white/10 rounded-md px-2.5 py-1 text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#e855c8]/40"
                    />
                    <button
                      onClick={() => removeIssue(idx)}
                      className="p-1 text-[#f07070] hover:bg-white/5 rounded transition-colors"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] text-white/40 uppercase font-semibold">Prioridade:</span>
                    <select
                      value={issue.tag || ""}
                      onChange={(e) => {
                        const copy = [...data.issues];
                        copy[idx] = { ...copy[idx], tag: e.target.value || null };
                        setData(p => ({ ...p, issues: copy }));
                      }}
                      className="bg-[#0d0a14] border border-white/10 text-[9px] text-white/70 rounded px-1 py-0.5 focus:outline-none"
                    >
                      <option value="">Nenhuma</option>
                      <option value="prioridade alta">Prioridade Alta</option>
                      <option value="prioridade média">Prioridade Média</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>

            {/* Proposals Edit list */}
            <div className="space-y-2">
              <div className="flex justify-between items-center border-b border-white/5 pb-1">
                <label className="text-[10.5px] text-white/60 font-bold uppercase tracking-wider">Propostas</label>
                <button
                  onClick={addProposal}
                  className="text-[10px] text-[#6aadff] hover:text-[#6aadff]/80 flex items-center gap-0.5"
                >
                  <Plus size={10} /> Adicionar
                </button>
              </div>
              {data.proposals.map((prop, idx) => (
                <div key={idx} className="flex gap-2">
                  <input
                    type="text"
                    value={prop}
                    onChange={(e) => {
                      const copy = [...data.proposals];
                      copy[idx] = e.target.value;
                      setData(p => ({ ...p, proposals: copy }));
                    }}
                    className="flex-1 bg-[#0d0a14]/60 border border-white/10 rounded-md px-2.5 py-1 text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#e855c8]/40"
                  />
                  <button
                    onClick={() => removeProposal(idx)}
                    className="p-1 text-[#f07070] hover:bg-white/5 rounded transition-colors"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
            </div>

            {/* Reference Case */}
            <div className="space-y-2">
              <label className="text-[10.5px] text-white/60 font-bold uppercase tracking-wider border-b border-white/5 pb-1 block">
                Profissional de Referência
              </label>
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-[8.5px] text-white/40 uppercase font-semibold">Nome Ref.</label>
                  <input
                    type="text"
                    value={data.referenceName}
                    onChange={(e) => setData(p => ({ ...p, referenceName: e.target.value }))}
                    className="w-full bg-[#0d0a14]/60 border border-white/10 rounded-md px-2.5 py-1 text-xs text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[8.5px] text-white/40 uppercase font-semibold">Instagram Ref.</label>
                  <input
                    type="text"
                    value={data.referenceHandle}
                    onChange={(e) => setData(p => ({ ...p, referenceHandle: e.target.value }))}
                    className="w-full bg-[#0d0a14]/60 border border-white/10 rounded-md px-2.5 py-1 text-xs text-white"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[8.5px] text-white/40 uppercase font-semibold">Caso da Referência</label>
                <textarea
                  value={data.referenceCaseText}
                  onChange={(e) => setData(p => ({ ...p, referenceCaseText: e.target.value }))}
                  className="w-full h-16 bg-[#0d0a14]/60 border border-white/10 rounded-md p-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#e855c8]/40 resize-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-white/10 bg-[#140f25]/50 grid grid-cols-2 gap-2 text-center">
          <button
            onClick={handleExportJSON}
            className="flex items-center justify-center gap-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-xs font-semibold py-2 text-white/80 hover:text-white"
          >
            Exportar JSON
          </button>

          <label className="flex items-center justify-center gap-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-xs font-semibold py-2 text-white/80 hover:text-white cursor-pointer">
            Importar JSON
            <input
              type="file"
              accept=".json"
              onChange={handleImportFile}
              className="hidden"
            />
          </label>

          <button
            onClick={handleResetDefault}
            className="col-span-2 mt-1 text-[9.5px] text-white/40 hover:text-white/60 uppercase font-bold tracking-wider"
          >
            Restaurar Dados Originais (Greicy)
          </button>
        </div>
      </div>

      {/* ── Page wrapper ── */}
      <div className="page-shell relative bg-[#1a1628] overflow-hidden" style={{ height: '100svh' }}>
        <div
          ref={docRef}
          className="print-page absolute bg-[#0d0b14] font-['DM_Sans',_'Inter',_sans-serif] overflow-hidden shadow-2xl"
          style={{
            width: "794px",
            height: "1123px",
            top: 0,
            left: "50%",
            transform: `translateX(-50%) scale(${scale})`,
            transformOrigin: 'top center',
          }}
        >
          {/* ── HERO ── */}
          <div className="relative" style={{ height: "210px" }}>
            <ImageWithFallback
              src={heroBg}
              alt="Abstract purple and blue background"
              className="absolute inset-0 w-full h-full object-cover"
              style={{ opacity: 0.55 }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0d0b14]/10 via-[#0d0b14]/50 to-[#0d0b14]" />

            {/* Agency bar */}
            <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-8 pt-6">
              <div className="flex items-center gap-2">
                <ImageWithFallback src={cesetLogo} alt="cêset logo" className="w-7 h-7 rounded-md object-cover" />
                <E as="span" className="text-[12px] font-semibold text-white/75 tracking-wide">cêset</E>
              </div>
              <E as="span" className="text-[9.5px] text-white/35 tracking-[0.14em] uppercase">diagnóstico · maio 2026</E>
            </div>

            {/* Identity */}
            <div className="absolute bottom-5 left-8 right-8">
              <div className="inline-flex items-center gap-1.5 bg-white/6 border border-white/10 rounded-full px-2.5 py-0.5 mb-2.5">
                <span className="w-1 h-1 rounded-full bg-[#e855c8]" />
                <E as="span" className="text-[9px] text-white/45 tracking-[0.14em] uppercase">Diagnóstico de Presença Digital</E>
              </div>
              <h1 className="text-[22px] font-semibold text-white tracking-tight leading-none mb-1">
                <E onChange={(val) => setData(p => ({ ...p, clientName: val }))}>{data.clientName}</E>
                <E as="span" onChange={(val) => setData(p => ({ ...p, instagramHandle: val }))} className="text-[#7a72a0] font-normal ml-2 text-[18px]">{data.instagramHandle}</E>
              </h1>
              <E as="p" block onChange={(val) => setData(p => ({ ...p, clientDescription: val }))} className="text-[11.5px] text-[#7a72a0]">{data.clientDescription}</E>
            </div>
          </div>

          {/* ── BODY ── */}
          <div className="px-8 space-y-2 max-h-[855px] overflow-hidden" style={{ marginTop: "12px" }}>

            {/* Stats + alert */}
            <div className="grid grid-cols-[1fr_1fr_1fr_2fr] gap-2 items-stretch">
              {[
                { val: data.posts, lbl: "posts", key: "posts" },
                { val: data.followers, lbl: "seguidores", key: "followers" },
                { val: data.following, lbl: "seguindo", key: "following" },
              ].map(({ val, lbl, key }) => (
                <div key={lbl} className="bg-white/4 border border-white/7 rounded-xl py-2.5 flex flex-col items-center justify-center text-center">
                  <E block onChange={(v) => setData(p => ({ ...p, [key]: v }))} className="text-[25px] font-bold text-white leading-none">{val}</E>
                  <E block className="text-[10.5px] text-[#8e85be] mt-1 uppercase tracking-wider font-semibold">{lbl}</E>
                </div>
              ))}
              <div className="bg-[#1e1008] border border-[#ba7517]/25 rounded-xl px-3.5 py-2 flex gap-2 items-center">
                <TrendingDown size={14} className="text-[#e8a04a] flex-shrink-0" />
                <E as="p" block onChange={(v) => setData(p => ({ ...p, ratioAlertText: v }))} className="text-[10px] text-[#a8743a] leading-[1.4]">
                  {data.ratioAlertText}
                </E>
              </div>
            </div>

            {/* Strengths & Issues Grid */}
            <div className="grid grid-cols-2 gap-2">
              {/* Strengths */}
              <SectionCard color="green" icon={CheckCircle2} label="O que já está funcionando">
                <EditableList
                  color="green"
                  items={data.strengths.map(t => ({ text: t }))}
                  onChange={(idx, val) => {
                    setData(prev => {
                      const copy = [...prev.strengths];
                      copy[idx] = val;
                      return { ...prev, strengths: copy };
                    });
                  }}
                />
              </SectionCard>

              {/* Issues */}
              <SectionCard color="red" icon={AlertTriangle} label="O que está limitando o crescimento">
                <EditableList
                  color="red"
                  items={data.issues}
                  onChange={(idx, val) => {
                    setData(prev => {
                      const copy = [...prev.issues];
                      copy[idx] = { ...copy[idx], text: val };
                      return { ...prev, issues: copy };
                    });
                  }}
                />
              </SectionCard>
            </div>

            {/* Proposals */}
            <SectionCard color="blue" icon={Lightbulb} label="O que faríamos pelo perfil">
              <EditableList
                color="blue"
                items={data.proposals.slice(0, 3).map(t => ({ text: t }))}
                onChange={(idx, val) => {
                  if (idx < 3) {
                    setData(prev => {
                      const copy = [...prev.proposals];
                      copy[idx] = val;
                      return { ...prev, proposals: copy };
                    });
                  }
                }}
                extra={
                  <div className="mt-1 bg-[#060e1a] border border-[#378add]/18 rounded-lg px-3 py-2">
                    <div className="flex items-center gap-1.5 mb-1">
                      <Star size={10} className="text-[#6aadff]" />
                      <E as="span" onChange={(v) => setData(p => ({ ...p, referenceName: v }))} className="text-[9px] font-semibold text-[#6aadff] tracking-[0.1em] uppercase">
                        Referência — {data.referenceName} · {data.referenceHandle}
                      </E>
                    </div>
                    <E as="p" block onChange={(v) => setData(p => ({ ...p, referenceCaseText: v }))} className="text-[9.5px] text-[#4a7ab0] leading-[1.4]">
                      {data.referenceCaseText}
                    </E>
                  </div>
                }
              />
            </SectionCard>
          </div>

          {/* ── FOOTER ── */}
          <div
            className="absolute bottom-5 left-8 right-8 flex items-center justify-between"
            style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "8px" }}
          >
            <div className="flex items-center gap-1.5">
              <ImageWithFallback src={cesetLogo} alt="cêset" className="w-5 h-5 rounded object-cover" />
              <E as="span" className="text-[9.5px] text-[#3a3260] font-medium">cêset · gestão de presença digital</E>
            </div>
            <E as="span" className="text-[9.5px] text-[#2e2a50]">maio 2026</E>
          </div>
        </div>
      </div>
    </>
  );
}
