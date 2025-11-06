'use client';
import React from "react";

 // tells next.js that this is client-side interaction

export default function Login() {
// react var: [ READONLY STATE VAR , SETTER FUNCTION ]
// setter functions update var and refreshes page
const [email, setEmail] = React.useState<string>('');
const [password, setPassword] = React.useState<string>('');
const [message, setMessage] = React.useState<string>('');


function handleCreateAccount(event: { preventDefault: () => void; }) {
  event.preventDefault();
  setMessage(''); // clear before new attempt
  
  const userDto = {
    userName: email,
    password: password
  };
  console.log(userDto);

  // '/api' indicates send to server-side
  fetch('/api/createUser' , {
    method: 'POST',
    body: JSON.stringify(userDto),
  })
  .then(httpResponse => httpResponse.json()) // like customParser.java
  .then(apiLayerResponse => {
    if(apiLayerResponse.status){
      // success
      console.log('Account created:', apiLayerResponse.data);
      setMessage('Account created successfully!');
    } else {
      // failed
      console.log(apiLayerResponse.message);
      setMessage('Account creation failed: ' + apiLayerResponse.message);
    }
  })

  .catch(() => alert('Error creating account')); 
}

function handleLogin(event: { preventDefault: () => void; }) {
  event.preventDefault();
  //alert('Logged In!');
  const userDto = {
      userName: email,
      password: password,
    };
    
    console.log(userDto);

    fetch('/api/login', {
      method: 'POST',
      body: JSON.stringify(userDto),
    })
    .then(httpResponse => httpResponse.json())
    .then(apiLayerResponse => {
      if(apiLayerResponse.status){
        console.log('Login successful:', apiLayerResponse.data);
        setMessage('Login successful!');
      } else {
        console.log('Login failed:', apiLayerResponse.message);
        setMessage('Login failed: ' + apiLayerResponse.message);
      }
    })
    .catch(() => alert('Error during login'));
}

  return (
    <div>
      <h1>Login</h1>
      <form>
        <label>
          Email:
          <input type="email" name="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label>
          Password:
          <input type="password" name="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        <button onClick={handleCreateAccount}>Create Account</button>
        <button onClick={handleLogin}>Log In</button>
      </form>
    </div>
  );
}
