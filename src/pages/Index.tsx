import { useState, useEffect, useCallback, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Copy, Check, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { VALENTIN_CONFIG } from "@/config/valentinConfig";
import { launchConfetti } from "@/lib/confetti";

const { defaults, ui, accepted: acceptedCfg, steps } = VALENTIN_CONFIG;
const MAX_STEPS = steps.length;

/** Replace {apodo} and {de} placeholders */
const t = (template: string, apodo: string, de: string) =>
  template.replace(/\{apodo\}/g, apodo).replace(/\{de\}/g, de);

const Index = () => {
  const [searchParams] = useSearchParams();
  const para = searchParams.get("para") || defaults.para;
  const de = searchParams.get("de") || defaults.de;
  const apodo = searchParams.get("apodo") || defaults.apodo;

  const [stepIndex, setStepIndex] = useState(0);
  const [accepted, setAccepted] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [copied, setCopied] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (accepted) {
      document.title = `💖 ¡${apodo} dijo que sí!`;
    } else if (stepIndex > 0) {
      document.title = `🧸 ${apodo}, ¿San Valentín? (intento ${stepIndex + 1})`;
    } else {
      document.title = `💗 ${apodo}, ¿quieres ser mi San Valentín?`;
    }
  }, [stepIndex, accepted, apodo]);

  const handleNo = useCallback(() => {
    setStepIndex((prev) => Math.min(prev + 1, MAX_STEPS - 1));
    setImgLoaded(false);
    setImgError(false);
  }, []);

  const handleYes = useCallback(() => {
    setAccepted(true);
    if (canvasRef.current) launchConfetti(canvasRef.current, 4000);
  }, []);

  const handleReset = useCallback(() => {
    setAccepted(false);
    setStepIndex(0);
    setImgLoaded(false);
    setImgError(false);
  }, []);

  const handleCopyLink = useCallback(() => {
    const url = new URL(window.location.href);
    url.searchParams.set("para", para);
    url.searchParams.set("de", de);
    url.searchParams.set("apodo", apodo);
    navigator.clipboard.writeText(url.toString()).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(() => {
      window.prompt("Copia este enlace:", url.toString());
    });
  }, [para, de, apodo]);

  const yesScale = 1 + Math.min(stepIndex * 0.07, 0.8);
  const noScale = Math.max(1 - stepIndex * 0.03, 0.7);
  const noOpacity = Math.max(1 - stepIndex * 0.04, 0.5);

  const currentStep = stepIndex > 0 ? steps[Math.min(stepIndex - 1, MAX_STEPS - 1)] : null;
  const currentText = stepIndex === 0
    ? t(ui.h1, apodo, de)
    : t(currentStep!.text, apodo, de);
  const currentMedia = stepIndex === 0
    ? steps[0].media
    : currentStep!.media;

  const stepLabel = currentStep
    ? `step-${String(currentStep.id).padStart(2, "0")}`
    : "step-01";

  return (
    <div
      className="grain-overlay relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-8"
      style={{ background: "linear-gradient(135deg, hsl(var(--rose-start)), hsl(var(--rose-end)))" }}
    >
      {/* Blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-rose-blob1 opacity-40 blur-3xl animate-blob-float" />
        <div className="absolute top-1/3 -right-16 h-64 w-64 rounded-full bg-rose-blob2 opacity-30 blur-3xl animate-blob-float" style={{ animationDelay: "3s" }} />
        <div className="absolute -bottom-10 left-1/3 h-56 w-56 rounded-full bg-rose-blob3 opacity-35 blur-3xl animate-blob-float" style={{ animationDelay: "6s" }} />
      </div>

      <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-50" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 w-full max-w-[560px] rounded-2xl border border-border/50 p-6 sm:p-8 shadow-lg"
        style={{
          background: "rgba(255, 255, 255, 0.65)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderRadius: "24px",
        }}
      >
        <AnimatePresence mode="wait">
          {!accepted ? (
            <motion.div
              key={`step-${stepIndex}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <p className="mb-2 text-center text-sm font-medium text-muted-foreground tracking-wide">
                {t(ui.header, apodo, de)}
              </p>

              <h1 className="mb-3 text-center font-display text-3xl sm:text-4xl font-bold text-foreground leading-tight">
                {stepIndex === 0 ? (
                  <>
                    {apodo}, ¿quieres ser mi
                    <br />
                    <span className="text-primary">San Valentín</span>?
                  </>
                ) : (
                  <span className="text-2xl sm:text-3xl">{currentText}</span>
                )}
              </h1>

              {stepIndex === 0 && (
                <p className="mb-5 text-center text-muted-foreground text-sm sm:text-base">
                  {t(ui.subtitle, apodo, de)}
                </p>
              )}

              {/* Media */}
              <div className="relative mx-auto mb-6 flex h-48 w-48 sm:h-56 sm:w-56 items-center justify-center overflow-hidden rounded-2xl bg-secondary">
                {!imgLoaded && !imgError && (
                  <Skeleton className="absolute inset-0 rounded-2xl" />
                )}
                {imgError ? (
                  <div className="flex flex-col items-center justify-center gap-2 p-4 text-center">
                    <span className="text-4xl">🧸</span>
                    <p className="text-xs text-muted-foreground leading-tight">
                      Reemplaza el GIF en
                      <br />
                      <code className="text-[10px] font-mono text-primary">/public/bubu-dudu/{stepLabel}.gif</code>
                    </p>
                  </div>
                ) : (
                  <img
                    src={currentMedia}
                    alt={`Bubu & Dudu - paso ${stepIndex}`}
                    className={`h-full w-full rounded-2xl object-cover transition-opacity duration-300 ${imgLoaded ? "opacity-100" : "opacity-0"}`}
                    onLoad={() => setImgLoaded(true)}
                    onError={() => setImgError(true)}
                  />
                )}
              </div>

              {/* Buttons */}
              <div className="flex items-center justify-center gap-4">
                <motion.div
                  style={{ transform: `scale(${yesScale})` }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <Button
                    onClick={handleYes}
                    aria-label="Sí, quiero ser tu San Valentín"
                    className="rounded-full px-8 py-3 text-base font-semibold shadow-md"
                    size="lg"
                  >
                    <Heart className="mr-1 h-4 w-4" />
                    Sí
                  </Button>
                </motion.div>
                <div style={{ transform: `scale(${noScale})`, opacity: noOpacity }}>
                  <Button
                    onClick={handleNo}
                    variant="outline"
                    aria-label="No, todavía no"
                    className="rounded-full border-primary/30 px-6 py-3 text-base text-muted-foreground hover:border-primary/50 hover:text-foreground"
                    size="lg"
                  >
                    No
                  </Button>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="accepted"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, type: "spring" }}
              className="text-center"
            >
              <div className="mb-4 text-6xl">{acceptedCfg.emoji}</div>
              <h1 className="mb-3 font-display text-3xl sm:text-4xl font-bold text-foreground">
                {t(acceptedCfg.title, apodo, de).split(apodo).map((part, i, arr) =>
                  i < arr.length - 1 ? (
                    <span key={i}>{part}<span className="text-primary">{apodo}</span></span>
                  ) : (
                    <span key={i}>{part}</span>
                  )
                )}
              </h1>
              <p className="mb-2 text-lg text-muted-foreground">{t(acceptedCfg.subtitle, apodo, de)}</p>

              <div className="mx-auto mt-6 max-w-md rounded-2xl border border-border/50 bg-secondary/50 p-5 text-left">
                <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-primary">
                  {acceptedCfg.recuerdoLabel}
                </p>
                <p className="text-sm text-foreground leading-relaxed">
                  {acceptedCfg.recuerdo}
                </p>
              </div>

              <Button onClick={handleReset} variant="ghost" className="mt-6 text-muted-foreground" aria-label="Reiniciar">
                <RotateCcw className="mr-1 h-4 w-4" />
                Reiniciar
              </Button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <div className="mt-6 flex items-center justify-between border-t border-border/30 pt-4">
          <p className="text-xs text-muted-foreground">{t(ui.footer, apodo, de)}</p>
          <Button
            onClick={handleCopyLink}
            variant="ghost"
            size="sm"
            className="text-xs text-muted-foreground hover:text-foreground"
            aria-label="Copiar enlace personalizado"
          >
            {copied ? <><Check className="mr-1 h-3 w-3" /> Copiado</> : <><Copy className="mr-1 h-3 w-3" /> Copiar link</>}
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

export default Index;
