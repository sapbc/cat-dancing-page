import './AnimationControls.css';

function AnimationControls({ isPlaying, onToggle }) {
  return (
    <div className="controls">
      <button
        className="control-button"
        onClick={onToggle}
        aria-label={isPlaying ? '애니메이션 정지' : '애니메이션 시작'}
        aria-pressed={isPlaying}
      >
        {isPlaying ? '⏸ 정지' : '▶ 시작'}
      </button>
      <p className="status">
        {isPlaying ? '고양이가 춤추고 있어요!' : '고양이가 쉬고 있어요'}
      </p>
    </div>
  );
}

export default AnimationControls;
