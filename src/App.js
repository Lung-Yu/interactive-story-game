import React, { useState } from 'react';
import styled from 'styled-components';
import QuizGame from './components/QuizGame';
import WishesGame from './components/WishesGame';

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
`;

const Header = styled.header`
  text-align: center;
  margin-bottom: 30px;
  color: white;

  h1 {
    font-size: 2.5rem;
    margin-bottom: 10px;
    text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
  }

  p {
    font-size: 1.2rem;
    opacity: 0.9;
  }
`;

const GameMenu = styled.nav`
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-bottom: 30px;
  flex-wrap: wrap;
`;

const GameButton = styled.button`
  padding: 15px 25px;
  border: none;
  border-radius: 25px;
  background: rgba(255,255,255,0.2);
  color: white;
  font-size: 1.1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
  border: 2px solid transparent;

  &:hover {
    background: rgba(255,255,255,0.3);
    transform: translateY(-2px);
  }

  &.active {
    background: rgba(255,255,255,0.9);
    color: #667eea;
    border-color: #667eea;
  }

  @media (max-width: 768px) {
    width: 200px;
  }
`;

const GameContainer = styled.div`
  background: rgba(255,255,255,0.95);
  border-radius: 20px;
  padding: 30px;
  backdrop-filter: blur(10px);
  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
`;

function App() {
  const [currentGame, setCurrentGame] = useState('quiz');

  const games = [
    { id: 'quiz', name: '🎯 新人秘密', component: QuizGame },
    { id: 'wishes', name: '🌟 祝福星空', component: WishesGame }
  ];

  const CurrentGameComponent = games.find(game => game.id === currentGame)?.component;

  return (
    <Container>
      <Header>
        <h1>💕 愛的遊戲時光 💕</h1>
        <p>為新人送上最溫馨的祝福</p>
      </Header>
      
      <GameMenu>
        {games.map(game => (
          <GameButton
            key={game.id}
            className={currentGame === game.id ? 'active' : ''}
            onClick={() => setCurrentGame(game.id)}
          >
            {game.name}
          </GameButton>
        ))}
      </GameMenu>
      
      <GameContainer>
        {CurrentGameComponent && <CurrentGameComponent />}
      </GameContainer>
    </Container>
  );
}

export default App;
