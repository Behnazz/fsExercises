import { use, useState } from 'react';

const Button = ({ onClick, text }) => <button onClick={onClick}>{text}</button>;

const Statistics = (props) => {
  const { text, value } = props;
  return (
    <div>
      <table>
        <tbody>
          <tr>
            <td>{text}</td>
            <td>{value}</td>
          </tr>
        </tbody>
      </table>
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
        <>
          <Statistics text='good' value={good} />
          <Statistics text='neutral' value={neutral} />
          <Statistics text='bad' value={bad} />
          <Statistics text='all' value={total} />
          <Statistics
            text='average'
            value={total === 0 ? 0 : ((good - bad) / total).toFixed(2)}
          />
          <Statistics
            text='positive'
            value={total === 0 ? 0 : ((good / total) * 100).toFixed(2) + '%'}
          />
        </>
      )}
    </div>
  );
};

export default App;
