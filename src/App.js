
import './App.css';
import { useState } from 'react';

function App() {
  const [showMessage, setShowMessage] = useState(false)
  return (
    <div className="container">
      <h1>Happy Valentine’s Day 🤍</h1> <br />

        <p className="intro">
          I made something small… for someone special.
        </p>

        <button onClick={() => setShowMessage(true)}>
          Click here
        </button>

        {showMessage && (
          <div className="message">
            <p>
              Thank you for believing in me.  
              <br />
              Thank you for pushing me to grow.  
              <br />
              Thank you for caring about my dreams.  
              <br /><br />
              I feel stronger with you around.
            </p>

            <p className="final">
              Maybe this is just the beginning… ❤️
            </p>

            <div className="hearts">❤️ ❤️ ❤️</div>
          </div>
        )}
    </div>
  );
}

export default App;
