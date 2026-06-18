import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [activity, setActivity] = useState('');
  const [advice, setAdvice] = useState('');
  const [loading, setLoading] = useState(false);

  // Function to fetch a random piece of advice
  const fetchRandomStuff = async () => {
    setLoading(true);
    try {
      // Fetching from a free public advice API
      const response = await fetch('https://api.adviceslip.com/advice');
      const data = await response.json();
      setAdvice(data.slip.advice);
      
      // Generating a random backup activity if needed
      const activities = [
        "Go for a 15-minute walk without your phone.",
        "Learn how to say 'hello' in 5 different languages.",
        "Organize that one messy drawer in your room.",
        "Drink a tall glass of water right now.",
        "Write down 3 things you are grateful for today.",
        "Do 20 jumping jacks.",
        "Call an old friend just to say hi."
      ];
      const randomIdx = Math.floor(Math.random() * activities.length);
      setActivity(activities[randomIdx]);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  // Run once when the app loads
  useEffect(() => {
    fetchRandomStuff();
  }, []);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🎲 The Randomizer</h1>
        <p>Bored? Need direction? Let the app decide your next move.</p>
      </header>

      <main className="card">
        {loading ? (
          <p className="loading">Shuffling the universe...</p>
        ) : (
          <>
            <div className="section">
              <h3>💡 Words of Wisdom:</h3>
              <p>"{advice}"</p>
            </div>
            
            <hr />

            <div className="section">
              <h3>🏃‍♂️ Your Mission (Should you choose to accept it):</h3>
              <p>{activity}</p>
            </div>
          </>
        )}

        <button onClick={fetchRandomStuff} disabled={loading} className="btn">
          {loading ? 'Loading...' : 'Roll the Dice Again'}
        </button>
      </main>
    </div>
  );
}

export default App;
