import { useState } from "react";

type Command = "NAPRIJED" | "LIJEVO" | "DESNO" | "UZMI" | "VRATI";

type Position = {
  row: number;
  col: number;
  direction: number;
  hasDumbbell: boolean;
};

const SIZE = 5;

const COMMANDS: Command[] = ["NAPRIJED", "LIJEVO", "DESNO", "UZMI", "VRATI"];

const START = { row: 4, col: 0 };
const TARGET = { row: 1, col: 3 };

const directionArrows = ["↑", "→", "↓", "←"];

export default function RobotChallenge() {
  const [commands, setCommands] = useState<Command[]>([]);
  const [robot, setRobot] = useState<Position>({
    ...START,
    direction: 0,
    hasDumbbell: false,
  });
  const [message, setMessage] = useState("Sastavi naredbe, pa pokreni robota.");
  const [success, setSuccess] = useState(false);
  const [isRunning, setIsRunning] = useState(false);

  function addCommand(command: Command) {
    setCommands((current) => [...current, command]);
    setSuccess(false);
    setMessage("Naredba je dodana u program.");
  }

  function removeLast() {
    setCommands((current) => current.slice(0, -1));
    setSuccess(false);
  }

  function reset() {
    setCommands([]);
    setRobot({
      ...START,
      direction: 0,
      hasDumbbell: false,
    });
    setMessage("Robot je vraćen na početak.");
    setSuccess(false);
  }

  
  async function runProgram() {
    if (isRunning || commands.length === 0) return;

    setIsRunning(true);
    setSuccess(false);
    setMessage("Robot započinje izvršavanje programa...");

    let current: Position = {
      ...START,
      direction: 0,
      hasDumbbell: false,
    };

    let pickedUp = false;

    const wait = (ms: number) =>
      new Promise((resolve) => setTimeout(resolve, ms));

    try {
      setRobot({ ...current });
      await wait(500);

      for (const command of commands) {
        if (command === "LIJEVO") {
          current.direction = (current.direction + 3) % 4;
        }

        if (command === "DESNO") {
          current.direction = (current.direction + 1) % 4;
        }

        if (command === "NAPRIJED") {
          const moves = [
            { row: -1, col: 0 },
            { row: 0, col: 1 },
            { row: 1, col: 0 },
            { row: 0, col: -1 },
          ];

          const move = moves[current.direction];
          const nextRow = current.row + move.row;
          const nextCol = current.col + move.col;

          if (
            nextRow < 0 ||
            nextRow >= SIZE ||
            nextCol < 0 ||
            nextCol >= SIZE
          ) {
            setMessage("Greška! Robot pokušava izaći iz mape.");
            setSuccess(false);
            return;
          }

          current.row = nextRow;
          current.col = nextCol;
        }

        if (command === "UZMI") {
          if (
            current.row !== TARGET.row ||
            current.col !== TARGET.col ||
            current.hasDumbbell
          ) {
            setMessage("Robot nije na pravom mjestu za uzimanje bučice.");
            setSuccess(false);
            return;
          }

          current.hasDumbbell = true;
          pickedUp = true;
        }

        if (command === "VRATI") {
          if (
            current.row !== START.row ||
            current.col !== START.col ||
            !current.hasDumbbell
          ) {
            setMessage("Robot mora donijeti bučicu na početnu poziciju.");
            setSuccess(false);
            return;
          }

          current.hasDumbbell = false;
        }

        setRobot({ ...current });
        setMessage(`Robot izvršava naredbu: ${command}`);
        await wait(500);
      }

      if (
        current.row === START.row &&
        current.col === START.col &&
        !current.hasDumbbell &&
        pickedUp
      ) {
        setMessage("Odlično! Robot je uspješno vratio bučicu! 🎉");
        setSuccess(true);
      } else {
        setMessage(
          "Program je završen, ali zadatak nije riješen. Provjeri redoslijed naredbi.",
        );
        setSuccess(false);
      }
    } finally {
      setIsRunning(false);
    }
  }

  return (
    <div
      style={{
        background: "#111827",
        color: "white",
        borderRadius: 16,
        padding: 20,
        marginTop: 20,
      }}
    >
      <h2>🤖 Robot R-01</h2>

      <p>
        Robot počinje u donjem lijevom uglu i gleda prema gore. Pronađi bučicu,
        uzmi je i vrati na početak.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${SIZE}, 1fr)`,
          gap: 6,
          maxWidth: 350,
          margin: "20px auto",
        }}
      >
        {Array.from({ length: SIZE * SIZE }, (_, index) => {
          const row = Math.floor(index / SIZE);
          const col = index % SIZE;

          const isRobot = robot.row === row && robot.col === col;
          const isTarget = TARGET.row === row && TARGET.col === col;
          const isStart = START.row === row && START.col === col;

          return (
            <div
              key={index}
              style={{
                aspectRatio: "1",
                background: isRobot ? "#075985" : "#273449",
                border: isRobot ? "2px solid #00e5ff" : "1px solid #475569",
                borderRadius: 9,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 25,
              }}
            >
              {isRobot
                ? `🤖${directionArrows[robot.direction]}`
                : isTarget && !robot.hasDumbbell
                  ? "🏋️"
                  : isStart
                    ? "🏠"
                    : ""}
            </div>
          );
        })}
      </div>

      <p style={{ textAlign: "center", color: "#94a3b8" }}>
        🏠 Početak · 🏋️ Bučica · 🤖 Robot
      </p>

      <h3>Izaberi naredbu</h3>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 8,
        }}
      >
        {COMMANDS.map((command) => (
          <button
            key={command}
            disabled={isRunning}
            onClick={() => addCommand(command)}
            style={{
              background: "#164e63",
              color: "white",
              border: "1px solid #0891b2",
              borderRadius: 8,
              padding: "10px 12px",
              cursor: "pointer",
            }}
          >
            {command}
          </button>
        ))}
      </div>

      <h3>Tvoj program</h3>

      <div
        style={{
          background: "#020617",
          padding: 12,
          borderRadius: 8,
          minHeight: 55,
          lineHeight: 2,
        }}
      >
        {commands.length === 0
          ? "Ovdje će se pojaviti tvoje naredbe."
          : commands.map((command, index) => (
              <div key={index}>
                {index + 1}. {command}
              </div>
            ))}
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 8,
          marginTop: 15,
        }}
      >
        <button onClick={runProgram} disabled={isRunning}>
  {isRunning ? "⏳ Robot radi..." : "▶ Pokreni program"}
</button>
        <button onClick={removeLast} disabled={isRunning}>
  Obriši zadnju
</button>
        <button onClick={reset} disabled={isRunning}>
  ↻ Počni ponovo
</button>
      </div>

      <p
        style={{
          marginTop: 18,
          padding: 12,
          borderRadius: 8,
          background: success ? "#14532d" : "#1e293b",
        }}
      >
        {message}
      </p>

      {success && (
        <p style={{ color: "#4ade80", fontWeight: "bold" }}>
          Zadatak uspješno riješen!
        </p>
      )}
    </div>
  );
}
