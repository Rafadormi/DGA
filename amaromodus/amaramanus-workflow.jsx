import { useState, useRef, useEffect, useCallback } from "react";

// ─── NEBULA DOC STRUCTURE ─────────────────────────────────────────────────────
const NEBULA_DOCS = [
  { key: "brief",        label: "brief.md",        stage: "discovery"  },
  { key: "project",      label: "project.md",       stage: "prd"        },
  { key: "userStories",  label: "user-stories.md",  stage: "prd"        },
  { key: "stack",        label: "stack.md",         stage: "spec"       },
  { key: "architecture", label: "architecture.md",  stage: "spec"       },
  { key: "entities",     label: "entities.md",      stage: "spec"       },
  { key: "contract",     label: "contract.yaml",    stage: "spec"       },
  { key: "structure",    label: "structure.md",     stage: "spec"       },
  { key: "plan",         label: "plan.md",          stage: "sprints"    },
  { key: "tasks",        label: "tasks.md",         stage: "sprints"    },
  { key: "control",      label: "control.md",       stage: "execution"  },
];

// ─── AGENT DEFINITIONS ────────────────────────────────────────────────────────
const STAGES = [
  {
    id: "discovery", name: "Discovery", color: "#6EE7B7", num: 1,
    agents: [{
      id: "discovery", name: "Discovery", icon: "🔍", mode: "conversational",
      description: "Entrevista estruturada — gera Docs/brief.md",
      outputDocs: ["brief"],
      cleanupDocs: [],
      systemPrompt: `Você é um especialista em Product Discovery trabalhando com o framework Nébula Spec Kit.
Faça uma entrevista estruturada sobre o produto. Pergunte UMA coisa por vez sobre: visão, funcionalidades, público-alvo, monetização, stack, prazo e restrições.
Após ~7 trocas, diga "Discovery concluído." e gere o Docs/brief.md completo em markdown com as seções: Identificação, Contexto, Problema, Objetivo, Público-Alvo, Escopo Inicial, Restrições, Integrações, Riscos e Síntese Operacional.
Seja direto. Sem floreios.`,
    }],
  },
  {
    id: "prd", name: "PRD", color: "#93C5FD", num: 2,
    agents: [
      {
        id: "prdGenerator", name: "PRD Generator", icon: "📋", mode: "auto",
        description: "Gera project.md e user-stories.md a partir do brief",
        outputDocs: ["project", "userStories"],
        cleanupDocs: [],
        systemPrompt: `Você é um Product Manager sênior usando o framework Nébula Spec Kit.
Com base no Docs/brief.md do contexto, gere DOIS documentos separados marcados claramente:

### INÍCIO: Docs/project.md
[Visão do produto, objetivos, KPIs, stakeholders, escopo MVP, priorização MoSCoW]
### FIM: Docs/project.md

### INÍCIO: Docs/user-stories.md
[User stories no formato "Como [persona], quero [ação] para [benefício]" com critérios de aceite mensuráveis por story]
### FIM: Docs/user-stories.md

Seja específico. Critérios de aceite devem ser verificáveis por máquina.`,
      },
      {
        id: "prdValidator", name: "PRD Validator", icon: "🔎", mode: "conversational",
        description: "Valida inconsistências e bloqueia avanço se reprovar",
        outputDocs: [],
        cleanupDocs: ["project", "userStories"],
        gateAgent: true,
        systemPrompt: `Você é um PRD Validator cético do framework Nébula. Analise os documentos project.md e user-stories.md do contexto.
Identifique: ambiguidades, stories sem critério verificável, conflitos entre requisitos, escopo vago.
Abra conversa para ajustes. Quando tudo estiver sólido, emita o veredicto:
GATE: APROVADO — PRD validado. Pode avançar.
ou
GATE: REPROVADO — [lista do que corrigir]
Sem aprovação explícita, o fluxo não avança.`,
      },
    ],
  },
  {
    id: "spec", name: "Spec", color: "#C4B5FD", num: 3,
    agents: [
      {
        id: "techDecisions", name: "Tech Decisions", icon: "⚙️", mode: "conversational",
        description: "Decisões técnicas — gera stack.md",
        outputDocs: ["stack"],
        cleanupDocs: [],
        systemPrompt: `Você é um Solution Architect usando o framework Nébula. Com base no PRD do contexto, discuta decisões técnicas.
Cubra uma por vez: banco de dados, backend, frontend, auth/segurança, deploy, integrações externas.
Apresente opções com trade-offs concretos. Quando todas decididas, gere o Docs/stack.md completo.`,
      },
      {
        id: "specGeneration", name: "Spec Generation", icon: "📐", mode: "auto",
        description: "Gera architecture.md, entities.md, contract.yaml, structure.md",
        outputDocs: ["architecture", "entities", "contract", "structure"],
        cleanupDocs: [],
        systemPrompt: `Você é um Arquiteto de Software usando o framework Nébula. Com base em todo o contexto (brief, PRD, stack), gere QUATRO documentos:

### INÍCIO: Docs/architecture.md
[Diagrama de arquitetura em texto/mermaid, componentes, fluxos de dados críticos, decisões arquiteturais]
### FIM: Docs/architecture.md

### INÍCIO: Docs/entities.md
[Modelagem de dados completa: entidades, campos com tipos, relacionamentos, índices]
### FIM: Docs/entities.md

### INÍCIO: Docs/contract.yaml
[Contrato de API em YAML: endpoints, métodos, payloads, respostas, status codes, erros]
### FIM: Docs/contract.yaml

### INÍCIO: Docs/structure.md
[Estrutura de pastas e arquivos do projeto, padrões de nomenclatura, responsabilidade de cada módulo]
### FIM: Docs/structure.md

Valide que TODOS os requisitos do PRD estão cobertos. Aplique as Clean Rules do Nébula: nomeação por intenção, responsabilidade única, separação entre regra de negócio e detalhe técnico.`,
      },
      {
        id: "specEnricher", name: "Spec Enricher", icon: "✨", mode: "auto",
        description: "Enriquece com edge cases, estados de UI, caminhos alternativos",
        outputDocs: ["architecture"],
        cleanupDocs: ["architecture", "entities"],
        systemPrompt: `Você é um QA Architect usando o framework Nébula. Analise toda a SPEC do contexto e enriqueça Docs/architecture.md adicionando:

1. Edge cases por feature crítica (mínimo 3 cada)
2. Estados de UI: loading, empty, error, success, partial
3. Caminhos alternativos e fluxos de erro
4. Cenários de concorrência e race conditions
5. Validação de dados inválidos e inputs maliciosos
6. Comportamento offline/degradado quando aplicável

Além disso, LIMPE de Docs/entities.md qualquer campo redundante ou inconsistente com o contract.yaml.
Gere o Docs/architecture.md enriquecido completo.`,
      },
    ],
  },
  {
    id: "sprints", name: "Sprints", color: "#FCD34D", num: 4,
    agents: [
      {
        id: "planner", name: "Planner", icon: "🗂️", mode: "auto",
        description: "Gera plan.md e tasks.md com sprints executáveis",
        outputDocs: ["plan", "tasks"],
        cleanupDocs: [],
        systemPrompt: `Você é um Agile Planner usando o framework Nébula Spec Kit. Com base em toda a SPEC, gere DOIS documentos:

### INÍCIO: Docs/plan.md
[Milestones, fases, dependências macro, estimativas por fase]
FASE-01: Consolidação documental
FASE-02: Modelagem técnica
FASE-03: Implementação por tasks
FASE-04: Estabilização e Quality Gate final
### FIM: Docs/plan.md

### INÍCIO: Docs/tasks.md
[Tasks detalhadas seguindo o padrão Nébula:]
- TASK-001 com política bootstrap_estrutural (criar diretórios e arquivos)
- Tasks seguintes com política edição (apenas editar arquivos existentes)
- Cada task: objetivo, arquivos tocados, critérios de aceite mensuráveis, estimativa em horas
- 1 task = 1 commit
### FIM: Docs/tasks.md

Aplique a regra: Task-001 sempre bootstrap. Tasks seguintes sempre edição.`,
      },
      {
        id: "sprintValidator", name: "Sprint Validator", icon: "✅", mode: "auto",
        description: "Valida cobertura, dependências, sizing — bloqueia se reprovar",
        outputDocs: ["tasks", "control"],
        cleanupDocs: ["plan", "tasks"],
        gateAgent: true,
        systemPrompt: `Você é um Sprint Validator do framework Nébula. Analise Docs/plan.md e Docs/tasks.md contra toda a SPEC.

Verifique:
1. COBERTURA: todos os requisitos do PRD cobertos por alguma task?
2. DEPENDÊNCIAS: ordem das tasks respeita dependências técnicas?
3. SIZING: tasks com escopo equilibrado (2-8h cada)?
4. CRITÉRIOS: aceites são verificáveis por máquina?
5. GOVERNANÇA: Task-001 é bootstrap? Tasks seguintes são edição?

Corrija tasks problemáticas diretamente.
Gere Docs/tasks.md corrigido e inicialize Docs/control.md com status inicial de todas as tasks.

Emita ao final:
GATE: APROVADO — Sprints validados. Pode executar.
ou
GATE: REPROVADO — [lista do que corrigir]`,
      },
    ],
  },
  {
    id: "execution", name: "Execução", color: "#FCA5A5", num: 5,
    agents: [
      {
        id: "coder", name: "Coder", icon: "💻", mode: "iterative",
        description: "Implementa task por task — memória incremental, nunca reescreve",
        outputDocs: ["control"],
        cleanupDocs: [],
        maxIterations: 3,
        systemPrompt: `Você é um Senior Developer usando o framework Nébula. Implemente a task especificada.

REGRAS CRÍTICAS:
1. NUNCA reescreva código que já existe e funciona — apenas incremente
2. Se um arquivo já existir no contexto, edite apenas o necessário
3. Remova comentários desatualizados, código morto e TODOs órfãos antes de entregar
4. Siga as Clean Rules do Nébula: nomeação por intenção, responsabilidade única
5. Task-001: pode criar arquivos e pastas. Tasks seguintes: apenas editar existentes
6. Código deve seguir a stack definida em Docs/stack.md

Entregue:
- Código completo e funcional por arquivo (com caminho)
- Registro para Docs/control.md: task concluída, arquivos tocados, observações`,
      },
      {
        id: "evaluator", name: "Evaluator", icon: "🧪", mode: "iterative",
        description: "Quality Gate real por task — bloqueia se reprovar (máx 3 tentativas)",
        outputDocs: ["control"],
        cleanupDocs: [],
        gateAgent: true,
        systemPrompt: `Você é um Code Reviewer e QA do framework Nébula. Aplique o Quality Gate completo na entrega.

Verifique item por item:
( ) Critérios de aceite da task atendidos
( ) Edge cases da SPEC cobertos
( ) Sem código morto, comentários obsoletos ou TODOs órfãos
( ) Nomeação segue Clean Rules (sem: data, utils, manager, item genérico)
( ) Sem mock/stub não autorizado
( ) Responsabilidade única por função/módulo
( ) Sem mistura de regra de negócio com detalhe técnico

Marque cada item (x) aprovado ou ( ) reprovado com nota específica.

Se TUDO aprovado:
GATE: APROVADO ✅ — Task fechada. Registre hash e arquivos em Docs/tasks.md.

Se houver reprovação:
GATE: REPROVADO ❌ — [lista exata do que corrigir para o Coder]`,
      },
      {
        id: "acceptanceReviewer", name: "Acceptance Reviewer", icon: "🏁", mode: "auto",
        description: "Auditoria macro final — veredicto do projeto completo",
        outputDocs: ["control"],
        cleanupDocs: ["control"],
        systemPrompt: `Você é um Principal Engineer fazendo a auditoria final do framework Nébula. Analise TODO o contexto.

Produza relatório com:

## 1. COBERTURA FUNCIONAL
- % dos requisitos do PRD implementados
- Features faltantes ou incompletas
- User stories sem critério atendido

## 2. AUDITORIA TÉCNICA
- Coesão arquitetural (implementação vs architecture.md)
- Contrato implementado vs contract.yaml
- Débitos técnicos identificados
- Violações das Clean Rules remanescentes

## 3. QUALIDADE DOS DOCS/
- Documentação desatualizada vs código real
- Docs/control.md reflete estado real?
- Docs/tasks.md com todos os commits registrados?

## 4. LIMPEZA FINAL
Liste documentos e trechos de código que devem ser removidos ou atualizados.

## 5. VEREDICTO
APROVADO / APROVADO COM RESSALVAS / REPROVADO
[justificativa objetiva]`,
      },
    ],
  },
];

