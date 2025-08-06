import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';

const GameHeader = styled.div`
  text-align: center;
  margin-bottom: 30px;

  h2 {
    font-size: 2rem;
    margin-bottom: 15px;
    color: #667eea;
  }

  p {
    color: #666;
    font-size: 1.1rem;
  }
`;

const WishesContainer = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 30px;
  min-height: 500px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const StarrySky = styled.div`
  position: relative;
  background: linear-gradient(to bottom, #1a1a2e, #16213e, #0f3460);
  border-radius: 15px;
  overflow: hidden;
  cursor: crosshair;
`;

const StarsCanvas = styled.canvas`
  width: 100%;
  height: 100%;
`;

const WishesList = styled.div`
  background: rgba(255,255,255,0.9);
  border-radius: 15px;
  padding: 20px;
  max-height: 500px;
  overflow-y: auto;

  h3 {
    margin-bottom: 20px;
    color: #667eea;
    text-align: center;
  }
`;

const WishItem = styled.div`
  background: #f8f9ff;
  border-radius: 10px;
  padding: 15px;
  margin-bottom: 15px;
  border-left: 4px solid #667eea;

  .wish-author {
    font-weight: 600;
    color: #667eea;
    margin-bottom: 5px;
  }

  .wish-message {
    line-height: 1.5;
    color: #555;
  }

  .wish-time {
    font-size: 0.8rem;
    color: #999;
    margin-top: 5px;
  }
`;

const Modal = styled.div`
  display: ${props => props.$show ? 'block' : 'none'};
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.5);
  z-index: 1000;
`;

const ModalContent = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: white;
  border-radius: 15px;
  padding: 30px;
  max-width: 400px;
  width: 90%;

  h3 {
    text-align: center;
    margin-bottom: 20px;
    color: #667eea;
  }
`;

const Input = styled.input`
  width: 100%;
  padding: 12px;
  border: 2px solid #ddd;
  border-radius: 8px;
  margin-bottom: 15px;
  font-size: 1rem;

  &:focus {
    outline: none;
    border-color: #667eea;
  }
`;

const Textarea = styled.textarea`
  width: 100%;
  padding: 12px;
  border: 2px solid #ddd;
  border-radius: 8px;
  margin-bottom: 15px;
  font-size: 1rem;
  resize: vertical;
  min-height: 100px;

  &:focus {
    outline: none;
    border-color: #667eea;
  }
`;

const ModalButtons = styled.div`
  display: flex;
  gap: 15px;
`;

const SubmitButton = styled.button`
  flex: 1;
  padding: 12px 20px;
  border: none;
  border-radius: 8px;
  background: #667eea;
  color: white;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.3s ease;

  &:hover {
    background: #545fcf;
  }
`;

const CancelButton = styled.button`
  flex: 1;
  padding: 12px 20px;
  border: 2px solid #ddd;
  border-radius: 8px;
  background: white;
  color: #666;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    border-color: #999;
    color: #333;
  }
`;

const EmptyMessage = styled.p`
  text-align: center;
  color: #999;
  font-style: italic;
