import React from 'react';
import { HeartIcon, StarIcon } from './icons';

interface ScoreboardProps {
  score: number;
  lives: number;
  level: number;
  currentSentence: number;
  totalSentences: number;
  tries: number;
}

const Scoreboard: React.FC<ScoreboardProps> = ({ score, lives, level, currentSentence, totalSentences, tries }) => {
  return (
    <div className="grid grid-cols-[1fr_auto] items-center min-w-0 flex-1 bg-slate-900/70 p-2 rounded-lg border border-slate-700 gap-1 sm:flex sm:justify-between sm:p-4 sm:gap-4">
      {/* Left: Score */}
      <div className="flex items-center gap-1 sm:gap-2 justify-start flex-shrink-0">
        <StarIcon className="w-5 h-5 sm:w-8 sm:h-8 text-yellow-400"/>
        <span className="text-lg sm:text-2xl font-bold text-white">{score}</span>
      </div>
      
      {/* Middle: Level Info */}
      <div className="col-span-2 row-start-1 flex flex-wrap items-center justify-center gap-x-2 text-center min-w-0 sm:block">
         <span className="font-bold text-sm text-sky-400 block">Nivel {level}</span>
         <span className="font-bold text-sm sm:text-xl text-sky-300 block">
            Frase {currentSentence} / {totalSentences}
        </span>
      </div>

      {/* Right: Lives & Tries */}
      <div className="flex flex-col items-end flex-shrink-0">
        <div className="flex items-center gap-1 sm:gap-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <HeartIcon key={i} className={`w-5 h-5 sm:w-8 sm:h-8 transition-all duration-300 ${i < lives ? 'text-red-500' : 'text-slate-600'}`} />
          ))}
        </div>
        <div className="flex justify-end gap-1.5 mt-1.5 h-2 w-full pr-0.5 sm:pr-1">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className={`w-2 h-2 rounded-full transition-colors duration-300 ${i < tries ? 'bg-sky-400' : 'bg-slate-700'}`}></div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Scoreboard;