import { useEffect, useRef } from "react";
import { createScene } from "./scene/createScene";

function App(){
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container){
      return;
    }
    
    return createScene(container);
  }, []);

  return <div ref={containerRef} style={{width: '100%', height: '100%'}} />
}

export default App;