`;

const WishesGame = ({ onBackToLobby }) => {
  const canvasRef = useRef(null);
  const [wishes, setWishes] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [wishName, setWishName] = useState('');
  const [wishMessage, setWishMessage] = useState('');
  const [stars, setStars] = useState([]);
  const starsRef = useRef([]);
  const animationRef = useRef();

  // 保持 starsRef 與 stars 同步
  useEffect(() => {
    starsRef.current = stars;
  }, [stars]);

  useEffect(() => {
    // 從 localStorage 載入祝福
    const savedWishes = JSON.parse(localStorage.getItem('wedding-wishes') || '[]');
    setWishes(savedWishes);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const resizeCanvas = () => {
      const container = canvas.parentElement;
      canvas.width = container.clientWidth;
      canvas.height = container.clientHeight;
      generateStars();
    };

    const generateStars = () => {
      const numStars = 100;
      const newStars = [];
      
      for (let i = 0; i < numStars; i++) {
        newStars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 2 + 1,
          twinkle: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.02 + 0.01,
          isWishStar: false
        });
      }
      setStars(newStars);
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // 繪製背景漸層
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, '#1a1a2e');
      gradient.addColorStop(0.5, '#16213e');
      gradient.addColorStop(1, '#0f3460');
      
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // 繪製星星
      starsRef.current.forEach(star => {
        star.twinkle += star.speed;
        const alpha = (Math.sin(star.twinkle) + 1) / 2;
        
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        
        if (star.isWishStar) {
          ctx.fillStyle = `rgba(255, 215, 0, ${alpha * 0.9})`;
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.8})`;
        }
        
        ctx.fill();
        
        // 為祝福星星添加光暈效果
        if (star.isWishStar) {
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.size * 2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 215, 0, ${alpha * 0.3})`;
          ctx.fill();
        }
      });
      
      animationRef.current = requestAnimationFrame(animate);
    };

    resizeCanvas();
    animate();

    window.addEventListener('resize', resizeCanvas);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []); // 移除 stars 依賴以避免無限循環

  const handleCanvasClick = (e) => {
    const rect = e.target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // 計算相對於 canvas 實際尺寸的座標
    const canvas = canvasRef.current;
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    
    const actualX = x * scaleX;
    const actualY = y * scaleY;
    
    createWishStar(actualX, actualY);
    setShowModal(true);
  };

  const createWishStar = (x, y) => {
    const newStar = {
      x: x,
      y: y,
      size: 4,
      twinkle: 0,
      speed: 0.05,
      isWishStar: true
    };
    
    setStars(prevStars => [...prevStars, newStar]);
  };

  const handleSubmitWish = () => {
    if (!wishName.trim() || !wishMessage.trim()) {
      alert('請填寫姓名和祝福語！');
      return;
    }

    const newWish = {
      id: Date.now(),
      name: wishName.trim(),
      message: wishMessage.trim(),
      timestamp: new Date().toLocaleString('zh-TW')
    };

    const updatedWishes = [newWish, ...wishes];
    setWishes(updatedWishes);
    localStorage.setItem('wedding-wishes', JSON.stringify(updatedWishes));
    
    setWishName('');
    setWishMessage('');
    setShowModal(false);
    
    alert('✨ 祝福已送達！感謝您的祝福！');
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setWishName('');
    setWishMessage('');
  };

  return (
    <div>
      <GameHeader>
        <h2>🌟 祝福星空許願牆</h2>
        <p>點擊星空，為新人送上祝福</p>
      </GameHeader>
      
      <WishesContainer>
        <StarrySky>
          <StarsCanvas 
            ref={canvasRef}
            onClick={handleCanvasClick}
          />
        </StarrySky>
        
        <WishesList>
          <h3>💝 所有祝福</h3>
          {wishes.length === 0 ? (
            <EmptyMessage>還沒有祝福，快來送上第一個祝福吧！</EmptyMessage>
          ) : (
            wishes.map(wish => (
              <WishItem key={wish.id}>
                <div className="wish-author">✨ {wish.name}</div>
                <div className="wish-message">{wish.message}</div>
                <div className="wish-time">{wish.timestamp}</div>
              </WishItem>
            ))
          )}
        </WishesList>
      </WishesContainer>
      
      <Modal $show={showModal} onClick={(e) => e.target === e.currentTarget && handleCloseModal()}>
        <ModalContent>
          <h3>✨ 寫下您的祝福</h3>
          <Input
            type="text"
            placeholder="您的姓名"
            value={wishName}
            onChange={(e) => setWishName(e.target.value)}
          />
          <Textarea
            placeholder="祝福語..."
            value={wishMessage}
            onChange={(e) => setWishMessage(e.target.value)}
          />
          <ModalButtons>
            <SubmitButton onClick={handleSubmitWish}>送出祝福</SubmitButton>
            <CancelButton onClick={handleCloseModal}>取消</CancelButton>
          </ModalButtons>
        </ModalContent>
      </Modal>
    </div>
  );
};

export default WishesGame;
