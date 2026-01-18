
// else if per rendeeritzar x cosa
function Estado({ status }) {
  if (status === "ok") {
    return (
      <div className="p-4 bg-green-100 rounded">
        <h2>Todo correcto ✅</h2>
        <p>Tu operación se ha completado con éxito.</p>
      </div>
    );
  } else if (status === "warn") {
    return (
      <div className="p-4 bg-yellow-100 rounded">
        <h2>Atención ⚠️</h2>
        <p>Hay algo que debes revisar.</p>
      </div>
    );
  } else {
    return (
      <div className="p-4 bg-red-100 rounded">
        <h2>Error ❌</h2>
        <p>Ha ocurrido un fallo inesperado.</p>
      </div>
    );
  }
}


// Classes dinàmiques + props 
// <ClassesDinamiques primary={true} />
function ClassesDinamiques({ primary }) {
  return (
    <button
      className={`px-4 py-2 rounded ${
        primary ? "bg-blue-500 text-white" : "bg-gray-200 text-black"
      }`}
    >
      Click
    </button>
  );
}
