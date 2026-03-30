"use client";

import { useState } from "react";

interface Persona {
  nome: string;
  idade: number;
  profissao: string;
  descricao: string;
  clicaria: boolean;
  por_que: string;
  desconfianca: string;
  chama_atencao: string;
  headline_sugerida: string;
}

const AUDIENCE_PRESETS = [
  "Mulheres, 25-35 anos, mães, classe B, Instagram",
  "Homens, 30-45 anos, empreendedores, LinkedIn",
  "Jovens, 18-24 anos, universitários, TikTok e Instagram",
  "Profissionais, 35-50 anos, executivos, classe A",
];

export default function Home() {
  const [adCopy, setAdCopy] = useState("");
  const [audience, setAudience] = useState("");
  const [loading, setLoading] = useState(false);
  const [personas, setPersonas] = useState<Persona[] | null>(null);
  const [error, setError] = useState("");

  async function handleAnalyze() {
    if (!adCopy.trim() || !audience.trim()) {
      setError("Preencha o anúncio e o público-alvo.");
      return;
    }
    setError("");
    setLoading(true);
    setPersonas(null);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ adCopy, audience }),
      });
      const data = await res.json();
      setPersonas(data.personas);
    } catch {
      setError("Erro ao analisar. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* Background */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: -1,
          background: "#070714",
          overflow: "hidden",
        }}
      >
        <div className="bg-grid" />
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>

      {/* Header */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: "rgba(7, 7, 20, 0.8)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(139, 92, 246, 0.1)",
          padding: "4px 24px",
        }}
      >
        <div
          style={{
            maxWidth: 720,
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/persona.png"
              alt="Logo"
              style={{ width: 150, height: 110, borderRadius: 12 }}
            />
            <span
              style={{
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: "0.15em",
                color: "rgba(255,255,255,0.45)",
                textTransform: "uppercase",
              }}
            ></span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "4px 12px",
              borderRadius: 999,
              background: "rgba(139, 92, 246, 0.1)",
              border: "1px solid rgba(139, 92, 246, 0.25)",
              fontSize: 12,
              fontWeight: 600,
              color: "#c084fc",
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#a855f7",
                display: "inline-block",
                animation: "pulse-dot 2s ease-in-out infinite",
              }}
            />
            IA ativa
          </div>
        </div>
      </header>

      <main style={{ minHeight: "100vh", color: "#fff" }}>
        <div style={{ maxWidth: 720, margin: "0 auto", padding: "64px 24px" }}>
          {/* Hero */}
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <h1
              style={{
                fontSize: "clamp(40px, 6vw, 60px)",
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
                margin: 0,
              }}
            >
              Cole seu anúncio.
              <br />
              <span
                style={{
                  background:
                    "linear-gradient(135deg, #e879f9, #a855f7, #38bdf8)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Fale com seu público.
              </span>
            </h1>

            <p
              style={{
                marginTop: 20,
                fontSize: 17,
                color: "rgba(255,255,255,0.38)",
                lineHeight: 1.7,
                maxWidth: 480,
                margin: "20px auto 0",
              }}
            >
              3 personas simuladas analisam seu copy antes da campanha ir ao ar.
              Descubra objeções, gatilhos e chances de clique.
            </p>
          </div>

          {/* Form Card */}
          <div
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(139, 92, 246, 0.18)",
              borderRadius: 20,
              padding: "28px",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
            }}
          >
            {/* Ad copy */}
            <label
              style={{
                display: "block",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.12em",
                color: "rgba(255,255,255,0.3)",
                textTransform: "uppercase",
                marginBottom: 10,
              }}
            >
              Seu anúncio / headline / copy
            </label>
            <textarea
              rows={5}
              placeholder={`Ex: "Emagreça 8kg em 30 dias sem academia. Método criado por nutricionistas brasileiros. Primeira semana grátis."`}
              value={adCopy}
              onChange={(e) => setAdCopy(e.target.value)}
              style={{
                width: "100%",
                borderRadius: 12,
                padding: "14px 16px",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                color: "#fff",
                fontSize: 14,
                resize: "none",
                outline: "none",
                fontFamily: "inherit",
                transition: "border-color 0.2s, box-shadow 0.2s",
                boxSizing: "border-box",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "rgba(139,92,246,0.6)";
                e.target.style.boxShadow = "0 0 0 3px rgba(139,92,246,0.1)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "rgba(255,255,255,0.08)";
                e.target.style.boxShadow = "none";
              }}
            />

            {/* Divider */}
            <div
              style={{
                height: 1,
                background:
                  "linear-gradient(90deg, transparent, rgba(139,92,246,0.2), transparent)",
                margin: "20px 0",
              }}
            />

            {/* Audience */}
            <label
              style={{
                display: "block",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.12em",
                color: "rgba(255,255,255,0.3)",
                textTransform: "uppercase",
                marginBottom: 10,
              }}
            >
              Público-alvo
            </label>
            <input
              placeholder="Ex: Mulheres, 28-40 anos, interessadas em saúde, Instagram"
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              style={{
                width: "100%",
                borderRadius: 12,
                padding: "14px 16px",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                color: "#fff",
                fontSize: 14,
                outline: "none",
                fontFamily: "inherit",
                transition: "border-color 0.2s, box-shadow 0.2s",
                boxSizing: "border-box",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "rgba(139,92,246,0.6)";
                e.target.style.boxShadow = "0 0 0 3px rgba(139,92,246,0.1)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "rgba(255,255,255,0.08)";
                e.target.style.boxShadow = "none";
              }}
            />

            {/* Presets */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 8,
                marginTop: 12,
              }}
            >
              {AUDIENCE_PRESETS.map((preset) => (
                <PresetButton
                  key={preset}
                  label={preset}
                  onClick={() => setAudience(preset)}
                />
              ))}
            </div>

            {error && (
              <p
                style={{
                  color: "#f87171",
                  fontSize: 13,
                  marginTop: 16,
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                ⚠ {error}
              </p>
            )}

            {/* CTA Button */}
            <button
              onClick={handleAnalyze}
              disabled={loading}
              style={{
                position: "relative",
                overflow: "hidden",
                width: "100%",
                marginTop: 20,
                padding: "16px 24px",
                borderRadius: 14,
                background: loading
                  ? "rgba(109,40,217,0.4)"
                  : "linear-gradient(135deg, #6d28d9 0%, #7c3aed 50%, #a855f7 100%)",
                border: "none",
                color: "#fff",
                fontSize: 16,
                fontWeight: 700,
                fontFamily: "inherit",
                cursor: loading ? "not-allowed" : "pointer",
                transition: "transform 0.2s, box-shadow 0.2s",
                boxShadow: loading
                  ? "none"
                  : "0 4px 24px rgba(124,58,237,0.35)",
              }}
              onMouseEnter={(e) => {
                if (!loading) {
                  (e.target as HTMLElement).style.transform =
                    "translateY(-2px)";
                  (e.target as HTMLElement).style.boxShadow =
                    "0 8px 40px rgba(124,58,237,0.5)";
                }
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.transform = "translateY(0)";
                (e.target as HTMLElement).style.boxShadow = loading
                  ? "none"
                  : "0 4px 24px rgba(124,58,237,0.35)";
              }}
            >
              <ShimmerLayer />
              {loading ? "Analisando personas..." : "Analisar com 3 personas →"}
            </button>
          </div>

          {/* Loading */}
          {loading && (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 20,
                marginTop: 80,
              }}
            >
              <RadarLoader />
              <div style={{ textAlign: "center" }}>
                <p
                  style={{
                    color: "rgba(255,255,255,0.5)",
                    fontSize: 15,
                    fontWeight: 500,
                  }}
                >
                  Simulando reações do seu público
                </p>
                <p
                  style={{
                    color: "rgba(255,255,255,0.2)",
                    fontSize: 13,
                    marginTop: 4,
                  }}
                >
                  Isso pode levar alguns segundos...
                </p>
              </div>
            </div>
          )}

          {/* Results */}
          {personas && (
            <div style={{ marginTop: 64 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  marginBottom: 24,
                }}
              >
                <span
                  style={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: "rgba(255,255,255,0.5)",
                  }}
                >
                  Análise completa
                </span>
                <div
                  style={{
                    flex: 1,
                    height: 1,
                    background:
                      "linear-gradient(90deg, rgba(139,92,246,0.2), transparent)",
                  }}
                />
                <span style={{ fontSize: 12, color: "rgba(255,255,255,0.25)" }}>
                  {personas.filter((p) => p.clicaria).length}/{personas.length}{" "}
                  clicaria
                </span>
              </div>
              {personas.map((p, i) => (
                <PersonaCard key={i} persona={p} index={i} />
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}

function PresetButton({
  label,
  onClick,
}: {
  label: string;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        fontSize: 12,
        padding: "6px 12px",
        borderRadius: 999,
        background: hovered
          ? "rgba(139,92,246,0.12)"
          : "rgba(255,255,255,0.04)",
        border: hovered
          ? "1px solid rgba(139,92,246,0.4)"
          : "1px solid rgba(255,255,255,0.08)",
        color: hovered ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.4)",
        cursor: "pointer",
        fontFamily: "inherit",
        transition: "all 0.2s",
      }}
    >
      {label}
    </button>
  );
}

