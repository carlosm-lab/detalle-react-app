import { FlowerField } from './components/FlowerField';
import { DaysCounter } from './components/DaysCounter';
import { BearFish } from './components/BearFish';
import { AudioPlayer } from './components/AudioPlayer';
import './App.css';

function App() {
  const sparkles = Array.from({ length: 40 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}vw`,
    top: `${Math.random() * 100}vh`,
    animationDelay: `${Math.random() * 5}s`,
    animationDuration: `${3 + Math.random() * 4}s`
  }));

  return (
    <div className="h-[100vh] max-h-[100vh] w-full relative bg-romantic overflow-hidden flex flex-col justify-center items-center">
      {sparkles.map(s => (
        <div 
          key={s.id} 
          className="sparkle"
          style={{ 
            left: s.left, 
            top: s.top, 
            animationDelay: s.animationDelay,
            animationDuration: s.animationDuration 
          }} 
        />
      ))}
      
      <FlowerField />

      <main className="relative z-10 flex flex-col items-center justify-center h-full w-full gap-[4vh] md:gap-[6vh]">
        <DaysCounter />
        <BearFish />
      </main>

      <AudioPlayer />
    </div>
  );
}

export default App;
