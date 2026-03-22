import { useEffect, useState } from 'react';
import LottieReact from 'lottie-react';
const Lottie = (LottieReact as any).default || LottieReact;

export function BearFish() {
  const [animationData, setAnimationData] = useState<any>(null);
  const [flowerData, setFlowerData] = useState<any>(null);

  useEffect(() => {
    fetch('/animations/oso-pez.json')
      .then((res) => res.json())
      .then(setAnimationData)
      .catch((err) => console.error('Failed to load bear fish', err));
      
    fetch('/animations/flor-amarilla.json')
      .then((res) => res.json())
      .then(setFlowerData)
      .catch((err) => console.error('Failed to load flower', err));
  }, []);

  if (!animationData) {
    return (
      <div 
        className="relative z-30 flex justify-center items-center mx-auto"
        style={{ width: 'clamp(55vw, 70vw, 35rem)', height: 'clamp(30vh, 45vh, 28rem)' }}
      >
        <div className="animate-pulse w-full h-full bg-pink-200/40 rounded-full blur-2xl" />
      </div>
    );
  }

  return (
    <div 
      className="relative z-30 flex justify-center items-center mx-auto hover:scale-[1.02] transition-transform duration-500"
      style={{
        // Tamaño principal basado en el oso
        width: 'clamp(55vw, 65vw, 35rem)', 
        height: 'clamp(30vh, 45vh, 28rem)', 
        flex: '0 1 auto'
      }}
    >
        {/* Soft magical glow behind */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] bg-yellow-100/60 blur-[60px] rounded-full pointer-events-none z-0" />
        
        {/* FLOR IZQUIERDA (Exactamente la misma altura del contenedor) */}
        {flowerData && (
          <div className="absolute bottom-0 -left-[32vw] sm:-left-[20vw] md:-left-[8vw] lg:-left-[1.5rem] h-full aspect-square transform -rotate-6 z-10 drop-shadow-md pointer-events-none">
            <Lottie 
              animationData={flowerData} 
              loop={true} 
              autoplay={true}
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
            />
          </div>
        )}

        {/* OSO CENTRAL */}
        <div className="relative w-full h-full z-20 drop-shadow-2xl">
          <Lottie 
            animationData={animationData} 
            loop={true} 
            autoplay={true}
            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
          />
        </div>

        {/* FLOR DERECHA (Invertida, exactamente misma altura) */}
        {flowerData && (
          <div className="absolute bottom-0 -right-[32vw] sm:-right-[20vw] md:-right-[8vw] lg:-right-[1.5rem] h-full aspect-square transform rotate-6 scale-x-[-1] z-10 drop-shadow-md pointer-events-none">
            <Lottie 
              animationData={flowerData} 
              loop={true} 
              autoplay={true}
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
            />
          </div>
        )}
    </div>
  );
}
