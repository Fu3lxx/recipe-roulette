import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { RecipeProvider } from './contexts/RecipeContext';
import Home from './components/Home';
import Roulette from './components/Roulette';
import RecipeManager from './components/RecipeManager';
import './App.css';

function App() {
  return (
    <RecipeProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/roulette" element={<Roulette />} />
          <Route path="/recipes" element={<RecipeManager />} />
        </Routes>
      </Router>
    </RecipeProvider>
  );
}

export default App;
