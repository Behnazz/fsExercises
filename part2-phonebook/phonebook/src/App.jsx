import { useState, useEffect } from 'react';
import Search from './components/Search';
import Numbers from './components/Numbers';
import Name from './components/Name';
import axios from 'axios';

function App() {
  useEffect(() => {
    axios
      .get('http://localhost:3001/persons')
      .then((response) => setPersons(response.data));
  }, []);

  const [persons, setPersons] = useState([{ name: 'Arto Hellas' }]);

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
        <Search search={search} setSearch={setSearch} />
        <h3>add a new</h3>
        <Name handleAddNewName={handleAddNewName} />

        <h2>Numbers</h2>
        <Numbers persons={persons} search={search} />
      </div>
    </div>
  );
}

export default App;
