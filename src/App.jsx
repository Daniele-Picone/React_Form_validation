

import React, { useState } from "react";

function App() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    email: "",
    age: "",
    country: "",
    gender: "",
    newsletter: false,
    interests: [],
  });

  const [errors, setErrors] = useState({});
  const updateField = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    
  };

 const validateForm = ()=>{
  const newErrors = {}
  // validazione username
  if(!formData.username.trim()){
    newErrors.username = 'username obbligario';
  }else if (formData.username.length < 3){
    newErrors.username = ' Username troppo corto'
  }

  // validazione email 
  if(!formData.email.trim()){
    newErrors.email = 'Email obbligatoria';
  } else if (!formData.email.includes('@')) {
    newErrors.email = 'Email non valida';
    }


  // validazione passw 
  if (!formData.password) {
 newErrors.password = 'Password obbligatoria';
 } else if (formData.password.length < 6) {   
 newErrors.password = 'Password deve essere almeno 6 caratteri';
 }

   setErrors(newErrors);
 return Object.keys(newErrors).length === 0;

 }

const handleSubmit = (e) => {
  e.preventDefault(); 
  if (validateForm()) {
    alert('Form Valido, Registrazione completata');
    console.log('Dati:', formData);
  } else {
    alert('Form Non Valido!!!');
  }
};
 

  return (
    <div>
      <h2>Form completo</h2>
      <form onSubmit={handleSubmit}>
        {/* Username */}
        <div>
          <label>Username:</label>
          <input
            type="text"
            value={formData.username}
            onChange={(e) => updateField("username", e.target.value)}
          />
          {errors.username && (
            <div style={{ color: "red", fontSize: "14px" }}>
              {errors.username}
            </div>
          )}
        </div>

        {/* Email */}
        <div>
          <label>Email:</label>
          <input
            type="text"
            value={formData.email}
            onChange={(e) => updateField("email", e.target.value)}
          />
          {errors.email && (
            <div style={{ color: "red", fontSize: "14px" }}>
              {errors.email}
            </div>
          )}
        </div>

        {/* Password */}
        <div>
          <label>Password:</label>
          <input
            type="password"
            value={formData.password}
            onChange={(e) => updateField("password", e.target.value)}
          />
          {errors.password && (
            <div style={{ color: "red", fontSize: "14px" }}>
              {errors.password}
            </div>
          )}
        </div>

        {/* Select dropdown */}
        <div>
          <label>Paese:</label>
          <select
            value={formData.country}
            onChange={(e) => updateField("country", e.target.value)}
          >
            <option value="">Seleziona un paese</option>
            <option value="italy">Italia</option>
            <option value="france">Francia</option>
            <option value="germany">Germania</option>
          </select>
        </div>

        {/* Radio buttons */}
        <div>
          <label>Genere:</label>
          <label>
            <input
              type="radio"
              value="male"
              checked={formData.gender === "male"}
              onChange={(e) => updateField("gender", e.target.value)}
            />
            Maschio
          </label>
          <label>
            <input
              type="radio"
              value="female"
              checked={formData.gender === "female"}
              onChange={(e) => updateField("gender", e.target.value)}
            />
            Femmina
          </label>
        </div>


        <button type="submit">Registrati</button>
      </form>

      {/* Anteprima dati */}
      <div
        style={{
          marginTop: "20px",
          backgroundColor: "#f5f5f5",
          padding: "10px",
        }}
      >
        <h4>Anteprima dati:</h4>
        <pre>{JSON.stringify(formData, null, 2)}</pre>
      </div>
    </div>
  );
}

export default App;