function ShimmerLayer() {
  return (
    <span
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background:
          "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.15) 50%, transparent 100%)",
        animation: "shimmer 2.5s ease-in-out infinite",
        pointerEvents: "none",
      }}
    />
  );
}

function RadarLoader() {
  return (
    <div style={{ position: "relative", width: 80, height: 80 }}>
      {[0, 0.4, 0.8].map((delay, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            border: "1px solid rgba(139, 92, 246, 0.6)",
            borderRadius: "50%",
            animation: `radar-pulse 2s ease-out ${delay}s infinite`,
            inset: `${i * 15}%`,
          }}
        />
      ))}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 10,
          height: 10,
          background: "#a855f7",
          borderRadius: "50%",
          animation: "dot-glow 2s ease-in-out infinite",
        }}
      />
    </div>
  );
}

const AVATAR_GRADIENTS = [
  "linear-gradient(135deg, #6d28d9, #4338ca)",
  "linear-gradient(135deg, #7c3aed, #be185d)",
  "linear-gradient(135deg, #0e7490, #4338ca)",
];

function PersonaCard({ persona, index }: { persona: Persona; index: number }) {
  const initials = persona.nome
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

  return (
    <div
      style={{
        background: "rgba(255,255,255,0.03)",
        border: `1px solid ${persona.clicaria ? "rgba(52,211,153,0.15)" : "rgba(248,113,113,0.15)"}`,
        borderRadius: 20,
        overflow: "hidden",
        marginBottom: 16,
        animation: `fadeInUp 0.5s cubic-bezier(0.16,1,0.3,1) ${index * 0.12}s both`,
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
      }}
    >
      {/* Top accent bar */}
      <div
        style={{
          height: 2,
          background: persona.clicaria
            ? "linear-gradient(90deg, transparent, #34d399, transparent)"
            : "linear-gradient(90deg, transparent, #f87171, transparent)",
        }}
      />

      {/* Header */}
      <div
        style={{
          padding: "20px 24px",
          display: "flex",
          alignItems: "center",
          gap: 16,
        }}
      >
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: 14,
            flexShrink: 0,
            background: AVATAR_GRADIENTS[index],
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 16,
            fontWeight: 700,
            color: "#fff",
            boxShadow: "0 4px 16px rgba(0,0,0,0.4)",
          }}
        >
          {initials}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ fontWeight: 600, fontSize: 15, margin: 0 }}>
            {persona.nome}, {persona.idade} anos
          </p>
          <p
            style={{
              fontSize: 13,
              color: "rgba(255,255,255,0.38)",
              margin: "2px 0 0",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {persona.profissao}
          </p>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            padding: "5px 12px",
            borderRadius: 999,
            flexShrink: 0,
            fontSize: 12,
            fontWeight: 700,
            ...(persona.clicaria
              ? {
                  background: "rgba(16,185,129,0.1)",
                  border: "1px solid rgba(52,211,153,0.3)",
                  color: "#34d399",
                  boxShadow: "0 0 12px rgba(52,211,153,0.1)",
                }
              : {
                  background: "rgba(239,68,68,0.1)",
                  border: "1px solid rgba(248,113,113,0.3)",
                  color: "#f87171",
                  boxShadow: "0 0 12px rgba(248,113,113,0.1)",
                }),
          }}
        >
          {persona.clicaria ? "✓ Clicaria" : "✗ Não clicaria"}
        </div>
      </div>

      {/* Divider */}
      <div
        style={{
          height: 1,
          background:
            "linear-gradient(90deg, transparent, rgba(139,92,246,0.15), transparent)",
        }}
      />

      {/* Description */}
      <p
        style={{
          padding: "16px 24px",
          margin: 0,
          fontSize: 13,
          color: "rgba(255,255,255,0.35)",
          fontStyle: "italic",
          lineHeight: 1.7,
        }}
      >
        {persona.descricao}
      </p>

      {/* Divider */}
      <div
        style={{
          height: 1,
          background:
            "linear-gradient(90deg, transparent, rgba(139,92,246,0.15), transparent)",
        }}
      />

      {/* Info rows */}
      <div
        style={{
          padding: "20px 24px",
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <InfoRow
          icon="💬"
          label="Por que?"
          value={persona.por_que}
          color="rgba(255,255,255,0.78)"
        />
        <InfoRow
          icon="⚠️"
          label="Desconfiança"
          value={persona.desconfianca}
          color="rgba(253,224,71,0.85)"
        />
        <InfoRow
          icon="👁"
          label="Chama atenção"
          value={persona.chama_atencao}
          color="rgba(196,181,253,0.9)"
        />

        {/* Suggested headline */}
        <div
          style={{
            borderRadius: 12,
            padding: "16px",
            background: "rgba(139,92,246,0.07)",
            border: "1px solid rgba(139,92,246,0.15)",
            marginTop: 4,
          }}
        >
          <p
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.1em",
              color: "rgba(168,85,247,0.6)",
              textTransform: "uppercase",
              margin: "0 0 8px",
            }}
          >
            💡 Headline sugerida
          </p>
          <p
            style={{
              fontSize: 14,
              fontWeight: 500,
              color: "rgba(255,255,255,0.9)",
              margin: 0,
              lineHeight: 1.6,
            }}
          >
            &ldquo;{persona.headline_sugerida}&rdquo;
          </p>
        </div>
      </div>
    </div>
  );
}

function InfoRow({
  icon,
  label,
  value,
  color,
}: {
  icon: string;
  label: string;
  value: string;
  color: string;
}) {
  return (
    <div style={{ display: "flex", gap: 12 }}>
      <span style={{ fontSize: 16, flexShrink: 0, marginTop: 2 }}>{icon}</span>
      <div>
        <span
          style={{
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: "0.1em",
            color: "rgba(255,255,255,0.22)",
            textTransform: "uppercase",
            display: "block",
            marginBottom: 4,
          }}
        >
          {label}
        </span>
        <p style={{ fontSize: 14, margin: 0, lineHeight: 1.65, color }}>
          {value}
        </p>
      </div>
    </div>
  );
}
