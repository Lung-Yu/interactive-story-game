import React, { useState } from 'react';
import styled from 'styled-components';

const GameHeader = styled.div`
  text-align: center;
  margin-bottom: 30px;

  h2 {
    font-size: 2rem;
    margin-bottom: 15px;
    color: #667eea;
  }
`;

const GameInfo = styled.div`
  display: flex;
  justify-content: center;
  gap: 30px;
  font-weight: 600;
  margin-bottom: 20px;
`;

const QuizContainer = styled.div`
  max-width: 600px;
  margin: 0 auto;
`;

const QuestionContainer = styled.div`
  margin-bottom: 30px;
`;

const QuestionText = styled.h3`
  font-size: 1.3rem;
  margin-bottom: 25px;
  text-align: center;
  line-height: 1.6;
`;

const OptionsContainer = styled.div`
  display: grid;
  gap: 15px;
`;

const OptionButton = styled.button`
  padding: 15px 20px;
  border: 2px solid #ddd;
  border-radius: 10px;
  background: white;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 1rem;
  text-align: left;

  &:hover:not(:disabled) {
    border-color: #667eea;
    background: #f8f9ff;
  }

  &.correct {
    background: #d4edda;
    border-color: #28a745;
    color: #155724;
    animation: correctAnswer 0.5s ease;
  }

  &.incorrect {
    background: #f8d7da;
    border-color: #dc3545;
    color: #721c24;
  }

  &:disabled {
    cursor: not-allowed;
  }

  @keyframes correctAnswer {
    0% { transform: scale(1); }
    50% { transform: scale(1.05); }
    100% { transform: scale(1); }
  }
`;

const NextButton = styled.button`
  padding: 12px 20px;
  border: none;
  border-radius: 8px;
  background: #667eea;
  color: white;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.3s ease;
  margin: 20px auto;
  display: block;

  &:hover {
    background: #545fcf;
  }
`;

const QuizResult = styled.div`
  text-align: center;
  font-size: 1.2rem;
  font-weight: 600;
  margin-top: 20px;

  h3 {
    margin-bottom: 15px;
    font-size: 1.5rem;
  }

  p {
    margin-bottom: 20px;
  }
`;

const RestartButton = styled.button`
  padding: 12px 25px;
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

const QuizGame = ({ onBackToLobby }) => {
  const questions = [
    {
      question: "新郎最喜歡的顏色是什麼？",
      options: ["藍色", "紅色", "綠色", "黑色"],
      correct: 0
    },
    {
      question: "新娘最愛的食物是什麼？",
      options: ["義大利麵", "壽司", "火鍋", "甜點"],
      correct: 3
    },
    {
      question: "他們第一次約會去了哪裡？",
      options: ["電影院", "咖啡廳", "公園", "餐廳"],
      correct: 1
    },
    {
      question: "新郎的興趣是什麼？",
      options: ["攝影", "游泳", "閱讀", "旅行"],
      correct: 0
    },
    {
      question: "新娘最喜歡的季節？",
      options: ["春天", "夏天", "秋天", "冬天"],
      correct: 2
    },
    {
      question: "他們交往了多久？",
      options: ["1年", "2年", "3年", "4年"],
      correct: 2
    },
    {
      question: "新郎最怕什麼？",
      options: ["蟑螂", "高度", "黑暗", "鬼片"],
      correct: 1
    },
    {
      question: "新娘的職業是什麼？",
      options: ["老師", "護士", "設計師", "工程師"],
      correct: 2
    },
    {
      question: "他們最喜歡一起做什麼？",
      options: ["看電影", "運動", "做菜", "旅行"],
      correct: 3
    },
    {
      question: "婚禮的主題色是什麼？",
      options: ["粉色", "白色", "香檳色", "薄荷綠"],
      correct: 2
    }
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showNext, setShowNext] = useState(false);
  const [gameFinished, setGameFinished] = useState(false);

  const handleAnswerSelect = (selectedIndex) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(selectedIndex);
    
    if (selectedIndex === questions[currentQuestion].correct) {
      setScore(score + 10);
    }

    setTimeout(() => {
      setShowNext(true);
    }, 1000);
  };

  const handleNextQuestion = () => {
    if (currentQuestion + 1 >= questions.length) {
      setGameFinished(true);
    } else {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowNext(false);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowNext(false);
    setGameFinished(false);
  };

  const getResultMessage = () => {
    const percentage = (score / (questions.length * 10)) * 100;
    
    if (percentage >= 80) {
      return '🏆 太棒了！您是新人的超級好友！';
    } else if (percentage >= 60) {
      return '👏 不錯哦！您很了解新人！';
    } else if (percentage >= 40) {
      return '😊 還可以！多跟新人聊聊吧！';
    } else {
      return '😅 加油！還有很多機會了解新人！';
    }
  };

  if (gameFinished) {
    const percentage = (score / (questions.length * 10)) * 100;
    
    return (
      <div>
        <GameHeader>
          <h2>🎯 猜猜新人小秘密</h2>
        </GameHeader>
        <QuizResult>
          <h3>{getResultMessage()}</h3>
          <p>最終分數: {score}/{questions.length * 10} ({percentage.toFixed(0)}%)</p>
          <RestartButton onClick={handleRestart}>重新開始</RestartButton>
        </QuizResult>
      </div>
    );
  }

  const question = questions[currentQuestion];

  return (
    <div>
      <GameHeader>
        <h2>🎯 猜猜新人小秘密</h2>
        <GameInfo>
          <span>分數: {score}</span>
          <span>題目: {currentQuestion + 1}/{questions.length}</span>
        </GameInfo>
      </GameHeader>
      
      <QuizContainer>
        <QuestionContainer>
          <QuestionText>{question.question}</QuestionText>
          <OptionsContainer>
            {question.options.map((option, index) => (
              <OptionButton
                key={index}
                className={
                  selectedAnswer !== null
                    ? index === question.correct
                      ? 'correct'
                      : index === selectedAnswer && index !== question.correct
                      ? 'incorrect'
                      : ''
                    : ''
                }
                disabled={selectedAnswer !== null}
                onClick={() => handleAnswerSelect(index)}
              >
                {String.fromCharCode(65 + index)}. {option}
              </OptionButton>
            ))}
          </OptionsContainer>
        </QuestionContainer>
        
        {showNext && (
          <NextButton onClick={handleNextQuestion}>
            {currentQuestion + 1 >= questions.length ? '查看結果' : '下一題'}
          </NextButton>
        )}
      </QuizContainer>
    </div>
  );
};

export default QuizGame;
