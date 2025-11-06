import React from 'react';
import './Results.css';

function Results({ round1Results, round2Results, round3Results, onRestart }) {
  const totalScore = round1Results.score + round2Results.score + round3Results.score;
  const maxScore = 50 + 25 + 75; // 5*10 + 5*5 + 5*15
  const percentage = ((totalScore / maxScore) * 100).toFixed(1);
  
  // Rastgele öneriler al
  const { getRandomRecommendations } = require('../data/healthData');
  const recommendations = getRandomRecommendations();

  // Tüm hataları topla
  const allErrors = [
    ...round1Results.errors.map(e => ({ ...e, round: 1 })),
    ...round2Results.errors.map(e => ({ ...e, round: 2 })),
    ...round3Results.errors.map(e => ({ ...e, round: 3 }))
  ];

  const getPerformanceMessage = () => {
    if (percentage >= 90) return { text: "Mükemmel! 🌟", emoji: "🏆", color: "#FFD700" };
    if (percentage >= 75) return { text: "Harika! 🎉", emoji: "⭐", color: "#4CAF50" };
    if (percentage >= 60) return { text: "İyi! 👍", emoji: "😊", color: "#2196F3" };
    if (percentage >= 40) return { text: "Gelişmeye açık 📚", emoji: "💪", color: "#FF9800" };
    return { text: "Tekrar dene! 🎯", emoji: "📖", color: "#f44336" };
  };

  const performance = getPerformanceMessage();

  return (
    <div className="results-container">
      <div className="results-header">
        <h1>Oyun Sonuçları</h1>
        <div className="overall-score" style={{ borderColor: performance.color }}>
          <div className="score-details">
            <h2 style={{ color: performance.color }}>{performance.text}</h2>
            <div className="total-score">
              <span className="score-number">{totalScore}</span>
              <span className="score-max">/ {maxScore}</span>
            </div>
            <div className="percentage" style={{ color: performance.color }}>
              Başarı Oranı: {percentage}%
            </div>
          </div>
        </div>
      </div>

      <div className="rounds-summary">
        <h2>Tur Detayları</h2>
        
        <div className="round-summary-card">
          <div className="round-title">
            <h3>1. Tur - Terim Eşleştirme</h3>
          </div>
          <div className="round-stats">
            <div className="stat">
              <span className="stat-label">Puan:</span>
              <span className="stat-value score-positive">{round1Results.score} / 50</span>
            </div>
            <div className="stat">
              <span className="stat-label">Doğru:</span>
              <span className="stat-value">{(round1Results.score / 10)} / 5</span>
            </div>
            <div className="stat">
              <span className="stat-label">Yanlış:</span>
              <span className="stat-value score-negative">{round1Results.errors.length}</span>
            </div>
          </div>
        </div>

        <div className="round-summary-card">
          <div className="round-title">
            <h3>2. Tur - Çoktan Seçmeli</h3>
          </div>
          <div className="round-stats">
            <div className="stat">
              <span className="stat-label">Puan:</span>
              <span className="stat-value score-positive">{round2Results.score} / 25</span>
            </div>
            <div className="stat">
              <span className="stat-label">Doğru:</span>
              <span className="stat-value">{(round2Results.score / 5)} / 5</span>
            </div>
            <div className="stat">
              <span className="stat-label">Yanlış:</span>
              <span className="stat-value score-negative">{round2Results.errors.length}</span>
            </div>
          </div>
        </div>

        <div className="round-summary-card">
          <div className="round-title">
            <h3>3. Tur - Boşluk Doldurma</h3>
          </div>
          <div className="round-stats">
            <div className="stat">
              <span className="stat-label">Puan:</span>
              <span className="stat-value score-positive">{round3Results.score} / 75</span>
            </div>
            <div className="stat">
              <span className="stat-label">Doğru:</span>
              <span className="stat-value">{(round3Results.score / 15)} / 5</span>
            </div>
            <div className="stat">
              <span className="stat-label">Yanlış:</span>
              <span className="stat-value score-negative">{round3Results.errors.length}</span>
            </div>
          </div>
        </div>
      </div>

      {allErrors.length > 0 && (
        <div className="errors-section">
          <h2>Yanlış Cevaplarınız</h2>
          <div className="errors-list">
            {allErrors.map((error, index) => (
              <div key={index} className="error-card">
                <div className="error-header">
                  <span className="error-round">Tur {error.round}</span>
                </div>
                <div className="error-content">
                  {error.round === 1 && (
                    <>
                      <p><strong>Terim:</strong> {error.term}</p>
                      <p><strong>Yanlış Eşleştirildi:</strong> {error.wrongDefinition}</p>
                      <p className="correct-answer"><strong>Doğru Açıklama:</strong> {error.correctDefinition}</p>
                    </>
                  )}
                  {error.round === 2 && (
                    <>
                      <p><strong>Soru:</strong> {error.question}</p>
                      <p><strong>Sizin Cevabınız:</strong> {error.userAnswer}</p>
                      <p className="correct-answer"><strong>Doğru Cevap:</strong> {error.correctAnswer}</p>
                    </>
                  )}
                  {error.round === 3 && (
                    <>
                      <p><strong>Açıklama:</strong> {error.question}</p>
                      <p><strong>Sizin Cevabınız:</strong> {error.userAnswer}</p>
                      <p className="correct-answer"><strong>Doğru Cevap:</strong> {error.correctAnswer}</p>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="recommendations-section">
        <h2>Size Özel Öneriler</h2>
        <div className="recommendations-grid">
          {recommendations.map((recommendation, index) => (
            <div key={index} className="recommendation-card">
              <span className="recommendation-number">{index + 1}</span>
              <p>{recommendation}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="actions">
        <button className="restart-button" onClick={onRestart}>
          Yeniden Oyna
        </button>
      </div>
    </div>
  );
}

export default Results;
