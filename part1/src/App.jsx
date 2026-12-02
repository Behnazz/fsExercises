const course = {
  name: 'Half Stack application development',
  parts: [
    {
      name: 'Fundamentals of React',
      exercises: 10,
    },

    {
      name: 'Using props to pass data',
      exercises: 7,
    },

    {
      name: 'State of a component',
      exercises: 14,
    },
  ],
};

const Header = (props) => {
  return (
    <div>
      <h1>{props.course.name}</h1>
    </div>
  );
};

const Part = (props) => {
  console.log(props, '___part');
  return (
    <p>
      {props.parts.name}: {props.parts.exercises}
    </p>
  );
};

const Content = (props) => {
  console.log(props, '___course');
  return (
    <>
      <Part
        parts={props.course.parts[0]}
        exercises={props.course.parts[0].exercises}
      />
      <Part
        parts={props.course.parts[1]}
        exercises={props.course.parts[1].exercises}
      />
      <Part
        parts={props.course.parts[2]}
        exercises={props.course.parts[2].exercises}
      />
    </>
  );
};

const Total = (props) => {
  return (
    <div>
      <p>
        {' '}
        Total exercises:{' '}
        {props.course.parts[0].exercises +
          props.course.parts[1].exercises +
          props.course.parts[2].exercises}{' '}
      </p>
    </div>
  );
};

const App = () => {
  return (
    <div>
      <Header course={course} />
      <Content course={course} />
      <Total course={course} />
    </div>
  );
};

export default App;
