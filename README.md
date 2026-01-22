## Interactive Exhibit: Active Surfaces
A single-page React application demonstrating seamless state synchronization between a Three.js scene and a React HUD. Built with Vite, React-Three-Fiber, Zustand, and Tailwind CSS.

## Performance Approach
To ensure a smooth 60fps experience and prevent the common pitfall of "React-over-rendering" in 3D environments, I implemented the following strategies:

1. ## Atomic State Subscriptions (Zustand)
Instead of subscribing the entire 3D scene to the global state, I used Zustand selectors.

How it works: Each mesh component only listens to its specific ID: useStore(state => state.activeId === id).

The Benefit: When the "Interaction Log" or "Total Count" updates in the HUD, the 3D meshes do not re-render. React only updates the specific text nodes in the HTML overlay.

2. ##  Frame-Loop Animations (Ref-based)
Instead of using React state to handle the 1.5x scaling animation, I utilized the Three.js render loop via useFrame.

How it works: I used a useRef to target the mesh directly and applied a Linear Interpolation (lerp) to the scale property every frame.

The Benefit: This bypasses the React "reconciliation" process for animations, ensuring the 3D scaling feels fluid and organic rather than jerky.

3. ## Raycasting Optimization
Event Propagation: I used e.stopPropagation() on all 3D pointer events. This prevents the Raycaster from calculating multiple intersections if objects overlap, saving CPU cycles.

Event Bubbling: By handling interactions at the mesh level rather than the scene level, we avoid unnecessary global raycast checks.

4. ## DOM Layering
The HUD is kept entirely outside the <Canvas /> component.

The Benefit: This ensures that CSS animations or HUD text updates do not trigger a redraw of the WebGL context, separating the high-frequency 3D world from the lower-frequency UI world.

## Tech Stack
Vite + React: Build tool and UI framework.

Three.js / React-Three-Fiber: 3D engine and React integration.

Zustand: Lightweight, high-performance state management.

Tailwind CSS: Utility-first styling for the "Active Surfaces" HUD.

## How to Run
Clone the repository.

Run npm install.

Run npm run dev.