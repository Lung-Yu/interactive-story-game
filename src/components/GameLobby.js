import React from 'react';
import styled from 'styled-components';

const LobbyContainer = styled.div`
  text-align: center;
  padding: 20px;
`;

const LobbyTitle = styled.h2`
  font-size: 2rem;
  margin-bottom: 40px;
  color: #667eea;
  text-shadow: 1px 1px 2px rgba(0,0,0,0.1);
`;

const GamesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
  max-width: 900px;
  margin: 0 auto;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`;

const GameCard = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 20px;
  padding: 30px;
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(0,0,0,0.2);
  }

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(255,255,255,0.1);
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  &:hover::before {
    opacity: 1;
  }

  &.quiz {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  }

  &.wishes {
    background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  }

  &.cupid {
    background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
    color: #333;
  }
`;

const GameIcon = styled.div`
  font-size: 3rem;
  margin-bottom: 20px;
`;

const GameTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 15px;
  position: relative;
  z-index: 1;
`;

const GameDescription = styled.p`
  font-size: 1rem;
  line-height: 1.6;
  opacity: 0.9;
  margin-bottom: 20px;
  position: relative;
  z-index: 1;
`;

const GameFeatures = styled.ul`
  list-style: none;
  text-align: left;
  margin-bottom: 20px;
  position: relative;
  z-index: 1;

  li {
    padding: 5px 0;
    opacity: 0.8;

    &::before {
      content: '✨';
      margin-right: 8px;
    }
  }
`;

const PlayButton = styled.button`
  background: rgba(255,255,255,0.2);
  border: 2px solid rgba(255,255,255,0.3);
  color: inherit;
  padding: 12px 25px;
  border-radius: 25px;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  z-index: 1;

  &:hover {
    background: rgba(255,255,255,0.3);
    border-color: rgba(255,255,255,0.5);
    transform: scale(1.05);
  }

  .cupid & {
    background: rgba(0,0,0,0.1);
    border-color: rgba(0,0,0,0.2);

    &:hover {
      background: rgba(0,0,0,0.2);
      border-color: rgba(0,0,0,0.3);
    }
  }
`;

const GameLobby = ({ onGameSelect }) => {
  const games = [
    {
      id: 'quiz',
      icon: '🎯',
      title: '猜猜新人小秘密',
      description: '測試你對新人的了解程度！回答關於新人的趣味問題，看看你是不是他們的超級好友。',
      features: ['10道精心設計的問題', '即時答題反饋', '個性化結果評價']
    },
    {
      id: 'wishes',
      icon: '🌟',
      title: '祝福星空許願牆',
      description: '在浪漫的星空中為新人送上祝福。點擊星空創建專屬祝福星星，讓愛意在夜空中閃耀。',
      features: ['互動式星空動畫', '個人祝福留言', '即時祝福展示']
    },
    {
      id: 'cupid',
      icon: '🏹',
      title: '愛神邱比特射箭',
      description: '化身愛神邱比特，用愛之箭射中飛舞的愛心！精準射擊獲得浪漫祝福詞，挑戰最高分數。',
      features: ['物理射箭遊戲', '浪漫祝福收集', '計時挑戰模式']
    }
  ];

  return (
    <LobbyContainer>
      <LobbyTitle>🎮 選擇您喜歡的遊戲</LobbyTitle>
      
      <GamesGrid>
        {games.map(game => (
          <GameCard 
            key={game.id} 
            className={game.id}
            onClick={() => onGameSelect(game.id)}
          >
            <GameIcon>{game.icon}</GameIcon>
            <GameTitle>{game.title}</GameTitle>
            <GameDescription>{game.description}</GameDescription>
            <GameFeatures>
              {game.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </GameFeatures>
            <PlayButton>開始遊戲</PlayButton>
          </GameCard>
        ))}
      </GamesGrid>
    </LobbyContainer>
  );
};

export default GameLobby;
