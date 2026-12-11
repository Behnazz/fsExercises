const Numbers = ({ persons, search }) => {
  return (
    <>
      {persons
        .filter((person) =>
          person.name.toLowerCase().includes(search.toLowerCase()),
        )
        .map((person, index) => (
          <div key={index}>
            {person.name} {person.number}
          </div>
        ))}
    </>
  );
};

export default Numbers;
