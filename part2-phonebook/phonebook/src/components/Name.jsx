import { useState } from 'react';

const Name = ({ handleAddNewName }) => {
  const [newName, setNewName] = useState('');
  const [newNumber, setNewNumber] = useState('');

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        handleAddNewName({ name: newName, number: newNumber });
        setNewName('');
        setNewNumber('');
      }}
    >
      <div>
        name:
        <input value={newName} onChange={(e) => setNewName(e.target.value)} />
      </div>

      <div>
        {' '}
        number:
        <input
          value={newNumber}
          onChange={(e) => setNewNumber(e.target.value)}
        />
      </div>
      <div>
        <button type='submit'> add</button>
      </div>
    </form>
  );
};

export default Name;
