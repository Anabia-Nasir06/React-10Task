import React, { useState } from "react";

function AddFruit() {
  const [fruit, setFruit] = useState("");
  const [list, setList] = useState([]);

  const addFruit = () => {
    setList([...list, fruit]);
    setFruit("");
  };

  return (
    <div>
      <input
        value={fruit}
        onChange={(e) => setFruit(e.target.value)}
        placeholder="Enter fruit"
      />
      <button onClick={addFruit}>Add</button>

      <ul>
        {list.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default AddFruit;