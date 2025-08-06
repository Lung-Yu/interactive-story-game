import React, { useState } from 'react';
import styled from 'styled-components';
import GameLobby from './components/GameLobby';
import QuizGame from './components/QuizGame';
import WishesGame from './components/WishesGame';
import CupidGame from './components/CupidGame';

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  min-height: 100vh;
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

const BackButton = styled.button`
  position: fixed;
  top: 20px;
  left: 20px;
  padding: 12px 20px;
  border: none;
  border-radius: 25px;
  background: rgba(255,255,255,0.2);
  color: white;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
  z-index: 1000;

  &:hover {
    background: rgba(255,255,255,0.3);
    transform: translateY(-2px);
  }

  @media (max-width: 768px) {
    position: static;
    margin-bottom: 20px;
    width: 100%;
  }
`;

const GameContainer = styled.div`
  background: rgba(255,255,255,0.95);
  border-radius: 20px;
  padding: 30px;
  backdrop-filter: blur(10px);
  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
  min-height: 500px;
`;

function App() {
  const [currentGame, setCurrentGame] = useState('lobby');

  const games = {
    lobby: GameLobby,
    quiz: QuizGame,
    wishes: WishesGame,
    cupid: CupidGame
  };

  const CurrentGameComponent = games[currentGame];
  const isInGame = currentGame !== 'lobby';

  return (
    <Container>
      {isInGame && (
        <BackButton onClick={() => setCurrentGame('lobby')}>
          ← 返回遊戲大廳
        </BackButton>
      )}
      
      <Header>
        <h1>💕 愛的遊戲時光 💕</h1>
        <p>為新人送上最溫馨的祝福</p>
      </Header>
      
      <GameContainer>
        {CurrentGameComponent && (
          <CurrentGameComponent 
            onGameSelect={setCurrentGame}
            onBackToLobby={() => setCurrentGame('lobby')}
            onBack={() => setCurrentGame('lobby')}
          />
        )}
      </GameContainer>
    </Container>
  );
}

export default App;
