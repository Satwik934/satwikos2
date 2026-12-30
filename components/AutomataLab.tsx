
"use client";

import { useEffect, useId, useState } from "react";

type Machine = {
  name: string;
  description: string;
  states: number;
  accept: number[];
  transitions: number[][];
  example: string;
};

const machines: Record<string, Machine> = {
  even: {
    name: "Even number of 1s",
    description: "L = { w ∈ {0,1}* | w contains an even number of 1s }",
    states: 2,
    accept: [0],
    transitions: [
      [0, 1],
      [1, 0],
    ],
    example: "1010",
  },
  odd: {
    name: "Odd number of 0s",
    description: "L = { w ∈ {0,1}* | w contains an odd number of 0s }",
    states: 2,
    accept: [1],
    transitions: [
      [1, 0],
      [0, 1],
    ],
    example: "1011",
  },
  ending: {
    name: "Strings ending in 01",
    description: "L = { w ∈ {0,1}* | w ends with 01 }",
    states: 3,
    accept: [2],
    transitions: [
      [1, 0],
      [1, 2],
      [1, 0],
    ],
    example: "1101",
  },
  divisible: {
    name: "Binary numbers divisible by 3",
    description: "L = { w ∈ {0,1}* | binary value of w ≡ 0 mod 3 }",
    states: 3,
    accept: [0],
    transitions: [
      [0, 1],
      [2, 0],
      [1, 2],
    ],
    example: "110",
  },
  substring: {
    name: "Contains substring 101",
    description: "L = { w ∈ {0,1}* | w contains 101 }",
    states: 4,
    accept: [3],
    transitions: [
      [0, 1],
      [2, 1],
      [0, 3],
      [3, 3],
    ],
    example: "11010",
  },
};

