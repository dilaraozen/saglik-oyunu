import React, { useState, useEffect } from 'react';
import './Round2.css';

function Round2({ onComplete }) {
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [errors, setErrors] = useState([]);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    // 5 rastgele soru oluştur
    const { getRandomTerms, healthTerms, generateMultipleChoiceOptions } = require('../data/healthData');
    const selectedTerms = getRandomTerms(5);
    
    // Her soru için şıkları ayrı ayrı oluştur (her soru için farklı yanlış şıklar)
    const generatedQuestions = selectedTerms.map(term => ({
      question: term.definition,
      correctAnswer: term.term,
      term: term,
      // Şıkları her seferinde yeniden karıştırmak için fonksiyon referansını saklıyoruz
      getOptions: () => generateMultipleChoiceOptions(term, healthTerms)
    }));
    
    // İlk render'da şıkları oluştur
    const questionsWithOptions = generatedQuestions.map(q => ({
      ...q,
      options: q.getOptions()
    }));
    
    setQuestions(questionsWithOptions);
  }, []);

  const handleAnswerClick = (answer) => {
    if (isAnswered) return;
    
    setSelectedAnswer(answer);
    setIsAnswered(true);
    
    const currentQuestion = questions[currentQuestionIndex];
    
    if (answer === currentQuestion.correctAnswer) {
      setScore(prev => prev + 5);
    } else {
      setErrors(prev => [...prev, {
        question: currentQuestion.question,
        userAnswer: answer,
        correctAnswer: currentQuestion.correctAnswer
      }]);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setIsComplete(true);
    }
  };

  const handleComplete = () => {
    onComplete({ score, errors });
  };

  if (questions.length === 0) {
    return (
      <div className="round2-container">
        <div className="loading">Sorular hazırlanıyor...</div>
      </div>
    );
  }

  if (isComplete) {
    return (
      <div className="round2-container">
        <div className="round-card">
          <h2>2. Tur Tamamlandı!</h2>
          <div className="score-display">
            <h3>Toplam Puan: {score}</h3>
            <p>Doğru Cevap: {5 - errors.length}/5</p>
          </div>
          <button className="next-button" onClick={handleComplete}>
            3. Tura Geç
          </button>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="round2-container">
      <div className="round-header">
        <h2>2. TUR - Çoktan Seçmeli Sorular</h2>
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
          <p>{currentQuestion.question}</p>
        </div>

        <div className="options-container">
          {currentQuestion.options.map((option, index) => {
            let buttonClass = 'option-button';
            
            if (isAnswered) {
              if (option === currentQuestion.correctAnswer) {
                buttonClass += ' correct';
              } else if (option === selectedAnswer) {
                buttonClass += ' wrong';
              }
            } else if (option === selectedAnswer) {
              buttonClass += ' selected';
            }
            
            return (
              <button
                key={index}
                className={buttonClass}
                onClick={() => handleAnswerClick(option)}
                disabled={isAnswered}
              >
                <span className="option-letter">{String.fromCharCode(65 + index)}</span>
                <span className="option-text">{option}</span>
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div className="answer-feedback">
            {selectedAnswer === currentQuestion.correctAnswer ? (
              <div className="feedback correct-feedback">
                <span className="feedback-icon">✓</span>
                <span>Tebrikler! Doğru cevap (+5 puan)</span>
              </div>
            ) : (
              <div className="feedback wrong-feedback">
                <span className="feedback-icon">✗</span>
                <span>Yanlış cevap. Doğru cevap: {currentQuestion.correctAnswer}</span>
              </div>
            )}
            
            <button className="continue-button" onClick={handleNextQuestion}>
              {currentQuestionIndex < questions.length - 1 ? 'Sonraki Soru' : 'Turu Bitir'}
            </button>
          </div>
        )}
      </div>

      <div className="instructions">
        <p>Açıklamaya uygun terimi seçin!</p>
        <p>Her doğru cevap <strong>+5 puan</strong></p>
      </div>
    </div>
  );
}

export default Round2;
