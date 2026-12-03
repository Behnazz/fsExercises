import { use, useState } from 'react';

const Button = ({ onClick, text }) => <button onClick={onClick}>{text}</button>;

const Statistics = (props) => {
  const { good, neutral, bad, total } = props;
  return (
    <div>
      <p>good {good}</p>
      <p>neutral {neutral}</p>
      <p>bad {bad}</p>
      <p> all {total}</p>
      <p> average {total === 0 ? 0 : (good - bad) / total} </p>
      <p> positive {total === 0 ? 0 : (good / total) * 100} %</p>
    </div>
  );
};

const App = () => {
  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);
  const [total, setTotal] = useState(0);

  const handleGoodClick = () => {
    const updateGood = good + 1;
    setGood(updateGood);
    setTotal(updateGood + neutral + bad);
  };

  const handleNeutralClick = () => {
    console.log('neutral before', neutral);
    const updateNeutral = neutral + 1;
    console.log('neutral after', updateNeutral);
    setNeutral(updateNeutral);
    setTotal(good + updateNeutral + bad);
  };

  const handleBadClick = () => {
    const updateBad = bad + 1;
    setBad(updateBad);
    setTotal(good + neutral + updateBad);
  };

  return (
    <div>
      <h1>Give feedback </h1>
      <Button onClick={handleGoodClick} text='good' />
      <Button onClick={handleNeutralClick} text='neutral' />
      <Button onClick={handleBadClick} text='bad' />
      <h2>Statistics</h2>
      {total === 0 && <p>No feedback given</p>}
      {total > 0 && (
        <Statistics good={good} neutral={neutral} bad={bad} total={total} />
      )}
    </div>
  );
};

export default App;