export default function AutomataLab() {
  const arrowId = useId();

  const [selected, setSelected] = useState("even");
  const [input, setInput] = useState("1010");
  const [position, setPosition] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(600);

  const machine = machines[selected];
  const valid = /^[01]*$/.test(input);

  let currentState = 0;

  const history = [0];

  for (let i = 0; i < position; i++) {
    currentState =
      machine.transitions[currentState][Number(input[i])];

    history.push(currentState);
  }

  const finished = valid && position === input.length;
  const accepted =
    finished && machine.accept.includes(currentState);

  useEffect(() => {
    if (!playing || !valid || position >= input.length) {
      return;
    }

    const timer = window.setTimeout(() => {
      setPosition((previous) => previous + 1);
    }, speed);

    return () => window.clearTimeout(timer);
  }, [playing, position, input, speed, valid]);

  useEffect(() => {
    if (finished) {
      setPlaying(false);
    }
  }, [finished]);

  const reset = () => {
    setPosition(0);
    setPlaying(false);
  };

  const changeMachine = (key: string) => {
    setSelected(key);
    setInput(machines[key].example);
    reset();
  };

  const nodes = Array.from(
    { length: machine.states },
    (_, i) => ({
      x: 70 + (i * 380) / (machine.states - 1),
      y: 125,
    })
  );

  return (
    <div className="lab-panel w-full rounded-xl border border-green-900/70 bg-[#030803]/95 p-4 font-mono shadow-[0_0_50px_rgba(34,197,94,0.08)]">
      {/* HEADER */}
      <div className="mb-4 flex items-center justify-between gap-2">
        <div>
          <p className="text-xs font-bold text-green-400">
            ◉ AUTOMATA_LAB.EXE
          </p>

          <p className="mt-1 text-[10px] text-green-800">
            DETERMINISTIC FINITE AUTOMATON
          </p>
        </div>

        <span className="text-[10px] text-green-400">
          {playing ? "● RUNNING" : "● READY"}
        </span>
      </div>

      {/* LANGUAGE SELECTOR */}
      <select
        value={selected}
        onChange={(e) => changeMachine(e.target.value)}
        aria-label="Select formal language"
        className="w-full rounded-md border border-green-900 bg-black p-3 text-xs text-green-400 outline-none"
      >
        {Object.entries(machines).map(([key, value]) => (
          <option key={key} value={key}>
            {value.name}
          </option>
        ))}
      </select>

      <p className="mt-3 break-words text-[11px] leading-relaxed text-green-600">
        {machine.description}
      </p>

      {/* STATE DIAGRAM */}
      <div className="mt-4 overflow-hidden rounded-md border border-green-950 bg-black/40">
        <svg
          viewBox="0 0 520 250"
          className="w-full"
          role="img"
          aria-label="Finite automaton state diagram"
        >
          <defs>
            <marker
              id={arrowId}
              markerWidth="7"
              markerHeight="7"
              refX="6"
              refY="3"
              orient="auto"
            >
              <path d="M0 0 L6 3 L0 6" fill="#4ade80" />
            </marker>
          </defs>

          {/* GRID */}
          {Array.from({ length: 17 }, (_, i) => (
            <line
              key={`vertical-${i}`}
              x1={i * 32}
              y1="0"
              x2={i * 32}
              y2="250"
              stroke="#4ade80"
              opacity="0.06"
            />
          ))}

          {Array.from({ length: 8 }, (_, i) => (
            <line
              key={`horizontal-${i}`}
              x1="0"
              y1={i * 32}
              x2="520"
              y2={i * 32}
              stroke="#4ade80"
              opacity="0.06"
            />
          ))}

          {/* START ARROW */}
          <path
            d="M10 125 H39"
            stroke="#4ade80"
            fill="none"
            markerEnd={`url(#${arrowId})`}
          />

          {/* TRANSITIONS */}
          {machine.transitions.map((targets, from) =>
            targets.map((to, symbol) => {
              const a = nodes[from];
              const b = nodes[to];

              const active =
                position > 0 &&
                history[position - 1] === from &&
                currentState === to &&
                Number(input[position - 1]) === symbol;

              const color = active
                ? "#bbf7d0"
                : "#4ade80";

              const opacity = active ? 1 : 0.65;

              if (from === to) {
                const top = symbol === 0;
                const direction = top ? -1 : 1;

                return (
                  <g key={`${from}-${symbol}`}>
                    <path
                      d={`M${a.x - 18} ${a.y + direction * 24}
                          C${a.x - 45} ${a.y + direction * 100},
                           ${a.x + 45} ${a.y + direction * 100},
                           ${a.x + 18} ${a.y + direction * 24}`}
                      fill="none"
                      stroke={color}
                      opacity={opacity}
                      strokeWidth={active ? 3 : 1.5}
                      markerEnd={`url(#${arrowId})`}
                    />

                    <text
                      x={a.x}
                      y={a.y + direction * 86}
                      textAnchor="middle"
                      fill={color}
                      fontSize="12"
                    >
                      {symbol}
                    </text>
                  </g>
                );
              }

              const forward = to > from;
              const direction = forward ? 1 : -1;

              const curve =
                (forward ? -1 : 1) *
                (symbol === 0 ? 45 : 75);

              const startX = a.x + direction * 27;
              const endX = b.x - direction * 29;
              const midX = (a.x + b.x) / 2;

              return (
                <g key={`${from}-${symbol}`}>
                  <path
                    d={`M${startX} ${a.y}
                        Q${midX} ${a.y + curve * 2}
                         ${endX} ${b.y}`}
                    fill="none"
                    stroke={color}
                    opacity={opacity}
                    strokeWidth={active ? 3 : 1.5}
                    markerEnd={`url(#${arrowId})`}
                  />

                  <text
                    x={midX}
                    y={a.y + curve + (forward ? -7 : 14)}
                    textAnchor="middle"
                    fill={color}
                    fontSize="12"
                  >
                    {symbol}
                  </text>
                </g>
              );
            })
          )}

          {/* STATES */}
          {nodes.map((node, i) => (
            <g key={i}>
              <circle
                cx={node.x}
                cy={node.y}
                r="28"
                fill={
                  currentState === i
                    ? "#14532d"
                    : "#030803"
                }
                stroke={
                  currentState === i
                    ? "#86efac"
                    : "#4ade80"
                }
                strokeWidth={currentState === i ? 3 : 1.5}
                style={{
                  filter:
                    currentState === i
                      ? "drop-shadow(0 0 8px #22c55e)"
                      : "none",
                }}
              />

              {machine.accept.includes(i) && (
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="23"
                  fill="none"
                  stroke="#4ade80"
                />
              )}

              <text
                x={node.x}
                y={node.y + 5}
                textAnchor="middle"
                fill="#bbf7d0"
                fontSize="15"
              >
                q{i}
              </text>
            </g>
          ))}
        </svg>
      </div>

      {/* INPUT STRING */}
      <div className="mt-4">
        <label
          htmlFor="automata-input"
          className="mb-2 block text-xs text-gray-400"
        >
          Input string (Σ = {"{0, 1}"})
        </label>

        <input
          id="automata-input"
          value={input}
          maxLength={64}
          onChange={(e) => {
            setInput(e.target.value);
            reset();
          }}
          placeholder="Enter a binary string"
          className="w-full rounded-md border border-green-900 bg-black px-3 py-3 text-sm text-green-300 outline-none focus:border-green-400"
        />

        {!valid && (
          <p className="mt-2 text-xs text-red-400">
            Only binary symbols 0 and 1 are allowed.
          </p>
        )}
      </div>

      {/* INPUT TAPE */}
      <div className="mt-3 flex min-h-9 flex-wrap gap-1">
        {input.length === 0 && (
          <span className="text-sm text-green-600">
            ε (empty string)
          </span>
        )}

        {input.split("").map((symbol, i) => (
          <span
            key={i}
            className={`flex h-8 w-8 items-center justify-center rounded border text-xs ${
              i < position
                ? "border-green-600 bg-green-900/50 text-green-300"
                : i === position
                ? "border-green-400 bg-green-950 text-green-400"
                : "border-green-950 text-gray-500"
            }`}
          >
            {symbol}
          </span>
        ))}
      </div>

      {/* EXECUTION STATUS */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-green-400">
          STATE: q{currentState}
        </span>

        <span className="text-gray-400">
          STEP: {position}/{input.length}
        </span>

        {finished && (
          <span
            className={
              accepted
                ? "font-bold text-green-400"
                : "font-bold text-red-400"
            }
          >
            {accepted ? "✓ ACCEPTED" : "✕ REJECTED"}
          </span>
        )}
      </div>

      {/* CONTROLS */}
      <div className="mt-4 grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={reset}
          className="rounded-md border border-green-900 py-3 text-xs text-green-400 hover:bg-green-900/30"
        >
          RESET
        </button>

        <button
          type="button"
          disabled={!valid || finished || playing}
          onClick={() => setPosition((p) => p + 1)}
          className="rounded-md border border-green-900 py-3 text-xs text-green-400 hover:bg-green-900/30 disabled:opacity-30"
        >
          STEP →
        </button>

        <button
          type="button"
          disabled={!valid || finished}
          onClick={() => setPlaying((p) => !p)}
          className="rounded-md border border-green-500 bg-green-900/30 py-3 text-xs text-green-300 hover:bg-green-900/50 disabled:opacity-30"
        >
          {playing ? "Ⅱ PAUSE" : "▶ RUN"}
        </button>
      </div>

      {/* SIMULATION SPEED */}
      <div className="mt-4">
        <div className="mb-2 flex justify-between text-xs">
          <span className="text-gray-400">
            Transition delay
          </span>

          <span className="text-green-400">
            {speed} ms
          </span>
        </div>

        <input
          type="range"
          min="100"
          max="1500"
          step="100"
          value={speed}
          onChange={(e) => setSpeed(Number(e.target.value))}
          className="w-full accent-green-400"
          aria-label="Transition delay"
        />
      </div>

      {/* TRANSITION TABLE */}
      <details className="mt-4 rounded-md border border-green-900/60 p-3">
        <summary className="cursor-pointer text-xs text-green-400">
          VIEW TRANSITION TABLE
        </summary>

        <table className="mt-3 w-full text-center text-xs">
          <thead className="text-green-600">
            <tr>
              <th className="p-2">State</th>
              <th className="p-2">0</th>
              <th className="p-2">1</th>
            </tr>
          </thead>

          <tbody>
            {machine.transitions.map((row, i) => (
              <tr
                key={i}
                className={`border-t border-green-950 ${
                  currentState === i
                    ? "bg-green-900/30 text-green-300"
                    : "text-gray-400"
                }`}
              >
                <td className="p-2">
                  {i === 0 ? "→ " : ""}
                  {machine.accept.includes(i) ? "* " : ""}
                  q{i}
                </td>

                <td className="p-2">q{row[0]}</td>
                <td className="p-2">q{row[1]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>

      <div className="mt-4 border-t border-green-900/50 pt-3 text-[10px] text-green-800">
        SATWIK OS // FORMAL LANGUAGE ENGINE
      </div>
    </div>
  );
}
