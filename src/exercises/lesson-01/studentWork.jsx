//Lesson-01 Introduction to React
//Exercise: Build an "About Me" Component in this file

export default function StudentWork() {
  //add variables here

  const name = 'Pranusha';
  const age = 38;
  const hobbies = ['Traveling', 'Cooking', 'Fitness'];
  return (
    <div>
      {/* add JSX here */}
      <h1>About Me</h1>
      <p>
        Hi, my name is {name}. I am {age} years old.
      </p>

      <h2>My Hobbies</h2>
      <ul>
        {hobbies.map((hobby, index) => (
          <li key={index}>{hobby}</li>
        ))}
      </ul>
    </div>
  );
}
