import React, { useState, useEffect } from 'react';
import './Round1.css';

function Round1({ onComplete }) {
  const [terms, setTerms] = useState([]);
  const [definitions, setDefinitions] = useState([]);
  const [selectedTerm, setSelectedTerm] = useState(null);
  const [selectedDefinition, setSelectedDefinition] = useState(null);
  const [matches, setMatches] = useState([]);
  const [score, setScore] = useState(0);
  const [errors, setErrors] = useState([]);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    // 5 rastgele terim seç
    const { getRandomTerms } = require('../data/healthData');
    const selectedTerms = getRandomTerms(5);
    
    // Terimleri ve tanımları karıştır
    const shuffledTerms = [...selectedTerms].sort(() => Math.random() - 0.5);
    const shuffledDefinitions = [...selectedTerms].sort(() => Math.random() - 0.5);
    
    setTerms(shuffledTerms.map(t => ({ ...t, matched: false })));
    setDefinitions(shuffledDefinitions.map(d => ({ ...d, matched: false })));
  }, []);

  const handleTermClick = (term) => {
    if (term.matched) return;
    setSelectedTerm(term);
    
    if (selectedDefinition) {
      checkMatch(term, selectedDefinition);
    }
  };

  const handleDefinitionClick = (definition) => {
    if (definition.matched) return;
    setSelectedDefinition(definition);
    
    if (selectedTerm) {
      checkMatch(selectedTerm, definition);
    }
  };

  const checkMatch = (term, definition) => {
    if (term.id === definition.id) {
      // Doğru eşleşme
      setScore(prev => prev + 10);
      setMatches(prev => [...prev, term.id]);
      
      setTerms(prev => prev.map(t => 
        t.id === term.id ? { ...t, matched: true } : t
      ));
      setDefinitions(prev => prev.map(d => 
        d.id === definition.id ? { ...d, matched: true } : d
      ));
      
      // Tüm eşleşmeler tamamlandı mı?
      if (matches.length + 1 === 5) {
        setTimeout(() => {
          setIsComplete(true);
        }, 500);
      }
    } else {
      // Yanlış eşleşme
      setErrors(prev => [...prev, {
        term: term.term,
        wrongDefinition: definition.definition,
        correctDefinition: terms.find(t => t.id === term.id)?.definition
      }]);
    }
    
    setSelectedTerm(null);
    setSelectedDefinition(null);
  };

  const handleNext = () => {
    onComplete({ score, errors });
  };

  if (isComplete) {
    return (
      <div className="round1-container">
        <div className="round-card">
          <h2>1. Tur Tamamlandı!</h2>
          <div className="score-display">
            <h3>Toplam Puan: {score}</h3>
            <p>Doğru Eşleşme: {matches.length}/5</p>
          </div>
          <button className="next-button" onClick={handleNext}>
            2. Tura Geç
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="round1-container">
      <div className="round-header">
        <h2>1. TUR - Terim Tanımı Eşleştirme</h2>
        <div className="round-info">
          <span className="score">Puan: {score}</span>
          <span className="progress">Eşleşme: {matches.length}/5</span>
        </div>
      </div>

      <div className="matching-area">
        <div className="terms-column">
          <h3>Terimler</h3>
          {terms.map((term) => (
            <div
              key={term.id}
              className={`card term-card ${term.matched ? 'matched' : ''} ${
                selectedTerm?.id === term.id ? 'selected' : ''
              }`}
              onClick={() => handleTermClick(term)}
            >
              {term.term}
            </div>
          ))}
        </div>

        <div className="definitions-column">
          <h3>Açıklamalar</h3>
          {definitions.map((definition) => (
            <div
              key={definition.id}
              className={`card definition-card ${definition.matched ? 'matched' : ''} ${
                selectedDefinition?.id === definition.id ? 'selected' : ''
              }`}
              onClick={() => handleDefinitionClick(definition)}
            >
              {definition.definition}
            </div>
          ))}
        </div>
      </div>

      <div className="instructions">
        <p>Bir terimi ve karşılık gelen açıklamayı tıklayarak eşleştirin!</p>
        <p>Her doğru eşleşme <strong>+10 puan</strong></p>
      </div>
    </div>
  );
}

export default Round1;
