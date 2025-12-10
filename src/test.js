// src/MyComponent.js (Your new component file)
import React from 'react';

// 1. Define the component as a simple JavaScript function (must start with a capital letter)
function Test(props) {
  // 2. Return JSX (looks like HTML, but is JavaScript under the hood)
  return (
    <div>
      <h2>Hello from My First Component!</h2>
      <p>I was taught how to write components using React!</p>
      {/* Example of using a prop (data passed to the component) */}
      <p>The time is: {props.currentTime}</p> 
    </div>
  );
}

// 3. Export the component so other files (like App.js) can use it
export default Test;