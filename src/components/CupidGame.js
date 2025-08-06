import React, { useState, useEffect, useRef, useCallback } from 'react';
import styled from 'styled-components';

const GameContainer = styled.div`
  text-align: center;
  padding: 20px;
  position: relative;
  height: 100vh;
  overflow: hidden;
`;

const Header = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: rgba(255,255,255,0.95);
  backdrop-filter: blur(10px);
  z-index: 100;
  padding: 15px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 20px rgba(0,0,0,0.1);
`;

const BackButton = styled.button`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 25px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(0,0,0,0.2);
  }
`;

const ScoreBoard = styled.div`
  display: flex;
  gap: 20px;
  align-items: center;
  
  .score-item {
    background: rgba(255,255,255,0.8);
    padding: 8px 15px;
    border-radius: 15px;
    font-weight: bold;
    font-size: 0.9rem;
    color: #333;
  }
`;

const GameTitle = styled.h2`
  color: #e74c3c;
  font-size: 1.5rem;
  margin: 0;
`;

const GameCanvas = styled.canvas`
  display: block;
  margin: 0 auto;
  border: 2px solid #e74c3c;
  border-radius: 20px;
  background: linear-gradient(180deg, #87ceeb 0%, #ffecd2 100%);
  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
  cursor: crosshair;
  margin-top: 80px;
  max-width: 900px;
  width: 90%;
  aspect-ratio: 4/3;
  min-height: 400px;
`;

const Instructions = styled.div`
  position: fixed;
  bottom: 20px;
  left: 20px;
  right: 20px;
  background: rgba(0,0,0,0.85);
  color: white;
  padding: 20px;
  border-radius: 15px;
  font-size: 1rem;
  z-index: 50;
  line-height: 1.6;

  .instruction-title {
    font-size: 1.2rem;
    font-weight: bold;
    color: #ff6b6b;
    margin-bottom: 10px;
    text-align: center;
  }

  .instruction-list {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 10px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .instruction-item {
    display: flex;
    align-items: center;
    padding: 5px 0;
  }

  .instruction-icon {
    margin-right: 8px;
    font-size: 1.2rem;
  }

  @media (max-width: 768px) {
    font-size: 0.9rem;
    padding: 15px;
    
    .instruction-list {
      grid-template-columns: 1fr;
    }
  }
`;

const BlessingModal = styled.div`
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
  padding: 30px;
  border-radius: 20px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.3);
  z-index: 200;
  text-align: center;
  max-width: 450px;
  width: 90%;
  border: 3px solid #ff6b6b;
  animation: bounceIn 0.6s ease-out;

  @keyframes bounceIn {
    0% {
      transform: translate(-50%, -50%) scale(0.3);
      opacity: 0;
    }
    50% {
      transform: translate(-50%, -50%) scale(1.05);
    }
    70% {
      transform: translate(-50%, -50%) scale(0.9);
    }
    100% {
      transform: translate(-50%, -50%) scale(1);
      opacity: 1;
    }
  }

  h3 {
    color: #e74c3c;
    margin-bottom: 15px;
    font-size: 1.4rem;
    text-shadow: 1px 1px 2px rgba(0,0,0,0.1);
  }

  p {
    color: #333;
    font-size: 1.2rem;
    line-height: 1.6;
    margin-bottom: 20px;
    font-weight: 500;
  }

  button {
    background: #e74c3c;
    color: white;
    border: none;
    padding: 12px 25px;
    border-radius: 25px;
    cursor: pointer;
    font-size: 1rem;
    transition: all 0.3s ease;

    &:hover {
      background: #c0392b;
      transform: scale(1.05);
    }
  }
`;

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.5);
  z-index: 150;
`;

// 祝福詞庫
const blessings = [
  "願你們的愛情像美酒，越陳越香💕",
  "百年好合，永結同心🌹",
  "愿你們白頭偕老，幸福美滿✨",
  "執子之手，與子偕老💒",
  "願愛情之花永遠綻放🌸",
  "祝你們恩愛如初，情深似海🌊",
  "天作之合，佳偶天成💫",
  "願你們的愛情故事永遠美麗📖",
  "相濡以沫，白首不離💝",
  "願幸福與你們同在，直到永遠🎊"
];

const CupidGame = ({ onBack }) => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const gameStateRef = useRef({
    score: 0,
    hits: 0,
    timeLeft: 60,
    gameStarted: false,
    gameEnded: false,
    arrows: [],
    hearts: [],
    lastHeartSpawn: 0,
    cupid: { x: 0, y: 0, angle: 0 },
    mouse: { x: 0, y: 0 }
  });

  const [score, setScore] = useState(0);
  const [hits, setHits] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameEnded, setGameEnded] = useState(false);
  const [showBlessing, setShowBlessing] = useState(false);
  const [currentBlessing, setCurrentBlessing] = useState('');

  // 初始化遊戲
  const initGame = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // 設置更大的畫布尺寸
    const containerWidth = Math.min(900, window.innerWidth - 80);
    const containerHeight = Math.max(400, containerWidth * 0.75); // 4:3 比例
    
    canvas.width = containerWidth;
    canvas.height = containerHeight;

    gameStateRef.current = {
      score: 0,
      hits: 0,
      timeLeft: 60,
      gameStarted: true,
      gameEnded: false,
      arrows: [],
      hearts: [],
      lastHeartSpawn: 0,
      cupid: { 
        x: canvas.width / 2, 
        y: canvas.height - 80, 
        angle: 0 
      },
      mouse: { x: canvas.width / 2, y: canvas.height / 2 }
    };

    setScore(0);
    setHits(0);
    setTimeLeft(60);
    setGameStarted(true);
    setGameEnded(false);
    setShowBlessing(false);
  }, []);

  // 射箭
  const shootArrow = useCallback((mouseX, mouseY) => {
    const canvas = canvasRef.current;
    if (!canvas || !gameStateRef.current.gameStarted || gameStateRef.current.gameEnded) return;

    const rect = canvas.getBoundingClientRect();
    const targetX = mouseX - rect.left;
    const targetY = mouseY - rect.top;

    const cupid = gameStateRef.current.cupid;
    const dx = targetX - cupid.x;
    const dy = targetY - cupid.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance > 0) {
      const speed = 8;
      gameStateRef.current.arrows.push({
        x: cupid.x,
        y: cupid.y,
        vx: (dx / distance) * speed,
        vy: (dy / distance) * speed,
        id: Date.now() + Math.random()
      });
    }
  }, []);

  // 生成愛心
  const spawnHeart = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const now = Date.now();
    if (now - gameStateRef.current.lastHeartSpawn > 1500) {
      // 隨機選擇一個祝福詞
      const randomBlessing = blessings[Math.floor(Math.random() * blessings.length)];
      
      gameStateRef.current.hearts.push({
        x: Math.random() * (canvas.width - 80) + 40,
        y: -50,
        vx: (Math.random() - 0.5) * 1.5,
        vy: Math.random() * 1.5 + 1,
        size: Math.random() * 10 + 18,
        color: `hsl(${Math.random() * 60 + 320}, 70%, 65%)`,
        rotation: 0,
        rotationSpeed: (Math.random() - 0.5) * 0.15,
        blessing: randomBlessing, // 添加祝福詞
        id: Date.now() + Math.random()
      });
      gameStateRef.current.lastHeartSpawn = now;
    }
  }, []);

  // 碰撞檢測
  const checkCollisions = useCallback(() => {
    const state = gameStateRef.current;
    
    state.arrows.forEach((arrow, arrowIndex) => {
      state.hearts.forEach((heart, heartIndex) => {
        const dx = arrow.x - heart.x;
        const dy = arrow.y - heart.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < heart.size / 2) {
          // 命中愛心
          state.arrows.splice(arrowIndex, 1);
          const hitHeart = state.hearts.splice(heartIndex, 1)[0];
          state.score += 10;
          state.hits += 1;
          
          setScore(state.score);
          setHits(state.hits);
          
          // 顯示射中愛心的祝福詞
          setCurrentBlessing(hitHeart.blessing);
          setShowBlessing(true);
          setTimeout(() => setShowBlessing(false), 2500);
        }
      });
    });
  }, []);

  // 更新遊戲邏輯
  const updateGame = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !gameStateRef.current.gameStarted) return;

    const state = gameStateRef.current;

    // 更新箭頭位置
    state.arrows = state.arrows.filter(arrow => {
      arrow.x += arrow.vx;
      arrow.y += arrow.vy;
      
      // 移除超出畫布的箭頭
      return arrow.x >= 0 && arrow.x <= canvas.width && 
             arrow.y >= 0 && arrow.y <= canvas.height;
    });

    // 更新愛心位置
    state.hearts = state.hearts.filter(heart => {
      heart.x += heart.vx;
      heart.y += heart.vy;
      heart.rotation += heart.rotationSpeed;
      
      // 移除超出畫布的愛心
      return heart.y < canvas.height + 50;
    });

    // 生成新愛心
    spawnHeart();

    // 檢測碰撞
    checkCollisions();

    // 更新邱比特角度
    const dx = state.mouse.x - state.cupid.x;
    const dy = state.mouse.y - state.cupid.y;
    state.cupid.angle = Math.atan2(dy, dx);
  }, [spawnHeart, checkCollisions]);

  // 繪製遊戲
  const drawGame = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const state = gameStateRef.current;

    // 清空畫布
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 繪製雲朵背景
    ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
    for (let i = 0; i < 5; i++) {
      const x = (i * 150 + Date.now() * 0.02) % (canvas.width + 100);
      const y = 50 + Math.sin(Date.now() * 0.001 + i) * 20;
      ctx.beginPath();
      ctx.arc(x, y, 30, 0, Math.PI * 2);
      ctx.arc(x + 25, y, 35, 0, Math.PI * 2);
      ctx.arc(x + 50, y, 30, 0, Math.PI * 2);
      ctx.fill();
    }

    // 繪製邱比特
    const cupid = state.cupid;
    
    // 邱比特身體 (先畫身體)
    ctx.fillStyle = '#FFE4B5';
    ctx.beginPath();
    ctx.arc(cupid.x, cupid.y, 15, 0, Math.PI * 2);
    ctx.fill();

    // 翅膀
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.strokeStyle = 'rgba(200, 200, 200, 0.8)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(cupid.x - 18, cupid.y - 5, 10, 18, -0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(cupid.x + 18, cupid.y - 5, 10, 18, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 弓箭 (相對於邱比特位置)
    ctx.save();
    ctx.translate(cupid.x, cupid.y);
    ctx.rotate(cupid.angle);
    
    // 弓
    ctx.strokeStyle = '#8B4513';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, 30, 0.3, Math.PI - 0.3);
    ctx.stroke();
    
    // 箭
    ctx.strokeStyle = '#CD853F';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(20, 0);
    ctx.lineTo(40, 0);
    ctx.stroke();
    
    // 箭頭
    ctx.beginPath();
    ctx.moveTo(40, 0);
    ctx.lineTo(35, -3);
    ctx.moveTo(40, 0);
    ctx.lineTo(35, 3);
    ctx.stroke();
    
    // 箭羽
    ctx.strokeStyle = '#FF6B6B';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(20, 0);
    ctx.lineTo(15, -2);
    ctx.moveTo(20, 0);
    ctx.lineTo(15, 2);
    ctx.stroke();
    
    ctx.restore();

    // 繪製愛心
    state.hearts.forEach(heart => {
      ctx.save();
      ctx.translate(heart.x, heart.y);
      ctx.rotate(heart.rotation);
      
      // 愛心主體
      ctx.fillStyle = heart.color;
      const size = heart.size;
      ctx.beginPath();
      ctx.moveTo(0, size * 0.3);
      ctx.bezierCurveTo(-size * 0.5, -size * 0.2, -size * 0.5, size * 0.2, 0, size * 0.5);
      ctx.bezierCurveTo(size * 0.5, size * 0.2, size * 0.5, -size * 0.2, 0, size * 0.3);
      ctx.fill();
      
      // 愛心光暈
      ctx.globalAlpha = 0.3;
      ctx.fillStyle = 'white';
      ctx.beginPath();
      ctx.moveTo(0, size * 0.25);
      ctx.bezierCurveTo(-size * 0.6, -size * 0.25, -size * 0.6, size * 0.25, 0, size * 0.6);
      ctx.bezierCurveTo(size * 0.6, size * 0.25, size * 0.6, -size * 0.25, 0, size * 0.25);
      ctx.fill();
      ctx.globalAlpha = 1;
      
      ctx.restore();
      
      // 在愛心上方顯示祝福詞（簡化版）
      if (heart.y > 40) { // 只有當愛心不在頂部時才顯示文字
        ctx.save();
        ctx.font = 'bold 10px "Arial", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.lineWidth = 2;
        
        // 簡化的祝福關鍵字
        const keywords = heart.blessing.substring(0, 3) + '..';
        
        // 文字描邊
        ctx.strokeText(keywords, heart.x, heart.y - heart.size - 8);
        // 文字填充
        ctx.fillText(keywords, heart.x, heart.y - heart.size - 8);
        
        ctx.restore();
      }
    });

    // 繪製箭頭
    state.arrows.forEach(arrow => {
      ctx.save();
      ctx.translate(arrow.x, arrow.y);
      ctx.rotate(Math.atan2(arrow.vy, arrow.vx));
      
      // 箭桿
      ctx.strokeStyle = '#8B4513';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-20, 0);
      ctx.lineTo(8, 0);
      ctx.stroke();
      
      // 箭頭
      ctx.fillStyle = '#CD853F';
      ctx.beginPath();
      ctx.moveTo(8, 0);
      ctx.lineTo(0, -4);
      ctx.lineTo(0, 4);
      ctx.closePath();
      ctx.fill();
      
      // 箭羽
      ctx.strokeStyle = '#FF6B6B';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-20, 0);
      ctx.lineTo(-25, -3);
      ctx.moveTo(-20, 0);
      ctx.lineTo(-25, 3);
      ctx.stroke();
      
      ctx.restore();
    });
  }, []);

  // 遊戲循環
  const gameLoop = useCallback(() => {
    if (gameStateRef.current.gameStarted && !gameStateRef.current.gameEnded) {
      updateGame();
      drawGame();
      animationRef.current = requestAnimationFrame(gameLoop);
    }
  }, [updateGame, drawGame]);

  // 計時器
  useEffect(() => {
    if (!gameStarted || gameEnded) return;

    const timer = setInterval(() => {
      const newTime = gameStateRef.current.timeLeft - 1;
      gameStateRef.current.timeLeft = newTime;
      setTimeLeft(newTime);

      if (newTime <= 0) {
        gameStateRef.current.gameEnded = true;
        setGameEnded(true);
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
        }
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [gameStarted, gameEnded]);

  // 鼠標事件
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      gameStateRef.current.mouse.x = e.clientX - rect.left;
      gameStateRef.current.mouse.y = e.clientY - rect.top;
    };

    const handleClick = (e) => {
      shootArrow(e.clientX, e.clientY);
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('click', handleClick);

    return () => {
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('click', handleClick);
    };
  }, [shootArrow]);

  // 開始遊戲循環
  useEffect(() => {
    if (gameStarted && !gameEnded) {
      // 確保 canvas 有正確尺寸
      const canvas = canvasRef.current;
      if (canvas && (canvas.width === 0 || canvas.height === 0)) {
        const containerWidth = Math.min(900, window.innerWidth - 80);
        const containerHeight = Math.max(400, containerWidth * 0.75);
        canvas.width = containerWidth;
        canvas.height = containerHeight;
        
        // 更新邱比特位置
        gameStateRef.current.cupid.x = canvas.width / 2;
        gameStateRef.current.cupid.y = canvas.height - 80;
      }
      
      gameLoop();
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [gameStarted, gameEnded, gameLoop]);

  if (!gameStarted) {
    return (
      <GameContainer>
        <Header>
          <BackButton onClick={onBack}>← 返回遊戲大廳</BackButton>
          <GameTitle>🏹 愛神邱比特射箭</GameTitle>
          <div></div>
        </Header>
        
        <div style={{ paddingTop: '100px', textAlign: 'center' }}>
          <h3 style={{ fontSize: '2rem', color: '#e74c3c', marginBottom: '30px' }}>
            化身愛神邱比特 🏹
          </h3>
          <div style={{ 
            fontSize: '1.1rem', 
            marginBottom: '40px', 
            color: '#666',
            maxWidth: '600px',
            margin: '0 auto 40px',
            lineHeight: '1.8'
          }}>
            <p style={{ marginBottom: '20px' }}>
              🎯 <strong>遊戲目標：</strong>用愛之箭射中飛舞的愛心，為新人收集浪漫祝福詞！
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px', marginBottom: '20px' }}>
              <div>🖱️ 移動滑鼠瞄準</div>
              <div>🎯 點擊射箭</div>
              <div>💖 射中愛心得分</div>
              <div>⏰ 挑戰60秒</div>
            </div>
          </div>
          <button
            onClick={initGame}
            style={{
              background: 'linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)',
              color: 'white',
              border: 'none',
              padding: '18px 40px',
              borderRadius: '30px',
              fontSize: '1.3rem',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 8px 20px rgba(231, 76, 60, 0.3)'
            }}
            onMouseOver={(e) => {
              e.target.style.transform = 'translateY(-3px)';
              e.target.style.boxShadow = '0 12px 25px rgba(231, 76, 60, 0.4)';
            }}
            onMouseOut={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 8px 20px rgba(231, 76, 60, 0.3)';
            }}
          >
            🎯 開始射箭挑戰
          </button>
        </div>

        {/* 隱藏的 canvas 用於初始化 */}
        <GameCanvas ref={canvasRef} style={{ display: 'none' }} />
      </GameContainer>
    );
  }

  return (
    <GameContainer>
      <Header>
        <BackButton onClick={onBack}>← 返回遊戲大廳</BackButton>
        <GameTitle>🏹 愛神邱比特射箭</GameTitle>
        <ScoreBoard>
          <div className="score-item">分數: {score}</div>
          <div className="score-item">命中: {hits}</div>
          <div className="score-item">時間: {timeLeft}s</div>
        </ScoreBoard>
      </Header>

      <GameCanvas ref={canvasRef} />

      <Instructions>
        <div className="instruction-title">🎯 遊戲說明</div>
        <ul className="instruction-list">
          <li className="instruction-item">
            <span className="instruction-icon">�️</span>
            移動滑鼠瞄準目標
          </li>
          <li className="instruction-item">
            <span className="instruction-icon">🎯</span>
            點擊滑鼠左鍵射箭
          </li>
          <li className="instruction-item">
            <span className="instruction-icon">💖</span>
            射中愛心獲得10分
          </li>
          <li className="instruction-item">
            <span className="instruction-icon">✨</span>
            愛心上顯示祝福詞預覽
          </li>
          <li className="instruction-item">
            <span className="instruction-icon">🎊</span>
            射中後獲得完整祝福
          </li>
          <li className="instruction-item">
            <span className="instruction-icon">⏰</span>
            60秒內挑戰最高分
          </li>
        </ul>
      </Instructions>

      {showBlessing && (
        <>
          <Overlay />
          <BlessingModal>
            <h3>� 射中愛心！</h3>
            <p>�🎊 獲得祝福詞：</p>
            <p style={{ 
              fontSize: '1.3rem', 
              fontWeight: 'bold', 
              color: '#e74c3c',
              textShadow: '1px 1px 2px rgba(0,0,0,0.1)'
            }}>
              {currentBlessing}
            </p>
            <button onClick={() => setShowBlessing(false)}>
              繼續射箭 🏹
            </button>
          </BlessingModal>
        </>
      )}

      {gameEnded && (
        <>
          <Overlay />
          <BlessingModal>
            <h3>🎯 遊戲結束！</h3>
            <p>最終分數: {score} 分</p>
            <p>命中次數: {hits} 次</p>
            <p>感謝您為新人送上愛的祝福！💕</p>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
              <button onClick={initGame}>
                再玩一次
              </button>
              <button onClick={onBack} style={{ background: '#667eea' }}>
                返回大廳
              </button>
            </div>
          </BlessingModal>
        </>
      )}
    </GameContainer>
  );
};

export default CupidGame;
