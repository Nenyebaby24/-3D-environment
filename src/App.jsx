import { Canvas } from '@react-three/fiber';
import Scene from './Scene';
import { useStore } from './store';

function HUD() {
  const { activeId, log, reset, totalInteractions = 0 } = useStore();

  return (
    /* I removed 'absolute' so this sits naturally below the Canvas */
    <div className="w-full max-w-4xl mx-auto p-8 flex flex-col items-center bg-white">
      
      {/* Title and Stats Section */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Active Surfaces</h1>
        <div className="space-y-2">
          <p className="text-lg text-slate-700">
            Selected: <span className="font-mono font-bold text-blue-600 uppercase">{activeId || 'None'}</span>
          </p>
          <p className="text-lg text-slate-700">
            Total Interactions: <span className="font-bold text-blue-600">{totalInteractions}</span>
          </p>
        </div>
        
         <button 
         onClick={reset}
         className="mt-6 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded shadow-md transition-colors cursor-pointer font-medium"
         >
         Reset Scene
         </button>
        </div>

      {/* Interaction History Section */}
      <div className="w-full max-w-md border-t pt-6">
        <h3 className="text-xl font-semibold mb-4 text-slate-800">Interaction History</h3>
        <ul className="list-disc list-inside space-y-2 text-slate-600">
          {log.map((item, i) => (
            <li key={i} className="font-mono">
              {item} <span className="text-slate-400 text-sm">[{log.length - i}]</span>
            </li>
          ))}
          {log.length === 0 && <li className="italic text-slate-400">Waiting for interaction...</li>}
        </ul>
      </div>

      {/* Project Details Section */}
      <div className="mt-12 pt-12 border-t w-full text-center">
        <h2 className="text-2xl font-bold text-slate-900 mb-4 uppercase">Project Details</h2>
        <p className="text-slate-600 leading-relaxed">
          This exhibit demonstrates the seamless integration of a high-performance 3D engine with a reactive user interface.
        </p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    /* flex-col stacks children (Canvas then HUD) vertically */
    <div className="min-h-screen w-full bg-white flex flex-col">
      
      {/* THE 3D CANVAS (Top Part) */}
      <div className="w-full h-[200px] bg-slate-900 shadow-inner">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
          <Scene />
        </Canvas>
      </div>

      {/* THE INTERFACE (Bottom Part) */}
      <HUD />
      
    </div>
  );
}