"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

const WINNING_COMBOS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // Cols
  [0, 4, 8], [2, 4, 6]             // Diagonals
];

export default function Game({ onComplete }) {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isPlayerTurn, setIsPlayerTurn] = useState(true); // Player is 'X'
  const [winner, setWinner] = useState(null); // 'X', 'O', 'Draw'
  const [winningLine, setWinningLine] = useState([]);
  const [isExiting, setIsExiting] = useState(false);

  // Check game status
  useEffect(() => {
    // Check for a winner
    for (let combo of WINNING_COMBOS) {
      const [a, b, c] = combo;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        setWinner(board[a]);
        setWinningLine(combo);
        triggerCelebration();
        return;
      }
    }

    // Check for a draw
    if (!board.includes(null)) {
      setWinner("Draw");
      return;
    }

    // AI Move
    if (!isPlayerTurn && !winner) {
      const timer = setTimeout(() => {
        makeAiMove();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [board, isPlayerTurn, winner]);

  const triggerCelebration = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#000000', '#dc2626', '#ffffff']
    });
  };

  const handleCellClick = (index) => {
    if (board[index] || winner || !isPlayerTurn) return;

    const newBoard = [...board];
    newBoard[index] = "X";
    setBoard(newBoard);
    setIsPlayerTurn(false);
  };

  const makeAiMove = () => {
    // 1. Check if AI can win
    for (let combo of WINNING_COMBOS) {
      const [a, b, c] = combo;
      const cells = [board[a], board[b], board[c]];
      if (cells.filter(v => v === "O").length === 2 && cells.includes(null)) {
        const emptyIndex = combo[cells.indexOf(null)];
        executeAiMove(emptyIndex);
        return;
      }
    }

    // 2. Check if AI needs to block Player
    for (let combo of WINNING_COMBOS) {
      const [a, b, c] = combo;
      const cells = [board[a], board[b], board[c]];
      if (cells.filter(v => v === "X").length === 2 && cells.includes(null)) {
        const emptyIndex = combo[cells.indexOf(null)];
        executeAiMove(emptyIndex);
        return;
      }
    }

    // 3. Take center if available
    if (!board[4]) {
      executeAiMove(4);
      return;
    }

    // 4. Take random available corner/edge
    const availableIndices = board.map((val, idx) => val === null ? idx : null).filter(val => val !== null);
    if (availableIndices.length > 0) {
      const randomIndex = availableIndices[Math.floor(Math.random() * availableIndices.length)];
      executeAiMove(randomIndex);
    }
  };

  const executeAiMove = (index) => {
    const newBoard = [...board];
    newBoard[index] = "O";
    setBoard(newBoard);
    setIsPlayerTurn(true);
  };

  const handleReset = () => {
    setBoard(Array(9).fill(null));
    setIsPlayerTurn(true);
    setWinner(null);
    setWinningLine([]);
  };

  const handleEnterSite = () => {
    setIsExiting(true);
    setTimeout(() => {
      onComplete();
    }, 800);
  };

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#f8f8f6] px-4 overflow-hidden halftone-dots-dense"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Header Overlay Notice */}
          <div className="text-center max-w-xl mb-8 relative z-10 bg-white p-6 border-2 border-black shadow-[4px_4px_0px_#000]">
            <div className="inline-block px-3 py-1 bg-red-600 text-white text-[10px] uppercase tracking-widest mb-2 font-body">
            Access Requires Insight
            </div>
            <h1 className="text-2xl md:text-4xl font-heading text-black uppercase  leading-none">
              Unlock the experience.
            </h1>
            <p className="text-black font-medium text-xs mt-2 tracking-wider uppercase">
              Before entering, demonstrate your ability to think strategically.
            </p>
          </div>

          {/* Game Board Print Matrix Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-4 md:p-6 rounded-none border-2 border-black shadow-[8px_8px_0px_#000] max-w-[360px] w-full aspect-square flex-shrink-0 grid grid-cols-3 gap-3 relative z-10"
          >
            {board.map((cell, idx) => {
              const isWinningCell = winningLine.includes(idx);
              return (
                <button
                  key={idx}
                  onClick={() => handleCellClick(idx)}
                  className={`w-full h-full aspect-square rounded-none flex items-center justify-center transition-all duration-200 relative group overflow-hidden border-2 ${
                    cell ? "bg-white cursor-default" : "bg-[#f8f8f6] hover:bg-black interactive"
                  } ${isWinningCell ? "border-red-600 bg-red-50" : "border-black"}`}
                >
                  {cell && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className={`font-heading font-black text-5xl md:text-7xl select-none ${
                        cell === "X" ? "text-black" : "text-red-600"
                      }`}
                    >
                      {cell}
                    </motion.span>
                  )}

                  {!cell && !winner && isPlayerTurn && (
                    <span className="font-heading font-black text-4xl text-white opacity-0 group-hover:opacity-100 transition-opacity select-none block">
                      X
                    </span>
                  )}

                  {/* Blinking notification for initial move to guide the user without confusion */}
                  {!cell && !winner && isPlayerTurn && board.every(c => c === null) && idx === 4 && (
                    <span className="absolute inset-2 border-2 border-dashed border-red-600 bg-red-50 flex flex-col items-center justify-center animate-pulse pointer-events-none z-10 group-hover:opacity-0 transition-opacity">
                      <span className="text-[9px] font-black font-body text-red-600 tracking-widest uppercase text-center leading-tight px-1">
                        Click Here
                      </span>
                    </span>
                  )}
                </button>
              );
            })}
          </motion.div>

          {/* Turn indicator / Actions */}
          <div className="mt-8 h-20 flex flex-col items-center justify-center relative z-10">
            <AnimatePresence mode="wait">
              {!winner ? (
                <motion.div
                  key={isPlayerTurn ? "player" : "ai"}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="bg-white px-4 py-2 border-2 border-black shadow-[2px_2px_0px_#000] flex items-center gap-2 text-xs font-bold text-black uppercase tracking-wider"
                >
                  {isPlayerTurn ? (
                    <>
                      <span className="w-2 h-2 bg-red-600 animate-pulse" />
                      Awaiting Action (X)
                    </>
                  ) : (
                    <>
                      <span className="w-2 h-2 bg-black animate-pulse" />
                      Node Processing...
                    </>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center gap-3 bg-white p-4 border-2 border-black shadow-[4px_4px_0px_#000]"
                >
                  <p className="text-xs font-body text-black uppercase tracking-wider">
                    {winner === "Draw" ? "STATUS: STRATEGIC DEADLOCK" : winner === "X" ? "STATUS: DECRYPTION SECURED" : "STATUS: ACCESS DENIED"}
                  </p>
                  
                  <div className="flex gap-3">
                    {winner === "O" && (
                      <button
                        onClick={handleReset}
                        className="px-6 py-2 bg-black border-2 border-black text-white hover:bg-red-600 transition-all font-black font-heading text-xs uppercase tracking-widest interactive shadow-[3px_3px_0px_#dc2626] hover:shadow-[3px_3px_0px_#000]"
                      >
                        Try Again
                      </button>
                    )}

                    {winner === "Draw" && (
                      <>
                        <button
                          onClick={handleReset}
                          className="px-4 py-2 bg-white border-2 border-black text-black hover:bg-black hover:text-white transition-all font-black font-heading text-xs uppercase tracking-widest interactive shadow-[2px_2px_0px_#000]"
                        >
                          Try Again
                        </button>
                        <button
                          onClick={handleEnterSite}
                          className="px-6 py-2 bg-black border-2 border-black text-white hover:bg-red-600 transition-all font-black font-heading text-xs uppercase tracking-widest interactive shadow-[3px_3px_0px_#dc2626] hover:shadow-[3px_3px_0px_#000]"
                        >
                          Enter Website
                        </button>
                      </>
                    )}

                    {winner === "X" && (
                      <button
                        onClick={handleEnterSite}
                        className="px-6 py-2 bg-black border-2 border-black text-white hover:bg-red-600 transition-all font-black font-heading text-xs uppercase tracking-widest interactive shadow-[3px_3px_0px_#dc2626] hover:shadow-[3px_3px_0px_#000]"
                      >
                        Enter Website
                      </button>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
