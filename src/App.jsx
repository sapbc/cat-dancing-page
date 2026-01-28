import DancingCat from './components/DancingCat';
import AnimationControls from './components/AnimationControls';
import { useAnimation } from './hooks/useAnimation';
import './App.css';

function App() {
  const { isPlaying, toggle } = useAnimation(true);

  return (
    <div className="app">
      <header className="header">
        <h1>Dancing Cat</h1>
        <p className="subtitle">클릭해서 고양이를 춤추게 해보세요!</p>
      </header>

      <main className="main">
        <div className="stage">
          <DancingCat isPlaying={isPlaying} />
        </div>
        <AnimationControls isPlaying={isPlaying} onToggle={toggle} />
      </main>

      <footer className="footer">
        <p>Space 또는 Enter 키를 눌러 제어할 수 있어요</p>
      </footer>
    </div>
  );
}

export default App;
