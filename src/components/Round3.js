import React, { useState, useEffect } from 'react';
import './Round3.css';

function Round3({ onComplete }) {
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [errors, setErrors] = useState([]);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    // 5 rastgele soru oluştur
    const { getRandomTerms } = require('../data/healthData');
    const selectedTerms = getRandomTerms(5);
    setQuestions(selectedTerms);
  }, []);

  const normalizeString = (str) => {
    return str
      .toLowerCase()
      .trim()
      .replace(/\s+/g, ' ')
      .replace(/[()]/g, '');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!userAnswer.trim() || isAnswered) return;
    
    setIsAnswered(true);
    const currentQuestion = questions[currentQuestionIndex];
    
    const normalizedUserAnswer = normalizeString(userAnswer);
    const normalizedCorrectAnswer = normalizeString(currentQuestion.term);
    
    // Kısmi eşleşme kontrolü
    const isMatch = normalizedUserAnswer === normalizedCorrectAnswer || 
                    normalizedCorrectAnswer.includes(normalizedUserAnswer) ||
                    normalizedUserAnswer.includes(normalizedCorrectAnswer.split(' ')[0]);
    
    if (isMatch) {
      setIsCorrect(true);
      setScore(prev => prev + 15);
    } else {
      setIsCorrect(false);
      setErrors(prev => [...prev, {
        question: currentQuestion.definition,
        userAnswer: userAnswer,
        correctAnswer: currentQuestion.term
      }]);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setUserAnswer('');
      setIsAnswered(false);
      setIsCorrect(false);
    } else {
      setIsComplete(true);
    }
  };

  const handleComplete = () => {
    onComplete({ score, errors });
  };

  if (questions.length === 0) {
    return (
      <div className="round3-container">
        <div className="loading">Sorular hazırlanıyor...</div>
      </div>
    );
  }

  if (isComplete) {
    return (
      <div className="round3-container">
        <div className="round-card">
          <h2>3. Tur Tamamlandı!</h2>
          <div className="score-display">
            <h3>Toplam Puan: {score}</h3>
            <p>Doğru Cevap: {5 - errors.length}/5</p>
          </div>
          <button className="next-button" onClick={handleComplete}>
            Sonuçları Gör
          </button>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="round3-container">
      <div className="round-header">
        <h2>3. TUR - Boşluk Doldurma</h2>
        <div className="round-info">
          <span className="score">Puan: {score}</span>
          <span className="progress">Soru: {currentQuestionIndex + 1}/5</span>
        </div>
      </div>

      <div className="question-card">
        <div className="question-header">
          <span className="question-number">Soru {currentQuestionIndex + 1}</span>
        </div>
        
        <div className="question-text">
          <p className="definition-label">Açıklama:</p>
          <p className="definition">{currentQuestion.definition}</p>
        </div>

        <form onSubmit={handleSubmit} className="answer-form">
          <div className="input-group">
            <label htmlFor="answer-input">Bu açıklamaya karşılık gelen terimi yazın:</label>
            <input
              id="answer-input"
              type="text"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              placeholder="Cevabınızı buraya yazın..."
              disabled={isAnswered}
              className={isAnswered ? (isCorrect ? 'correct-input' : 'wrong-input') : ''}
              autoFocus
            />
          </div>

          {!isAnswered && (
            <button type="submit" className="submit-button" disabled={!userAnswer.trim()}>
              Cevabı Kontrol Et
            </button>
          )}
        </form>

        {isAnswered && (
          <div className="answer-feedback">
            {isCorrect ? (
              <div className="feedback correct-feedback">
                <span className="feedback-icon">✓</span>
                <div>
                  <strong>Tebrikler! Doğru cevap (+15 puan)</strong>
                  <p>Doğru cevap: <strong>{currentQuestion.term}</strong></p>
                </div>
              </div>
            ) : (
              <div className="feedback wrong-feedback">
                <span className="feedback-icon">✗</span>
                <div>
                  <strong>Yanlış cevap</strong>
                  <p>Sizin cevabınız: <em>{userAnswer}</em></p>
                  <p>Doğru cevap: <strong>{currentQuestion.term}</strong></p>
                </div>
              </div>
            )}
            
            <button className="continue-button" onClick={handleNextQuestion}>
              {currentQuestionIndex < questions.length - 1 ? 'Sonraki Soru →' : 'Turu Bitir'}
            </button>
          </div>
        )}
      </div>

      <div className="instructions">
        <p>Verilen açıklamaya uygun terimi yazın!</p>
        <p>Her doğru cevap <strong>+15 puan</strong></p>
        <p className="hint">İpucu: Kısaltmaları parantez olmadan yazabilirsiniz</p>
      </div>
    </div>
  );
}

export default Round3;
