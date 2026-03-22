export function FlowerField() {
  return (
    <>
      {/* El piso de césped (curva suave y romántica) */}
      <div className="fixed bottom-0 left-0 w-full h-[25vh] md:h-[30vh] z-0 overflow-hidden pointer-events-none">
        {/* Curva elíptica para dar efecto de colina de césped */}
        <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[180vw] md:w-[120vw] h-[1000px] bg-gradient-to-t from-emerald-300/60 via-green-200/50 to-green-100/40 rounded-[100%] blur-[1px]" />
        
        {/* Capa de brillo superior para el césped */}
        <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[180vw] md:w-[120vw] h-[10px] bg-yellow-100/30 rounded-[100%] blur-[2px]" />
      </div>
    </>
  );
}
