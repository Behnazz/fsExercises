import { useState } from 'react';

function App() {
  const [persons, setPersons] = useState([{ name: 'Arto Hellas' }]);

  const [newName, setNewName] = useState('');
  const [newNumber, setNewNumber] = useState('');
  const [search, setSearch] = useState('');

  const handleAddNewName = (person) => {
    const alreadyExists = persons.some((p) => p.name === person.name);
    if (alreadyExists) {
      alert(` ${person.name} is already added to phonebook`);
      return;
    }
    setPersons(persons.concat(person));
  };

  return (
    <div>
      <h2>Phonebook</h2>
      <div>
        <input
          type='search'
          placeholder='Search...'
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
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
      <h2>Numbers</h2>
      {persons
        .filter((person) =>
          person.name.toLowerCase().includes(search.toLowerCase()),
        )
        .map((person, index) => (
          <div key={index}>
            {person.name} {person.number}
          </div>
        ))}
    </div>
  );
}

export default App;
