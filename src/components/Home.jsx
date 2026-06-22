import { useNavigate } from 'react-router-dom';
import './Home.css';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      <div className="home-content">
        <div className="logo">
          <span className="logo-icon">🎰</span>
          <h1>Recipe Roulette</h1>
          <p className="tagline">What's for dinner? Let the wheel decide!</p>
        </div>

        <div className="home-actions">
          <button 
            className="btn btn-primary btn-large"
            onClick={() => navigate('/roulette')}
          >
            <span className="btn-icon">🎡</span>
            Go to Roulette
          </button>
          <button 
            className="btn btn-secondary btn-large"
            onClick={() => navigate('/recipes')}
          >
            <span className="btn-icon">📋</span>
            Manage Recipes
          </button>
        </div>

        <div className="home-info">
          <p>Spin the wheel to randomly select a recipe based on your meal type preference.</p>
        </div>
      </div>
    </div>
  );
}
