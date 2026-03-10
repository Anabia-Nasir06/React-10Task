import React, { useState } from "react";

function ToggleText() {
  const [show, setShow] = useState(true);

  return (
    <div>
      <button onClick={() => setShow(!show)}>Toggle Text</button>
      {show && <p>This text can be shown or hidden.</p>}
    </div>
  );
}

export default ToggleText;