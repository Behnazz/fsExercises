import { use, useState } from 'react';

const Button = ({ onClick, text }) => <button onClick={onClick}>{text}</button>;

const App = () => {
  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);

  const handleGoodClick = () => {
    const updateGood = good + 1;
    setGood(updateGood);
  };

  const handleNeutralClick = () => {
    console.log('neutral before', neutral);
    const updateNeutral = neutral + 1;
    console.log('neutral after', updateNeutral);
    setNeutral(updateNeutral);
  };

  const handleBadClick = () => {
    const updateBad = bad + 1;
    setBad(updateBad);
  };

  return (
    <div>
      <h1>Give feedback </h1>
      <Button onClick={handleGoodClick} text='good' />
      <Button onClick={handleNeutralClick} text='neutral' />
      <Button onClick={handleBadClick} text='bad' />
      <h2>Statistics</h2>
      <p>good {good}</p>
      <p>neutral {neutral}</p>
      <p>bad {bad}</p>
    </div>
  );
};

export default App;
