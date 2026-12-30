
"use client";

import { useState } from "react";
import FourierBackground from "./FourierBackground";
import AutomataLab from "./AutomataLab";

type LabType = "fourier" | "automata";

export default function ComputationLab() {
  const [active, setActive] = useState<LabType>("fourier");

  const labs: { id: LabType; label: string }[] = [
    {
      id: "fourier",
      label: "∿ FOURIER",
    },
    {
      id: "automata",
      label: "◎ AUTOMATA",
    },
  ];

  return (
    <div className="w-full font-mono">

      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="text-[10px] tracking-widest text-green-500">
          COMPUTATION_LAB.EXE
        </span>

        <span className="text-[10px] text-green-700">
          02 MODULES
        </span>
      </div>

      <div className="mb-3 grid grid-cols-2 gap-2">
        {labs.map((lab) => (
          <button
            key={lab.id}
            type="button"
            onClick={() => setActive(lab.id)}
            aria-pressed={active === lab.id}
            className={`rounded-md border px-3 py-3 text-xs transition-all duration-300 ${
              active === lab.id
                ? "border-green-400 bg-green-900/30 text-green-300 shadow-[0_0_15px_rgba(34,197,94,0.1)]"
                : "border-green-900/60 bg-black/40 text-green-700 hover:border-green-600 hover:text-green-400"
            }`}
          >
            {lab.label}
          </button>
        ))}
      </div>

      {active === "fourier" ? (
        <FourierBackground />
      ) : (
        <AutomataLab />
      )}

    </div>
  );
}
