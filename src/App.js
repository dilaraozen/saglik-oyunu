import React, { useState } from 'react';
import Round1 from './components/Round1';
import Round2 from './components/Round2';
import Round3 from './components/Round3';
import Results from './components/Results';
import './App.css';

function App() {
  const [gameState, setGameState] = useState('welcome'); // welcome, round1, round2, round3, results
  const [round1Results, setRound1Results] = useState({ score: 0, errors: [] });
  const [round2Results, setRound2Results] = useState({ score: 0, errors: [] });
  const [round3Results, setRound3Results] = useState({ score: 0, errors: [] });

  const handleStartGame = () => {
    setGameState('round1');
  };

  const handleRound1Complete = (results) => {
    setRound1Results(results);
    setGameState('round2');
  };

  const handleRound2Complete = (results) => {
    setRound2Results(results);
    setGameState('round3');
  };

  const handleRound3Complete = (results) => {
    setRound3Results(results);
    setGameState('results');
  };

  const handleRestart = () => {
    setRound1Results({ score: 0, errors: [] });
    setRound2Results({ score: 0, errors: [] });
    setRound3Results({ score: 0, errors: [] });
    setGameState('welcome');
  };

  return (
    <div className="App">
      {gameState === 'welcome' && (
        <div className="welcome-screen">
          <div className="welcome-card">
            <div className="welcome-header">
              <h1>Sağlık Bilgi Kartları</h1>
              <p className="subtitle">Sağlık Bilgi Sistemleri Eğitim Oyunu</p>
            </div>
            
            <div className="game-description">
              <h2>Oyun Hakkında</h2>
              <p>
                Bu oyun, sağlık bilgi sistemleri alanındaki temel terimleri ve kavramları 
                eğlenceli bir şekilde öğrenmenizi sağlar. 3 farklı turda bilgilerinizi test edin!
              </p>
            </div>

            <div className="rounds-info">
              <div className="round-info-card">
                <h3>1. Tur - Terim Eşleştirme</h3>
                <p>Terimleri doğru açıklamalarıyla eşleştirin</p>
                <span className="points">Her doğru eşleşme +10 puan</span>
              </div>

              <div className="round-info-card">
                <h3>2. Tur - Çoktan Seçmeli</h3>
                <p>5 çoktan seçmeli soruyu cevaplayın</p>
                <span className="points">Her doğru cevap +5 puan</span>
              </div>

              <div className="round-info-card">
                <h3>3. Tur - Boşluk Doldurma</h3>
                <p>Açıklamaya uygun terimi yazın</p>
                <span className="points">Her doğru cevap +15 puan</span>
              </div>
            </div>

            <div className="game-features">
              <div className="feature">
                <span>Detaylı sonuç analizi</span>
              </div>
              <div className="feature">
                <span>Kişiselleştirilmiş öneriler</span>
              </div>
              <div className="feature">
                <span>Mobil uyumlu tasarım</span>
              </div>
            </div>

            <button className="start-button" onClick={handleStartGame}>
              Oyuna Başla
            </button>
          </div>
        </div>
      )}

      {gameState === 'round1' && (
        <Round1 onComplete={handleRound1Complete} />
      )}

      {gameState === 'round2' && (
        <Round2 onComplete={handleRound2Complete} />
      )}

      {gameState === 'round3' && (
        <Round3 onComplete={handleRound3Complete} />
      )}

      {gameState === 'results' && (
        <Results
          round1Results={round1Results}
          round2Results={round2Results}
          round3Results={round3Results}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}

export default App;
