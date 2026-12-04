import { useState } from 'react';

// Exercise 3: response.json() reads the body of a response and returns a Promise.
// JSON.parse(text) works synchronously on a string that is already in memory.
function ParseVsJson() {
  const [output, setOutput] = useState('Press a button.');
  const url = 'https://jsonplaceholder.typicode.com/users/1';

  async function useResponseJson() {
    const res = await fetch(url);
    const pending = res.json(); // a Promise: the body is still being read
    const user = await pending;
    setOutput(`res.json() returned a Promise: ${pending instanceof Promise}\nafter await: ${user.name}`);
  }

  async function useJsonParse() {
    const res = await fetch(url);
    const text = await res.text(); // now we hold a string
    const user = JSON.parse(text); // no await needed
    setOutput(`typeof text: ${typeof text} (${text.length} characters)\nJSON.parse(text) gives at once: ${user.name}`);
  }

  const run = (fn) => () => {
    setOutput('Loading...');
    fn().catch((err) => setOutput(`Error: ${err.message}`));
  };

  return (
    <div className="card">
      <div className="buttons">
        <button type="button" onClick={run(useResponseJson)}>res.json()</button>
        <button type="button" onClick={run(useJsonParse)}>JSON.parse(text)</button>
      </div>
      <pre className="out" aria-live="polite">{output}</pre>
    </div>
  );
}

export default ParseVsJson;
