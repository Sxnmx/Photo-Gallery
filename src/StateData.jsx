import React, { useState } from "react";
function StateData() {
  // 5 individual hooks
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [course, setCourse] = useState("");
  const [gender, setGender] = useState("");
  const [agree, setAgree] = useState(false);
  return (
    <div>

      <h1>Simple React Form</h1>

      {/* TEXTBOX */}
      Name:
      <input
        type="text"
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />


      {/* TEXTAREA */}
      Message:
      <textarea
        onChange={(e) => setMessage(e.target.value)}
      />

      <br /><br />


      {/* COMBO BOX */}
      Course:
      <select onChange={(e) => setCourse(e.target.value)}>
        <option>Select</option>
        <option>ReactJS</option>
        <option>NodeJS</option>
        <option>Python</option>
      </select>

      <br /><br />


      {/* RADIO BUTTON */}
      Gender:

      <input
        type="radio"
        name="gender"
        value="Male"
        onChange={(e) => setGender(e.target.value)}
      />
      Male

      <input
        type="radio"
        name="gender"
        value="Female"
        onChange={(e) => setGender(e.target.value)}
      />
      Female

      <br /><br />


      {/* CHECKBOX */}
      <input
        type="checkbox"
        onChange={(e) => setAgree(e.target.checked)}
      />
      I Agree

      <br /><br />


      {/* BUTTON */}
      <button onClick={() => alert(
        "Name: " + name +
        "\nMessage: " + message +
        "\nCourse: " + course +
        "\nGender: " + gender +
        "\nAgree: " + agree
      )}>
        Display Values
      </button>


      <h2>Values on Web Page</h2>

      <p>Name: {name}</p>
      <p>Message: {message}</p>
      <p>Course: {course}</p>
      <p>Gender: {gender}</p>
      <p>Agree: {agree ? "Yes" : "No"}</p>

    </div>
  );
}

export default StateData;