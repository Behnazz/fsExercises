import Header from './components/Header.jsx';
import Content from './components/Content.jsx';
import Total from './components/Total.jsx';
import courses from './components/Courses.jsx';
import Note from './components/Note.jsx';

const App = () => {
  return (
    <div>
      <h1>Web Development Curriculum</h1>
      {courses.map((course) => (
        <div key={course.id}>
          <Header course={course.name} />
          <Content parts={course.parts} />
          <Total parts={course.parts} />
        </div>
      ))}
    </div>
  );
};

export default App;
