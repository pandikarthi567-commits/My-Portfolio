import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, RotateCcw, Gamepad2 } from "lucide-react";

export default function BreakoutGameModal({ isOpen, onClose }) {
  const canvasRef = useRef(null);
  const [score, setScore] = useState(0);
  const [status, setStatus] = useState("playing"); // playing | won | lost
  const [resetKey, setResetKey] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const width = canvas.width;
    const height = canvas.height;

    let paddleW = 90;
    const paddleH = 11;
    let paddleX = (width - paddleW) / 2;

    let ballX = width / 2;
    let ballY = height - 45;
    let dx = 3.1;
    let dy = -3.1;
    const ballR = 7;

    const rows = 4;
    const cols = 7;
    const brickW = 64;
    const brickH = 18;
    const pad = 10;
    const offsetTop = 44;
    const offsetLeft = (width - (cols * brickW + (cols - 1) * pad)) / 2;

    const rowColors = ["#f59e0b", "#fbbf24", "#38bdf8", "#818cf8"];
    const bricks = [];
    for (let r = 0; r < rows; r++) {
      bricks[r] = [];
      for (let c = 0; c < cols; c++) {
        bricks[r][c] = { x: 0, y: 0, alive: true, color: rowColors[r % rowColors.length] };
      }
    }

    let currentScore = 0;
    let rightPressed = false;
    let leftPressed = false;
    let animId;
    let active = true;

    const handleKeyDown = (e) => {
      if (e.key === "ArrowRight" || e.key === "d") rightPressed = true;
      if (e.key === "ArrowLeft" || e.key === "a") leftPressed = true;
    };
    const handleKeyUp = (e) => {
      if (e.key === "ArrowRight" || e.key === "d") rightPressed = false;
      if (e.key === "ArrowLeft" || e.key === "a") leftPressed = false;
    };
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const relX = ((e.clientX - rect.left) / rect.width) * width;
      paddleX = Math.max(0, Math.min(width - paddleW, relX - paddleW / 2));
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    canvas.addEventListener("mousemove", handleMouseMove);

    const draw = () => {
      if (!active) return;
      ctx.clearRect(0, 0, width, height);

      // Subtle grid background
      ctx.fillStyle = "#0b0e17";
      ctx.fillRect(0, 0, width, height);

      // Bricks
      let remaining = 0;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const b = bricks[r][c];
          if (!b.alive) continue;
          remaining++;
          const bx = offsetLeft + c * (brickW + pad);
          const by = offsetTop + r * (brickH + pad);
          b.x = bx;
          b.y = by;
          ctx.fillStyle = b.color;
          ctx.beginPath();
          ctx.roundRect(bx, by, brickW, brickH, 4);
          ctx.fill();

          // Collision
          if (
            ballX + ballR > bx &&
            ballX - ballR < bx + brickW &&
            ballY + ballR > by &&
            ballY - ballR < by + brickH
          ) {
            dy = -dy;
            b.alive = false;
            currentScore += 10;
            setScore(currentScore);
          }
        }
      }

      if (remaining === 0) {
        active = false;
        setStatus("won");
        return;
      }

      // Paddle
      if (rightPressed) paddleX = Math.min(width - paddleW, paddleX + 6);
      if (leftPressed) paddleX = Math.max(0, paddleX - 6);

      ctx.fillStyle = "#f8fafc";
      ctx.beginPath();
      ctx.roundRect(paddleX, height - paddleH - 14, paddleW, paddleH, 6);
      ctx.fill();

      // Ball
      ctx.beginPath();
      ctx.arc(ballX, ballY, ballR, 0, Math.PI * 2);
      ctx.fillStyle = "#fbbf24";
      ctx.fill();

      // Wall bounce
      if (ballX + dx > width - ballR || ballX + dx < ballR) dx = -dx;
      if (ballY + dy < ballR) dy = -dy;
      else if (ballY + dy > height - paddleH - 14 - ballR) {
        if (ballX > paddleX && ballX < paddleX + paddleW) {
          const hitPos = (ballX - (paddleX + paddleW / 2)) / (paddleW / 2);
          dx = hitPos * 4.2;
          dy = -Math.abs(dy);
        } else if (ballY + dy > height - ballR) {
          active = false;
          setStatus("lost");
          return;
        }
      }

      ballX += dx;
      ballY += dy;
      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);

    return () => {
      active = false;
      cancelAnimationFrame(animId);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      canvas.removeEventListener("mousemove", handleMouseMove);
    };
  }, [isOpen, resetKey]);

  if (!isOpen) return null;

  const handleRestart = () => {
    setScore(0);
    setStatus("playing");
    setResetKey((k) => k + 1);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-xl rounded-2xl bg-[#11131a] border border-zinc-700/80 shadow-[0_30px_90px_rgba(0,0,0,0.9)] overflow-hidden"
        >
          <div className="flex items-center justify-between px-4 py-3 bg-[#181b24] border-b border-zinc-800">
            <div className="flex items-center gap-2 text-xs font-mono text-amber-300">
              <Gamepad2 size={16} />
              <span>DESK ARCADE · BREAKOUT</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-zinc-300">
                Score: <strong className="text-amber-400">{score}</strong> / 280
              </span>
              <button
                onClick={handleRestart}
                className="p-1.5 rounded-md bg-zinc-800 hover:bg-zinc-700 text-zinc-300 cursor-pointer transition"
                title="Restart game"
              >
                <RotateCcw size={14} />
              </button>
              <button
                onClick={onClose}
                className="p-1.5 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800 cursor-pointer transition"
                aria-label="Close arcade"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          <div className="relative p-3 bg-[#080a10] flex flex-col items-center">
            <canvas
              ref={canvasRef}
              width={560}
              height={340}
              className="w-full h-auto rounded-lg border border-zinc-800/80 cursor-none"
            />

            {status !== "playing" && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/75 backdrop-blur-sm">
                <p className="font-serif-editorial text-4xl text-white mb-2">
                  {status === "won" ? "You cleared the board!" : "Game Over"}
                </p>
                <p className="text-xs font-mono text-zinc-400 mb-5">
                  Final Score: {score}
                </p>
                <button
                  onClick={handleRestart}
                  className="px-5 py-2 rounded-full bg-amber-400 hover:bg-amber-300 text-zinc-950 font-semibold text-sm cursor-pointer transition"
                >
                  Play Again
                </button>
              </div>
            )}

            <p className="text-[11px] font-mono text-zinc-500 mt-2">
              Move mouse or use ← → arrow keys to bounce the ball
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
