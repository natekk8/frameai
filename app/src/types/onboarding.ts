export type OnboardingPhase = "idle" | "installing" | "ready" | "launched";

export interface InstallStage {
  id: "runtime" | "weights" | "verify";
  index: string;
  shortLabel: string;
  activeLabel: string;
  startAt: number;
  endAt: number;
}

export const INSTALL_STAGES: readonly InstallStage[] = [
  {
    id: "runtime",
    index: "01",
    shortLabel: "Runtime",
    activeLabel: "Checking local runtime",
    startAt: 0,
    endAt: 16,
  },
  {
    id: "weights",
    index: "02",
    shortLabel: "Weights",
    activeLabel: "Downloading model weights",
    startAt: 16,
    endAt: 86,
  },
  {
    id: "verify",
    index: "03",
    shortLabel: "Verify",
    activeLabel: "Verifying & warming cache",
    startAt: 86,
    endAt: 100,
  },
] as const;

export const TOTAL_MODEL_SIZE_GB = 2.4;
