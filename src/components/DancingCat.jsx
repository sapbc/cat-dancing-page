import catSvg from '../assets/images/cat.svg';
import '../styles/animations.css';

function DancingCat({ isPlaying }) {
  return (
    <div className={`dancing-cat ${!isPlaying ? 'paused' : ''}`}>
      <img
        src={catSvg}
        alt="춤추는 고양이"
        style={{
          width: '200px',
          height: '200px',
          filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.3))'
        }}
      />
    </div>
  );
}

export default DancingCat;
