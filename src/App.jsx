import React, { useState, useEffect } from 'react';
import './App.css';
function App() {
  
  const [catImage, setCatImage] = useState(null);
  
  const [error, setError] = useState(null);
  
  const [isLoading, setIsLoading] = useState(false);

  
  const API_URL = 'https://api.thecatapi.com/v1/images/search';

  
  const fetchCatImage = async () => {
    setIsLoading(true); 
    setError(null);     

    try {
      
      const response = await fetch(API_URL);

      
      if (!response.ok) {
        throw new Error('A resposta da rede não foi "ok"');
      }

      
      const data = await response.json();

      
      const imageData = data[0];

      
      setCatImage({
        url: imageData.url,
        width: imageData.width,
        height: imageData.height,
      });

    } catch (err) {
      
      console.error("Erro ao buscar imagem:", err);
      setError("Oops! Não foi possível carregar a imagem do gatinho. Tente novamente.");
    } finally {
      setIsLoading(false); 
    }
  };

  
  useEffect(() => {
    fetchCatImage();
  }, []); 

  return (
    <div className="App">
      <h2>Gerador de Gatos Aleatórios 🐱</h2>

      <div className="image-container">
        
        {isLoading && <p>Carregando gatinho...</p>}

        
        {error && <p className="error">{error}</p>}

        
        {!isLoading && !error && catImage && (
          <img
            src={catImage.url}
            alt="Um gato aleatório"
            width={catImage.width}
            height={catImage.height}
          />
        )}
      </div>

      
      <button onClick={fetchCatImage} disabled={isLoading}>
        {isLoading ? 'Carregando...' : 'Próxima imagem'}
      </button>
    </div>
  );
}

export default App;