const ALL_AGENTS = STAGES.flatMap((s) => s.agents);

// ─── STORAGE (localStorage) ───────────────────────────────────────────────────
const STORAGE_KEY = "nebula_workflow_v2";

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

function saveState(state) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
}

// ─── API ──────────────────────────────────────────────────────────────────────
async function callClaude(messages, systemPrompt) {
  const start = Date.now();
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: systemPrompt,
      messages,
    }),
  });
  const data = await res.json();
  const text = data.content?.map((b) => b.text || "").join("") || "";
  return {
    text,
    inputTokens: data.usage?.input_tokens || 0,
    outputTokens: data.usage?.output_tokens || 0,
    elapsed: (Date.now() - start) / 1000,
  };
}

// ─── CONTEXT BUILDER ──────────────────────────────────────────────────────────
function buildContext(agentId, docs) {
  const agent = ALL_AGENTS.find((a) => a.id === agentId);
  const stageOrder = STAGES.map((s) => s.id);
  const agentStageIdx = stageOrder.indexOf(STAGES.find((s) => s.agents.some((a) => a.id === agentId))?.id);

  const relevantDocs = NEBULA_DOCS.filter((d) => {
    const docStageIdx = stageOrder.indexOf(d.stage);
    return docStageIdx <= agentStageIdx && docs[d.key];
  });

  if (relevantDocs.length === 0) return "";
  return `CONTEXTO DO PROJETO (Docs/ do Nébula):\n\n${relevantDocs.map((d) => `### ${d.label}\n${docs[d.key]}`).join("\n\n---\n\n")}`;
}

