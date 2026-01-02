import { useEffect, useState } from "react";

function App() {
  // STEP 4.3: STATE VARIABLES
  const [people, setPeople] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  // STEP 4.4 & 4.5 (GET): FETCH DATA FROM BACKEND
  useEffect(() => {
    fetch("http://localhost:5000/people")
      .then((res) => res.json())
      .then((data) => setPeople(data));
  }, []);

  // STEP 4.5 (POST): ADD PERSON
  const addPerson = () => {
    fetch("http://localhost:5000/people", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: Date.now(),
        name: name,
        age: age,
      }),
    })
      .then(() => {
        setName("");
        setAge("");
        return fetch("http://localhost:5000/people");
      })
      .then((res) => res.json())
      .then((data) => setPeople(data));
  };

  // STEP 4.5 (DELETE): DELETE PERSON
  const deletePerson = (id) => {
    fetch(`http://localhost:5000/people/${id}`, {
      method: "DELETE",
    }).then(() => {
      setPeople(people.filter((p) => p.id !== id));
    });
  };

  // STEP 4.5 (UPDATE LOGIC ONLY)
  const updatePerson = (person) => {
    const newName = prompt("Enter new name", person.name);
    const newAge = prompt("Enter new age", person.age);

    fetch(`http://localhost:5000/people/${person.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: person.id,
        name: newName,
        age: newAge,
      }),
    }).then(() => {
      fetch("http://localhost:5000/people")
        .then((res) => res.json())
        .then((data) => setPeople(data));
    });
  };

  // STEP 4.5 (DISPLAY PEOPLE LIST)
  return (
    <div style={{ padding: "20px" }}>
      <h1>People Management App</h1>

      {/* Add Person Form */}
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        placeholder="Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />
      <button onClick={addPerson}>Add Person</button>

      <hr />

      {/* Display People */}
      <ul>
        {people.map((person) => (
          <li key={person.id}>
            {person.name} - {person.age}
            <button onClick={() => updatePerson(person)}>Edit</button>
            <button onClick={() => deletePerson(person.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
