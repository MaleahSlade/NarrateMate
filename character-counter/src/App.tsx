import { useEffect, useState } from 'react';
import './App.css';
import TextInput from './components/TextInput/TextInput';

function App() {
  const [story, setStory] = useState('');
  const [rate, setRate] = useState('0.10'); // dollars per word
  // index.html sets data-theme before the page draws
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme ?? 'dark',
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try {
      localStorage.setItem('theme', next);
    } catch {
      // storage can be blocked; the toggle still works for this visit
    }
  };

  const wordCount = story.trim() === '' ? 0 : story.trim().split(/\s+/).length;
  const price = wordCount * Math.max(Number(rate) || 0, 0);

  return (
    <>
      <button type="button" className="theme-toggle" onClick={toggleTheme}>
        {theme === 'dark' ? '☀️ Light mode' : '🌙 Dark mode'}
      </button>

      <div id="TextInput">
        <h1 style={{ color: 'var(--brand)' }}>
          <b>NarrateMate</b>
        </h1>

        <h2>
          <b>Know Before You Narrate</b>
        </h2>

        <br />

        <p>
          Paste your text below to calculate your
        </p>

        <p>
          <b style={{ color: 'var(--count)' }}>Character count, </b>
          <b style={{ color: 'var(--words)' }}>word count, </b>
          <b style={{ color: 'var(--time)' }}>estimated narration time, </b>
          and{' '}
          <b style={{ color: 'var(--price)' }}>price per word.</b>
        </p>

        <p>
          Plan your recordings, estimate project costs, and price your
          narration services with confidence.
        </p>

        <br />

        <TextInput
          value={story}
          onTextChange={setStory}
          placeholder="Paste your text here..."
        />
      </div>

      <div id="dataDisplay">
        <br></br>
        <legend><h2><b>Text Statistics</b></h2></legend>

        <p>
          <b style={{ color: 'var(--count)' }} >Character Count:</b> {story.length}
        </p>

        <p>
          <b style={{ color: 'var(--words)' }} >Word Count:</b>{' '}
          {wordCount}
        </p>

        <p>
          <b style={{ color: 'var(--time)' }} >Estimated Narration Time:</b> {' '}
          {wordCount === 0 ? 0 : (wordCount / 150).toFixed(2)}{' '}
          minutes
        </p>

        <div className="rate">
          <label htmlFor="rate">Your rate per word ($)</label>
          <input
            id="rate"
            type="number"
            inputMode="decimal"
            min="0"
            step="0.01"
            value={rate}
            onChange={(event) => setRate(event.target.value)}
          />
        </div>

        <p>
          <b style={{ color: 'var(--price)' }}>Estimated Price:</b> $
          {price.toFixed(2)}
        </p>
        <br />

        <button type="button" className="reset" onClick={() => setStory('')}>
          Reset
        </button>
      </div>
    </>
  );
}

export default App;