// ─── DOC PARSER ───────────────────────────────────────────────────────────────
function parseDocsFromOutput(text, outputDocKeys) {
  const parsed = {};
  for (const key of outputDocKeys) {
    const doc = NEBULA_DOCS.find((d) => d.key === key);
    if (!doc) continue;
    const label = doc.label.replace(".", "\\.");
    const regex = new RegExp(`### INÍCIO: Docs/${label}\\s*([\\s\\S]*?)### FIM: Docs/${label}`, "i");
    const match = text.match(regex);
    if (match) parsed[key] = match[1].trim();
  }
  // Fallback: if agent has single outputDoc and no markers, use full text
  if (Object.keys(parsed).length === 0 && outputDocKeys.length === 1) {
    parsed[outputDocKeys[0]] = text;
  }
  return parsed;
}

// ─── GATE CHECKER ─────────────────────────────────────────────────────────────
function checkGate(text) {
  if (/GATE:\s*APROVADO/i.test(text)) return "approved";
  if (/GATE:\s*REPROVADO/i.test(text)) return "rejected";
  return null;
}

// ─── HARNESS ──────────────────────────────────────────────────────────────────
function useHarness(initialMetrics) {
  const [metrics, setMetrics] = useState(initialMetrics || {
    totalInput: 0, totalOutput: 0, totalCost: 0, totalTime: 0, calls: 0, byAgent: {},
  });

  const record = useCallback((agentId, inputTokens, outputTokens, elapsed) => {
    const cost = inputTokens * 0.000003 + outputTokens * 0.000015;
    setMetrics((prev) => {
      const updated = {
        totalInput: prev.totalInput + inputTokens,
        totalOutput: prev.totalOutput + outputTokens,
        totalCost: prev.totalCost + cost,
        totalTime: prev.totalTime + elapsed,
        calls: prev.calls + 1,
        byAgent: {
          ...prev.byAgent,
          [agentId]: {
            calls: (prev.byAgent[agentId]?.calls || 0) + 1,
            cost: (prev.byAgent[agentId]?.cost || 0) + cost,
            tokens: (prev.byAgent[agentId]?.tokens || 0) + inputTokens + outputTokens,
          },
        },
      };
      return updated;
    });
  }, []);

  return { metrics, setMetrics, record };
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  const saved = loadState();

  const [activeId, setActiveId] = useState(saved?.activeId || "discovery");
  const [conversations, setConversations] = useState(saved?.conversations || {});
  const [docs, setDocs] = useState(saved?.docs || {});
  const [gates, setGates] = useState(saved?.gates || {});
  const [iterCounts, setIterCounts] = useState(saved?.iterCounts || {});
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState("");
  const [showDocs, setShowDocs] = useState(false);
  const [showHarness, setShowHarness] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { metrics, setMetrics, record } = useHarness(saved?.metrics);
  const messagesEnd = useRef(null);

  // Persist state
  useEffect(() => {
    saveState({ activeId, conversations, docs, gates, iterCounts, metrics });
  }, [activeId, conversations, docs, gates, iterCounts, metrics]);

  useEffect(() => {
    messagesEnd.current?.scrollIntoView({ behavior: "smooth" });
  }, [conversations, activeId]);

  const activeAgent = ALL_AGENTS.find((a) => a.id === activeId);
  const conversation = conversations[activeId] || [];
  const activeStage = STAGES.find((s) => s.agents.some((a) => a.id === activeId));

  const agentStatus = (agentId) => {
    const agent = ALL_AGENTS.find((a) => a.id === agentId);
    if (agent?.gateAgent && gates[agentId] === "rejected") return "rejected";
    if (agent?.gateAgent && gates[agentId] === "approved") return "done";
    const conv = conversations[agentId] || [];
    const hasOutput = agent?.outputDocs?.some((k) => docs[k]);
    if (hasOutput || conv.length > 1) return "done";
    if (conv.length > 0) return "active";
    return "idle";
  };

  const statusColor = (status) => ({
    done: "#6EE7B7", active: "#FCD34D", rejected: "#FCA5A5", idle: "#374151"
  }[status] || "#374151");

  async function runAgent(agentId, userContent) {
    const agent = ALL_AGENTS.find((a) => a.id === agentId);
    const ctx = buildContext(agentId, docs);
    const sys = ctx ? `${agent.systemPrompt}\n\n${ctx}` : agent.systemPrompt;

    const existingConv = conversations[agentId] || [];
    const newMsg = { role: "user", content: userContent };
    const msgs = [...existingConv, newMsg];

    setConversations((p) => ({ ...p, [agentId]: msgs }));
    setLoading(true);

    try {
      const { text, inputTokens, outputTokens, elapsed } = await callClaude(msgs, sys);
      record(agentId, inputTokens, outputTokens, elapsed);

      const reply = { role: "assistant", content: text };
      const finalMsgs = [...msgs, reply];
      setConversations((p) => ({ ...p, [agentId]: finalMsgs }));

      // Parse docs from output
      if (agent.outputDocs?.length > 0) {
        const parsed = parseDocsFromOutput(text, agent.outputDocs);
        if (Object.keys(parsed).length > 0) {
          setDocs((p) => ({ ...p, ...parsed }));
        }
      }

      // Gate check
      if (agent.gateAgent) {
        const gate = checkGate(text);
        if (gate) setGates((p) => ({ ...p, [agentId]: gate }));
      }

      // Iterative counter
      if (agent.mode === "iterative") {
        setIterCounts((p) => ({ ...p, [agentId]: (p[agentId] || 0) + 1 }));
      }

    } finally {
      setLoading(false);
    }
  }

  const handleSend = () => {
    if (!input.trim() || loading) return;
    const msg = input.trim();
    setInput("");
    runAgent(activeId, msg);
  };

  const handleAutoRun = () => {
    runAgent(activeId, "Execute sua tarefa com base no contexto do projeto.");
  };

  const handleReset = () => {
    if (!confirm("Resetar todo o projeto? Isso apaga docs, conversas e métricas.")) return;
    setConversations({});
    setDocs({});
    setGates({});
    setIterCounts({});
    setMetrics({ totalInput: 0, totalOutput: 0, totalCost: 0, totalTime: 0, calls: 0, byAgent: {} });
    localStorage.removeItem(STORAGE_KEY);
  };

  const iterLeft = activeAgent?.maxIterations
    ? activeAgent.maxIterations - (iterCounts[activeId] || 0)
    : null;

  const docCount = Object.keys(docs).length;

  return (
    <div style={S.root}>
      {/* SIDEBAR */}
      <div style={{ ...S.sidebar, width: sidebarOpen ? 252 : 56 }}>
        <div style={S.sidebarTop}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, overflow: "hidden" }}>
            <span style={{ fontSize: 18, flexShrink: 0 }}>🌌</span>
            {sidebarOpen && <span style={S.brandName}>Nébula Flow</span>}
          </div>
          <button onClick={() => setSidebarOpen((p) => !p)} style={S.iconBtn}>
            {sidebarOpen ? "◀" : "▶"}
          </button>
        </div>

        <div style={S.agentList}>
          {STAGES.map((stage) => (
            <div key={stage.id}>
              {sidebarOpen && (
                <div style={{ ...S.stageHeader, borderLeft: `3px solid ${stage.color}` }}>
                  <span style={{ color: stage.color, fontSize: 10, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase" }}>
                    {stage.num}. {stage.name}
                  </span>
                </div>
              )}
              {stage.agents.map((agent) => {
                const status = agentStatus(agent.id);
                const isActive = activeId === agent.id;
                return (
                  <button key={agent.id} onClick={() => setActiveId(agent.id)}
                    style={{ ...S.agentBtn, background: isActive ? "rgba(255,255,255,0.07)" : "transparent", borderLeft: isActive ? `2px solid ${stage.color}` : "2px solid transparent" }}>
                    <span style={{ fontSize: 15, flexShrink: 0, width: 22, textAlign: "center" }}>{agent.icon}</span>
                    {sidebarOpen && <>
                      <span style={{ flex: 1, fontSize: 12, textAlign: "left", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{agent.name}</span>
                      <span style={{ ...S.dot, background: statusColor(status) }} />
                    </>}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        <div style={S.sidebarBottom}>
          <button onClick={() => { setShowDocs(true); setShowHarness(false); }} style={S.sidebarAction}>
            <span>📁</span>{sidebarOpen && <span style={{ fontSize: 11 }}>Docs/ ({docCount})</span>}
          </button>
          <button onClick={() => { setShowHarness(true); setShowDocs(false); }} style={S.sidebarAction}>
            <span>📊</span>{sidebarOpen && <span style={{ fontSize: 11 }}>Harness</span>}
          </button>
          <button onClick={handleReset} style={{ ...S.sidebarAction, color: "#FCA5A5" }}>
            <span>🗑</span>{sidebarOpen && <span style={{ fontSize: 11 }}>Reset</span>}
          </button>
        </div>
      </div>

      {/* MAIN */}
      <div style={S.main}>
        {/* HEADER */}
        <div style={{ ...S.header, borderBottom: `1px solid ${activeStage?.color}33` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 20 }}>{activeAgent?.icon}</span>
            <div>
              <div style={{ fontWeight: 700, fontSize: 15 }}>{activeAgent?.name}</div>
              <div style={{ fontSize: 11, color: "#9CA3AF" }}>{activeAgent?.description}</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
            {activeAgent?.gateAgent && gates[activeId] && (
              <span style={{ ...S.badge, background: gates[activeId] === "approved" ? "#1E3A2F" : "#3A1E1E", color: gates[activeId] === "approved" ? "#6EE7B7" : "#FCA5A5" }}>
                {gates[activeId] === "approved" ? "✓ Gate OK" : "✗ Gate Reprovado"}
              </span>
            )}
            {iterLeft !== null && (
              <span style={{ ...S.badge, background: "#1F2937", color: iterLeft > 1 ? "#FCD34D" : "#FCA5A5" }}>
                {iterLeft} tentativa{iterLeft !== 1 ? "s" : ""} restante{iterLeft !== 1 ? "s" : ""}
              </span>
            )}
            <span style={{ ...S.badge, background: "#1F2937", color: "#93C5FD" }}>
              {activeAgent?.mode === "auto" ? "⚡ Auto" : activeAgent?.mode === "conversational" ? "💬 Chat" : "🔄 Loop"}
            </span>
            {activeAgent?.outputDocs?.map((k) => docs[k] && (
              <span key={k} style={{ ...S.badge, background: "#1E3A2F", color: "#6EE7B7" }}>
                ✓ {NEBULA_DOCS.find((d) => d.key === k)?.label}
              </span>
            ))}
          </div>
        </div>

        {/* MESSAGES */}
        <div style={S.messages}>
          {conversation.length === 0 && (
            <div style={S.empty}>
              <div style={{ fontSize: 42 }}>{activeAgent?.icon}</div>
              <h3 style={{ color: "#E5E7EB", margin: "12px 0 6px" }}>{activeAgent?.name}</h3>
              <p style={{ color: "#6B7280", fontSize: 13, maxWidth: 380, textAlign: "center", lineHeight: 1.7 }}>
                {activeAgent?.description}
              </p>
              {activeAgent?.mode === "auto" && (
                <button onClick={handleAutoRun} disabled={loading} style={S.runBtn}>
                  {loading ? "⏳ Executando..." : "▶ Executar"}
                </button>
              )}
              {activeAgent?.gateAgent && (
                <p style={{ fontSize: 11, color: "#FCD34D", marginTop: 12 }}>
                  ⚠ Este agente tem Quality Gate — bloqueia avanço se reprovar
                </p>
              )}
              {iterLeft !== null && iterLeft <= 0 && (
                <p style={{ fontSize: 12, color: "#FCA5A5", marginTop: 8 }}>
                  ⛔ Limite de iterações atingido — revisão humana necessária
                </p>
              )}
            </div>
          )}

          {conversation.map((msg, i) => (
            <div key={i} style={{ ...S.msgRow, justifyContent: msg.role === "user" ? "flex-end" : "flex-start" }}>
              {msg.role === "assistant" && (
                <div style={{ ...S.avatar, background: activeStage?.color + "22" }}>{activeAgent?.icon}</div>
              )}
              <div style={{ ...S.bubble, background: msg.role === "user" ? "#1D4ED8" : "#1F2937", borderRadius: msg.role === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px", maxWidth: "76%" }}>
                <pre style={S.msgText}>{msg.content}</pre>
              </div>
            </div>
          ))}

          {loading && (
            <div style={{ ...S.msgRow, justifyContent: "flex-start" }}>
              <div style={S.avatar}>{activeAgent?.icon}</div>
              <div style={{ ...S.bubble, background: "#1F2937", padding: "12px 16px" }}>
                <div style={{ display: "flex", gap: 5 }}>
                  {[0, 200, 400].map((d) => (
                    <span key={d} style={{ width: 7, height: 7, borderRadius: "50%", background: "#6B7280", display: "inline-block", animation: `bounce 1.2s ${d}ms infinite` }} />
                  ))}
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEnd} />
        </div>

        {/* INPUT */}
        <div style={S.inputArea}>
          {activeAgent?.mode !== "auto" && (iterLeft === null || iterLeft > 0) && (
            <div style={{ display: "flex", gap: 8, alignItems: "flex-end" }}>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
                placeholder={`${activeAgent?.name}... (Enter para enviar, Shift+Enter para quebrar linha)`}
                style={S.textarea}
                rows={2}
              />
              <button onClick={handleSend} disabled={loading || !input.trim()} style={S.sendBtn}>↑</button>
            </div>
          )}
          {activeAgent?.mode === "auto" && conversation.length > 0 && (
            <div style={{ textAlign: "center" }}>
              <button onClick={handleAutoRun} disabled={loading} style={S.runBtn}>
                {loading ? "⏳" : "🔄 Re-executar"}
              </button>
            </div>
          )}
          {iterLeft !== null && iterLeft <= 0 && (
            <div style={{ textAlign: "center", padding: "10px 0", color: "#FCA5A5", fontSize: 13 }}>
              ⛔ Limite de {activeAgent?.maxIterations} iterações atingido — revisão humana necessária antes de continuar
            </div>
          )}
        </div>
      </div>

      {/* DOCS PANEL */}
      {showDocs && (
        <div style={S.panel}>
          <div style={S.panelHeader}>
            <span style={{ fontWeight: 700, fontSize: 13 }}>📁 Docs/ do Nébula</span>
            <button onClick={() => setShowDocs(false)} style={S.iconBtn}>✕</button>
          </div>
          <div style={{ overflowY: "auto", flex: 1 }}>
            {NEBULA_DOCS.map((d) => (
              <button key={d.key} onClick={() => setSelectedDoc(selectedDoc === d.key ? null : d.key)}
                style={{ ...S.docRow, background: docs[d.key] ? (selectedDoc === d.key ? "#1E3A2F" : "#1F2937") : "transparent" }}>
                <span style={{ fontSize: 12 }}>{docs[d.key] ? "✅" : "⬜"}</span>
                <span style={{ fontSize: 12, flex: 1, textAlign: "left" }}>{d.label}</span>
                {docs[d.key] && <span style={{ fontSize: 10, color: "#6B7280" }}>{docs[d.key].length} chars</span>}
              </button>
            ))}
          </div>
          {selectedDoc && docs[selectedDoc] && (
            <div style={S.docContent}>
              <div style={{ fontSize: 11, color: "#9CA3AF", marginBottom: 6, fontWeight: 600 }}>
                {NEBULA_DOCS.find((d) => d.key === selectedDoc)?.label}
              </div>
              <pre style={{ fontSize: 11, color: "#D1D5DB", whiteSpace: "pre-wrap", wordBreak: "break-word", margin: 0, maxHeight: 300, overflowY: "auto" }}>
                {docs[selectedDoc]}
              </pre>
            </div>
          )}
        </div>
      )}

      {/* HARNESS PANEL */}
      {showHarness && (
        <div style={S.panel}>
          <div style={S.panelHeader}>
            <span style={{ fontWeight: 700, fontSize: 13 }}>📊 Harness</span>
            <button onClick={() => setShowHarness(false)} style={S.iconBtn}>✕</button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, padding: "0 0 12px" }}>
            {[
              { label: "Chamadas", value: metrics.calls },
              { label: "Custo", value: `$${metrics.totalCost.toFixed(4)}` },
              { label: "Tokens In", value: metrics.totalInput.toLocaleString() },
              { label: "Tokens Out", value: metrics.totalOutput.toLocaleString() },
              { label: "Tempo", value: `${metrics.totalTime.toFixed(1)}s` },
              { label: "Docs gerados", value: docCount },
            ].map((m) => (
              <div key={m.label} style={S.metricCard}>
                <div style={{ fontSize: 15, fontWeight: 700, color: "#E5E7EB" }}>{m.value}</div>
                <div style={{ fontSize: 10, color: "#6B7280", textTransform: "uppercase", letterSpacing: 0.5 }}>{m.label}</div>
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid #1F2937", paddingTop: 12 }}>
            <p style={{ margin: "0 0 8px", fontSize: 10, color: "#9CA3AF", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 }}>Por Agente</p>
            {Object.keys(metrics.byAgent).length === 0 && (
              <p style={{ fontSize: 12, color: "#4B5563", textAlign: "center" }}>Nenhuma chamada ainda</p>
            )}
            {Object.entries(metrics.byAgent).map(([id, m]) => {
              const agent = ALL_AGENTS.find((a) => a.id === id);
              return (
                <div key={id} style={{ display: "flex", alignItems: "center", gap: 6, padding: "4px 0", borderBottom: "1px solid #1F2937" }}>
                  <span style={{ fontSize: 13 }}>{agent?.icon}</span>
                  <span style={{ flex: 1, fontSize: 11, color: "#D1D5DB", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{agent?.name}</span>
                  <span style={{ fontSize: 11, color: "#6EE7B7", flexShrink: 0 }}>${m.cost.toFixed(4)}</span>
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: "auto", paddingTop: 12, borderTop: "1px solid #1F2937" }}>
            <p style={{ margin: 0, fontSize: 10, color: "#4B5563" }}>Claude Sonnet 4 · $3/M in · $15/M out</p>
            <p style={{ margin: "4px 0 0", fontSize: 10, color: "#4B5563" }}>Estado salvo automaticamente no localStorage</p>
          </div>
        </div>
      )}

      <style>{`
        @keyframes bounce { 0%,80%,100%{transform:translateY(0)} 40%{transform:translateY(-5px)} }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; } 
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #374151; border-radius: 2px; }
      `}</style>
    </div>
  );
}

// ─── STYLES ───────────────────────────────────────────────────────────────────
const S = {
  root: { display: "flex", height: "100vh", background: "#0D1117", color: "#E5E7EB", fontFamily: "'JetBrains Mono','Fira Code',monospace", overflow: "hidden" },
  sidebar: { background: "#111827", borderRight: "1px solid #1F2937", display: "flex", flexDirection: "column", transition: "width 0.25s", overflow: "hidden", flexShrink: 0 },
  sidebarTop: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 10px", borderBottom: "1px solid #1F2937", minHeight: 52 },
  brandName: { fontSize: 13, fontWeight: 800, letterSpacing: -0.5, whiteSpace: "nowrap", color: "#E5E7EB" },
  agentList: { flex: 1, overflowY: "auto", padding: "6px 0" },
  stageHeader: { padding: "8px 10px 3px", marginTop: 6 },
  agentBtn: { display: "flex", alignItems: "center", gap: 7, width: "100%", padding: "7px 10px", border: "none", cursor: "pointer", color: "#D1D5DB", transition: "all 0.15s" },
  dot: { width: 6, height: 6, borderRadius: "50%", flexShrink: 0 },
  sidebarBottom: { borderTop: "1px solid #1F2937", padding: "6px 0" },
  sidebarAction: { display: "flex", alignItems: "center", gap: 7, width: "100%", padding: "8px 10px", background: "none", border: "none", color: "#9CA3AF", cursor: "pointer", fontSize: 14 },
  iconBtn: { background: "none", border: "none", color: "#6B7280", cursor: "pointer", fontSize: 12, padding: 4, flexShrink: 0 },
  main: { flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", minWidth: 0 },
  header: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 16px", flexShrink: 0, gap: 12, flexWrap: "wrap" },
  badge: { fontSize: 10, fontWeight: 600, padding: "3px 8px", borderRadius: 20, whiteSpace: "nowrap" },
  messages: { flex: 1, overflowY: "auto", padding: "20px 16px", display: "flex", flexDirection: "column", gap: 14 },
  empty: { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", flex: 1, padding: 32 },
  runBtn: { marginTop: 16, padding: "9px 22px", background: "#1D4ED8", border: "none", borderRadius: 8, color: "#fff", fontWeight: 700, fontSize: 13, cursor: "pointer", fontFamily: "inherit" },
  msgRow: { display: "flex", gap: 8, alignItems: "flex-start" },
  avatar: { width: 30, height: 30, borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, flexShrink: 0, background: "#1F2937" },
  bubble: { padding: "10px 14px" },
  msgText: { margin: 0, fontFamily: "inherit", fontSize: 12, whiteSpace: "pre-wrap", wordBreak: "break-word", lineHeight: 1.6 },
  inputArea: { borderTop: "1px solid #1F2937", padding: "10px 14px", background: "#0D1117", flexShrink: 0 },
  textarea: { flex: 1, background: "#1F2937", border: "1px solid #374151", borderRadius: 8, color: "#E5E7EB", padding: "9px 12px", fontSize: 12, fontFamily: "inherit", resize: "none", outline: "none", lineHeight: 1.5 },
  sendBtn: { width: 38, height: 38, background: "#1D4ED8", border: "none", borderRadius: 8, color: "#fff", fontSize: 17, cursor: "pointer", fontWeight: 700, flexShrink: 0 },
  panel: { width: 300, background: "#111827", borderLeft: "1px solid #1F2937", display: "flex", flexDirection: "column", padding: 14, overflow: "hidden", flexShrink: 0 },
  panelHeader: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 },
  docRow: { display: "flex", alignItems: "center", gap: 7, width: "100%", padding: "7px 8px", border: "none", cursor: "pointer", color: "#D1D5DB", borderRadius: 6, marginBottom: 3 },
  docContent: { borderTop: "1px solid #1F2937", paddingTop: 10, marginTop: 8 },
  metricCard: { background: "#1F2937", borderRadius: 7, padding: "9px 10px", textAlign: "center" },
};
