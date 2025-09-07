// src/components/StateComponent.jsx

import { useState } from "react";

export default function StateComponent() {
  const [cantidad, setCantidad] = useState("1/2 Kilo");

  return (
    <div>
      <p>
        Elige la cantidad:
      </p>
      <div className="cantidad-buttons">
        <button onClick={() => setCantidad("1/2 Kilo")}>1/2 Kilo</button>
        <button onClick={() => setCantidad("1 Kilo")}>1 Kilo</button>
        <button onClick={() => setCantidad("2 Kilos")}>2 Kilos</button>
      </div>
      <p>
        seleccionaste: {cantidad}
      </p>
    </div>
  );
}
