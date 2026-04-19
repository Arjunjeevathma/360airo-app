import { Button } from "@/components/ui/button";
import type { BuilderNode, NodeConnection, NodeType } from "@/types/index";
import {
  Bell,
  Circle,
  Clock,
  FileText,
  GitBranch,
  Globe,
  Layers,
  Linkedin,
  Mail,
  MailOpen,
  MousePointer2,
  PlusSquare,
  Save,
  Trash2,
  UserPlus,
  Zap,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

// ─── Node Library Definitions ─────────────────────────────────────────────────

interface LibraryItem {
  type: NodeType;
  label: string;
  description: string;
  category: "Triggers" | "Actions";
  icon: React.ComponentType<{ className?: string; size?: number }>;
}

const LIBRARY_ITEMS: LibraryItem[] = [
  // Triggers
  {
    type: "trigger_visit",
    label: "Lead visits website",
    description: "Fires when a tracked lead opens your site",
    category: "Triggers",
    icon: Globe,
  },
  {
    type: "trigger_reply",
    label: "Form submitted",
    description: "Lead fills in a capture form",
    category: "Triggers",
    icon: FileText,
  },
  {
    type: "trigger_open",
    label: "Email opened",
    description: "Lead opens a tracked email",
    category: "Triggers",
    icon: MailOpen,
  },
  {
    type: "trigger_visit",
    label: "LinkedIn connection",
    description: "New LinkedIn connection accepted",
    category: "Triggers",
    icon: UserPlus,
  },
  // Actions
  {
    type: "action_email",
    label: "Send Email",
    description: "Deliver a personalised email",
    category: "Actions",
    icon: Mail,
  },
  {
    type: "action_linkedin",
    label: "AI LinkedIn Intro",
    description: "AI drafts a LinkedIn opener",
    category: "Actions",
    icon: Linkedin,
  },
  {
    type: "action_ai_generate",
    label: "Add to sequence",
    description: "Enrol lead in a drip sequence",
    category: "Actions",
    icon: PlusSquare,
  },
  {
    type: "action_wait",
    label: "Wait / Delay",
    description: "Pause flow for N days/hours",
    category: "Actions",
    icon: Clock,
  },
  {
    type: "action_tag",
    label: "Notify team",
    description: "Ping Slack or email your team",
    category: "Actions",
    icon: Bell,
  },
];

// ─── Colour / icon helpers ────────────────────────────────────────────────────

function nodeColor(type: NodeType): {
  border: string;
  bg: string;
  dot: string;
  label: string;
} {
  if (type.startsWith("trigger"))
    return {
      border: "#6366f1",
      bg: "rgba(99,102,241,0.08)",
      dot: "#6366f1",
      label: "Trigger",
    };
  if (type.startsWith("action_wait"))
    return {
      border: "rgba(148,163,184,0.5)",
      bg: "rgba(148,163,184,0.06)",
      dot: "#94a3b8",
      label: "Delay",
    };
  if (type.startsWith("action"))
    return {
      border: "#10b981",
      bg: "rgba(16,185,129,0.08)",
      dot: "#10b981",
      label: "Action",
    };
  if (type.startsWith("condition"))
    return {
      border: "#f59e0b",
      bg: "rgba(245,158,11,0.08)",
      dot: "#f59e0b",
      label: "Condition",
    };
  return {
    border: "#6366f1",
    bg: "rgba(99,102,241,0.08)",
    dot: "#6366f1",
    label: "Node",
  };
}

function nodeIcon(type: NodeType): React.ComponentType<{
  className?: string;
  size?: number;
}> {
  const map: Partial<
    Record<NodeType, React.ComponentType<{ className?: string; size?: number }>>
  > = {
    trigger_visit: Globe,
    trigger_reply: FileText,
    trigger_open: MailOpen,
    action_email: Mail,
    action_linkedin: Linkedin,
    action_ai_generate: Zap,
    action_wait: Clock,
    action_tag: Bell,
    condition_sentiment: GitBranch,
    condition_opened: Layers,
  };
  return map[type] ?? MousePointer2;
}

// ─── Demo initial nodes ───────────────────────────────────────────────────────

const DEMO_NODES: BuilderNode[] = [
  {
    id: "n1",
    type: "trigger_visit",
    label: "Lead visits website",
    description: "Entry point — tracked page visit",
    x: 120,
    y: 180,
  },
  {
    id: "n2",
    type: "action_linkedin",
    label: "AI LinkedIn Intro",
    description: "AI drafts a personalised opener",
    x: 420,
    y: 120,
  },
  {
    id: "n3",
    type: "action_wait",
    label: "Wait 2 days",
    description: "Pause flow for 48 hours",
    x: 720,
    y: 180,
  },
  {
    id: "n4",
    type: "action_email",
    label: "Send Email",
    description: "Follow-up with a tailored email",
    x: 1020,
    y: 120,
  },
];

const DEMO_CONNECTIONS: NodeConnection[] = [
  { id: "c1", fromNodeId: "n1", toNodeId: "n2" },
  { id: "c2", fromNodeId: "n2", toNodeId: "n3" },
  { id: "c3", fromNodeId: "n3", toNodeId: "n4" },
];

// ─── Node card constants ──────────────────────────────────────────────────────
const NODE_W = 220;
const NODE_H = 96;

// Port positions (relative to node top-left)
function outputPort(node: BuilderNode) {
  return { x: node.x + NODE_W, y: node.y + NODE_H / 2 };
}
function inputPort(node: BuilderNode) {
  return { x: node.x, y: node.y + NODE_H / 2 };
}

// ─── Bezier path helper ───────────────────────────────────────────────────────
function bezierPath(x1: number, y1: number, x2: number, y2: number): string {
  const cx = (x1 + x2) / 2;
  return `M ${x1} ${y1} C ${cx} ${y1}, ${cx} ${y2}, ${x2} ${y2}`;
}

// ─── Component ────────────────────────────────────────────────────────────────

export function CampaignBuilderPage() {
  const [nodes, setNodes] = useState<BuilderNode[]>(DEMO_NODES);
  const [connections, setConnections] =
    useState<NodeConnection[]>(DEMO_CONNECTIONS);

  // Drag state for moving nodes
  const draggingRef = useRef<{
    nodeId: string;
    offsetX: number;
    offsetY: number;
  } | null>(null);

  // Drag-from-library state
  const dragLibItemRef = useRef<LibraryItem | null>(null);

  // Connection drawing
  const [pendingFrom, setPendingFrom] = useState<string | null>(null);
  const [pendingMousePos, setPendingMousePos] = useState<{
    x: number;
    y: number;
  } | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);

  // ── Mouse move / up (node drag + pending connection line) ────────────────
  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      // Move existing node
      if (draggingRef.current) {
        const rect = canvasRef.current?.getBoundingClientRect();
        if (!rect) return;
        const x = e.clientX - rect.left - draggingRef.current.offsetX;
        const y = e.clientY - rect.top - draggingRef.current.offsetY;
        setNodes((prev) =>
          prev.map((n) =>
            n.id === draggingRef.current!.nodeId ? { ...n, x, y } : n,
          ),
        );
      }
      // Update pending connection line
      if (pendingFrom) {
        const rect = canvasRef.current?.getBoundingClientRect();
        if (!rect) return;
        setPendingMousePos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }
    },
    [pendingFrom],
  );

  const handleMouseUp = useCallback(() => {
    draggingRef.current = null;
  }, []);

  // ── Node mousedown: start drag ─────────────────────────────────────────────
  function startNodeDrag(
    e: React.MouseEvent,
    nodeId: string,
    nodeX: number,
    nodeY: number,
  ) {
    e.stopPropagation();
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    draggingRef.current = {
      nodeId,
      offsetX: e.clientX - rect.left - nodeX,
      offsetY: e.clientY - rect.top - nodeY,
    };
  }

  // ── Output port click: start connection ───────────────────────────────────
  function handleOutputPortClick(e: React.MouseEvent, nodeId: string) {
    e.stopPropagation();
    if (pendingFrom === nodeId) {
      setPendingFrom(null);
      setPendingMousePos(null);
      return;
    }
    setPendingFrom(nodeId);
    const rect = canvasRef.current?.getBoundingClientRect();
    if (rect) {
      const node = nodes.find((n) => n.id === nodeId)!;
      const port = outputPort(node);
      setPendingMousePos({ x: port.x, y: port.y });
    }
  }

  // ── Input port click: complete connection ─────────────────────────────────
  function handleInputPortClick(e: React.MouseEvent, nodeId: string) {
    e.stopPropagation();
    if (!pendingFrom || pendingFrom === nodeId) return;
    const alreadyExists = connections.some(
      (c) => c.fromNodeId === pendingFrom && c.toNodeId === nodeId,
    );
    if (!alreadyExists) {
      setConnections((prev) => [
        ...prev,
        {
          id: `c-${Date.now()}`,
          fromNodeId: pendingFrom,
          toNodeId: nodeId,
        },
      ]);
    }
    setPendingFrom(null);
    setPendingMousePos(null);
  }

  // ── Canvas click: cancel pending connection ────────────────────────────────
  function handleCanvasClick() {
    if (pendingFrom) {
      setPendingFrom(null);
      setPendingMousePos(null);
    }
  }

  // ── Library drag-and-drop ─────────────────────────────────────────────────
  function handleLibDragStart(item: LibraryItem) {
    dragLibItemRef.current = item;
  }

  function handleCanvasDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    const item = dragLibItemRef.current;
    if (!item) return;
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left - NODE_W / 2;
    const y = e.clientY - rect.top - NODE_H / 2;
    setNodes((prev) => [
      ...prev,
      {
        id: `n-${Date.now()}`,
        type: item.type,
        label: item.label,
        description: item.description,
        x: Math.max(0, x),
        y: Math.max(0, y),
      },
    ]);
    dragLibItemRef.current = null;
  }

  function handleCanvasDragOver(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
  }

  // ── Delete node ───────────────────────────────────────────────────────────
  function deleteNode(e: React.MouseEvent, nodeId: string) {
    e.stopPropagation();
    setNodes((prev) => prev.filter((n) => n.id !== nodeId));
    setConnections((prev) =>
      prev.filter((c) => c.fromNodeId !== nodeId && c.toNodeId !== nodeId),
    );
  }

  // ── Clear canvas ──────────────────────────────────────────────────────────
  function clearCanvas() {
    setNodes([]);
    setConnections([]);
    setPendingFrom(null);
    setPendingMousePos(null);
  }

  // ── Keyboard escape ───────────────────────────────────────────────────────
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setPendingFrom(null);
        setPendingMousePos(null);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div
      className="flex flex-col h-screen overflow-hidden"
      style={{ background: "#09090b" }}
    >
      {/* ── Top bar ────────────────────────────────────────────────────────── */}
      <div
        className="flex items-center justify-between px-5 py-3 flex-shrink-0 z-20"
        style={{
          background: "#121215",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="flex items-center justify-center w-7 h-7 rounded"
            style={{ background: "rgba(99,102,241,0.15)" }}
          >
            <GitBranch size={14} className="text-primary" />
          </div>
          <span className="font-display font-semibold text-foreground text-sm">
            Campaign Builder
          </span>
          <span
            className="font-mono text-xs tabular-nums ml-4"
            style={{ color: "rgba(255,255,255,0.35)" }}
          >
            {nodes.length} nodes · {connections.length} connections
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="text-xs h-7 px-3"
            style={{ color: "rgba(255,255,255,0.45)" }}
            onClick={clearCanvas}
            data-ocid="builder.clear_canvas_button"
          >
            <Trash2 size={12} className="mr-1.5" />
            Clear Canvas
          </Button>
          <Button
            size="sm"
            className="text-xs h-7 px-4 bg-primary hover:bg-primary/90 text-primary-foreground"
            data-ocid="builder.save_button"
          >
            <Save size={12} className="mr-1.5" />
            Save Flow
          </Button>
        </div>
      </div>

      {/* ── Main area ──────────────────────────────────────────────────────── */}
      <div className="flex flex-1 min-h-0">
        {/* ── Node Library sidebar ─────────────────────────────────────────── */}
        <aside
          className="w-60 flex-shrink-0 flex flex-col overflow-y-auto z-10"
          style={{
            background: "#121215",
            borderRight: "1px solid rgba(255,255,255,0.08)",
          }}
          data-ocid="builder.node_library.panel"
        >
          <div
            className="px-4 py-3 flex-shrink-0"
            style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
          >
            <span className="text-xs font-display font-semibold text-foreground/60 uppercase tracking-widest">
              Node Library
            </span>
          </div>

          {(["Triggers", "Actions"] as const).map((category) => (
            <div key={category} className="flex flex-col">
              <div className="px-4 pt-4 pb-2">
                <span
                  className="text-[10px] font-mono font-semibold uppercase tracking-[0.12em]"
                  style={{
                    color: category === "Triggers" ? "#6366f1" : "#10b981",
                  }}
                >
                  {category}
                </span>
              </div>
              <div className="flex flex-col gap-1.5 px-3 pb-3">
                {LIBRARY_ITEMS.filter((i) => i.category === category).map(
                  (item, idx) => {
                    const Icon = item.icon;
                    const colors = nodeColor(item.type);
                    return (
                      <div
                        key={`${category}-${item.label}`}
                        draggable
                        onDragStart={() => handleLibDragStart(item)}
                        className="flex items-start gap-2.5 p-2.5 rounded cursor-grab active:cursor-grabbing select-none transition-smooth"
                        style={{
                          background: "rgba(255,255,255,0.03)",
                          border: "1px solid rgba(255,255,255,0.06)",
                        }}
                        onMouseEnter={(e) => {
                          (e.currentTarget as HTMLDivElement).style.background =
                            "rgba(255,255,255,0.06)";
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as HTMLDivElement).style.background =
                            "rgba(255,255,255,0.03)";
                        }}
                        data-ocid={`builder.library_item.${idx + 1}`}
                      >
                        <div
                          className="flex-shrink-0 flex items-center justify-center w-6 h-6 rounded mt-0.5"
                          style={{
                            background: colors.bg,
                            border: `1px solid ${colors.border}30`,
                          }}
                        >
                          <span style={{ color: colors.dot, display: "flex" }}>
                            <Icon size={11} />
                          </span>
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="text-[11px] font-display font-medium text-foreground/90 leading-tight truncate">
                            {item.label}
                          </span>
                          <span className="text-[10px] text-foreground/40 leading-tight mt-0.5 line-clamp-2">
                            {item.description}
                          </span>
                        </div>
                      </div>
                    );
                  },
                )}
              </div>
            </div>
          ))}
        </aside>

        {/* ── Canvas area ──────────────────────────────────────────────────── */}
        <div
          ref={canvasRef}
          className="flex-1 relative overflow-auto"
          style={{
            background: "#09090b",
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            cursor: pendingFrom ? "crosshair" : "default",
            minWidth: "100%",
            minHeight: "100%",
          }}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onClick={handleCanvasClick}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") handleCanvasClick();
          }}
          onDrop={handleCanvasDrop}
          onDragOver={handleCanvasDragOver}
          data-ocid="builder.canvas_target"
        >
          {/* ── SVG connection lines overlay ────────────────────────────── */}
          <svg
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{ width: "100%", height: "100%", overflow: "visible" }}
          >
            <defs>
              <filter
                id="glow-indigo"
                x="-50%"
                y="-50%"
                width="200%"
                height="200%"
              >
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <filter
                id="glow-strong"
                x="-50%"
                y="-50%"
                width="200%"
                height="200%"
              >
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Existing connections */}
            {connections.map((conn) => {
              const from = nodes.find((n) => n.id === conn.fromNodeId);
              const to = nodes.find((n) => n.id === conn.toNodeId);
              if (!from || !to) return null;
              const p1 = outputPort(from);
              const p2 = inputPort(to);
              return (
                <g key={conn.id}>
                  {/* Glow layer */}
                  <path
                    d={bezierPath(p1.x, p1.y, p2.x, p2.y)}
                    fill="none"
                    stroke="#6366f1"
                    strokeWidth="4"
                    opacity="0.25"
                    filter="url(#glow-indigo)"
                    className="node-connector"
                  />
                  {/* Main line */}
                  <path
                    d={bezierPath(p1.x, p1.y, p2.x, p2.y)}
                    fill="none"
                    stroke="#6366f1"
                    strokeWidth="2"
                    opacity="0.9"
                    strokeLinecap="round"
                  />
                  {/* Animated dot travelling the path */}
                  <circle r="3" fill="#6366f1" opacity="0.85">
                    <animateMotion
                      dur="2s"
                      repeatCount="indefinite"
                      path={bezierPath(p1.x, p1.y, p2.x, p2.y)}
                    />
                  </circle>
                </g>
              );
            })}

            {/* Pending connection line */}
            {pendingFrom &&
              pendingMousePos &&
              (() => {
                const fromNode = nodes.find((n) => n.id === pendingFrom);
                if (!fromNode) return null;
                const p1 = outputPort(fromNode);
                return (
                  <path
                    d={bezierPath(
                      p1.x,
                      p1.y,
                      pendingMousePos.x,
                      pendingMousePos.y,
                    )}
                    fill="none"
                    stroke="#6366f1"
                    strokeWidth="2"
                    strokeDasharray="6 4"
                    opacity="0.7"
                    filter="url(#glow-indigo)"
                  />
                );
              })()}
          </svg>

          {/* ── Canvas nodes ────────────────────────────────────────────── */}
          {nodes.map((node) => {
            const colors = nodeColor(node.type);
            const Icon = nodeIcon(node.type);
            const isPendingSource = pendingFrom === node.id;
            return (
              <div
                key={node.id}
                className="absolute select-none"
                style={{
                  left: node.x,
                  top: node.y,
                  width: NODE_W,
                  height: NODE_H,
                  zIndex: 10,
                }}
                data-ocid={`builder.node.${node.id}`}
              >
                {/* Input port */}
                <button
                  type="button"
                  className="absolute flex items-center justify-center transition-smooth"
                  style={{
                    left: -8,
                    top: "50%",
                    transform: "translateY(-50%)",
                    width: 16,
                    height: 16,
                    borderRadius: "50%",
                    background: "#121215",
                    border: `2px solid ${colors.border}`,
                    zIndex: 20,
                    cursor: pendingFrom ? "pointer" : "default",
                    boxShadow: pendingFrom ? `0 0 8px ${colors.dot}60` : "none",
                  }}
                  onClick={(e) => handleInputPortClick(e, node.id)}
                  aria-label={`Connect to ${node.label}`}
                  data-ocid={`builder.input_port.${node.id}`}
                >
                  <span
                    className="block rounded-full"
                    style={{
                      width: 6,
                      height: 6,
                      background: colors.dot,
                      opacity: 0.8,
                    }}
                  />
                </button>

                {/* Node card */}
                <div
                  className="w-full h-full rounded-md flex items-center gap-3 px-3 transition-smooth"
                  style={{
                    background: colors.bg,
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderLeft: `3px solid ${colors.border}`,
                    boxShadow: isPendingSource
                      ? `0 0 0 2px ${colors.dot}60, 0 0 20px ${colors.dot}30`
                      : "none",
                    cursor: "grab",
                  }}
                  onMouseDown={(e) => startNodeDrag(e, node.id, node.x, node.y)}
                >
                  {/* Icon */}
                  <div
                    className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded"
                    style={{
                      background: `${colors.border}20`,
                      border: `1px solid ${colors.border}40`,
                    }}
                  >
                    <span style={{ color: colors.dot, display: "flex" }}>
                      <Icon size={14} />
                    </span>
                  </div>

                  {/* Text */}
                  <div className="flex flex-col min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[11px] font-mono font-semibold text-foreground/50 uppercase tracking-wide">
                        {colors.label}
                      </span>
                      <button
                        type="button"
                        className="opacity-0 hover:opacity-100 transition-smooth p-0.5 rounded"
                        style={{ color: "rgba(255,255,255,0.3)" }}
                        onClick={(e) => deleteNode(e, node.id)}
                        aria-label={`Delete ${node.label}`}
                        data-ocid={`builder.delete_button.${node.id}`}
                        onMouseEnter={(e) => {
                          (e.currentTarget as HTMLButtonElement).style.opacity =
                            "1";
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as HTMLButtonElement).style.opacity =
                            "0";
                        }}
                      >
                        <Trash2 size={10} />
                      </button>
                    </div>
                    <span className="text-[12px] font-display font-semibold text-foreground/90 leading-tight truncate">
                      {node.label}
                    </span>
                    <span className="text-[10px] text-foreground/40 leading-tight mt-0.5 truncate">
                      {node.description}
                    </span>
                  </div>
                </div>

                {/* Output port */}
                <button
                  type="button"
                  className="absolute flex items-center justify-center transition-smooth"
                  style={{
                    right: -8,
                    top: "50%",
                    transform: "translateY(-50%)",
                    width: 16,
                    height: 16,
                    borderRadius: "50%",
                    background: isPendingSource ? colors.dot : "#121215",
                    border: `2px solid ${colors.border}`,
                    zIndex: 20,
                    cursor: "pointer",
                    boxShadow: isPendingSource
                      ? `0 0 12px ${colors.dot}80`
                      : `0 0 4px ${colors.dot}30`,
                  }}
                  onClick={(e) => handleOutputPortClick(e, node.id)}
                  aria-label={`Connect from ${node.label}`}
                  data-ocid={`builder.output_port.${node.id}`}
                >
                  {!isPendingSource && (
                    <span
                      className="block rounded-full"
                      style={{
                        width: 6,
                        height: 6,
                        background: colors.dot,
                        opacity: 0.8,
                      }}
                    />
                  )}
                  {isPendingSource && (
                    <Circle
                      size={8}
                      style={{ color: "#09090b" }}
                      className="pulse-live"
                    />
                  )}
                </button>
              </div>
            );
          })}

          {/* ── Empty state ─────────────────────────────────────────────── */}
          {nodes.length === 0 && (
            <div
              className="absolute inset-0 flex flex-col items-center justify-center gap-3 pointer-events-none"
              data-ocid="builder.empty_state"
            >
              <div
                className="flex items-center justify-center w-12 h-12 rounded-xl"
                style={{
                  background: "rgba(99,102,241,0.1)",
                  border: "1px solid rgba(99,102,241,0.2)",
                }}
              >
                <GitBranch size={22} style={{ color: "#6366f1" }} />
              </div>
              <div className="text-center">
                <p className="text-sm font-display font-semibold text-foreground/60">
                  Canvas is empty
                </p>
                <p className="text-xs text-foreground/30 mt-1">
                  Drag nodes from the library to build your flow
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
