import { useState } from 'react';

export default function Hooks() {
  const [formData, setFormData] = useState({ name: "", email: "" });

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }

  return (
    <form>
      <label>Enter your name:
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />
      </label>

      <hr />
      <h1>Current value: {formData.name}</h1>
      <hr />

      <label>Enter your Email:
        <input
          type="text"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />
      </label>

      <hr />
      <h1>Current Value: {formData.email}</h1>

      <hr />
    </form>

    
  );
}