
// com un onMounted

import { useEffect } from "react";

export function ExempleOnMount() {
  useEffect(() => {
    console.log("El component s'ha muntat (onMount)");

    return () => {
      console.log("El component es desmunta (onUnmount)");
    };
  }, []); // ← array buit significa que només s'executa un cop al mount

  return <div>Hola!</div>;
}


// com un watch

import { useState, useEffect } from "react";

export default function Exemple() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Count ha canviat:", count);

    return () => {
      console.log("Cleanup abans del següent canvi de count");
    };
  }, [count]);
}



// fer fetch

import { useState, useEffect } from "react";
import data from "../data/receptes.json";

function LlistatReceptes() {
  const [receptes, setReceptes] = useState([]);
  useEffect(() => {
    setReceptes(data.receptes);
  }, []);

  return (
    <></>
  );
}
