import { useEffect, useState } from 'react';

export function DaysCounter() {
  const [days, setDays] = useState(0);

  useEffect(() => {
    // Hardcoded start date: February 7, 2026
    const startDate = new Date(2026, 1, 7); // Month is 0-indexed in JS
    const today = new Date();
    
    const diffTime = today.getTime() - startDate.getTime();
    // Use Math.max to prevent negative days if looking before the date
    const diffDays = Math.max(0, Math.floor(diffTime / (1000 * 60 * 60 * 24))); 
    
    setDays(diffDays);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center text-center z-20 px-4 mt-[2vh]">
      <h1 className="text-[clamp(1.5rem,5vw,4rem)] font-serif text-pink-700/80 font-medium mb-[0.5vh] sm:mb-[1vh] drop-shadow-sm text-glow tracking-wide">
        Juntos desde hace
      </h1>
      <div className="text-[clamp(4rem,15vw,9rem)] font-bold font-serif text-rose-500 drop-shadow-xl flex items-baseline gap-[1vw] animate-[pulse_4s_ease-in-out_infinite] leading-none">
        {days} 
        <span className="text-[clamp(2.5rem,8vw,5rem)] text-rose-400 font-light tracking-widest ml-2">
          días
        </span>
      </div>
    </div>
  );
}
