import { useState } from "react";
import "./App.css";

function App() {
  const [semestre, setSemestre] = useState("");
  const [horas, setHoras] = useState("");
  const [resultado, setResultado] = useState("");
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  const evaluar = async (event) => {
    event.preventDefault();

    setResultado("");
    setError("");
    setCargando(true);

    try {
      const response = await fetch(
        "https://evaluador-practicas.onrender.com/api/evaluar/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            semestre: Number(semestre),
            horas_disponibles: Number(horas),
          }),
        }
      );

      if (!response.ok) {
        throw new Error("No fue posible realizar la evaluación.");
      }

      const data = await response.json();

      setResultado(data.resultado);
    } catch (error) {
      setError(
        "No se pudo conectar con el servidor. Intenta nuevamente."
      );
    } finally {
      setCargando(false);
    }
  };

  return (
    <main className="pagina">
      <section className="tarjeta">
        <div className="encabezado">
          <span className="etiqueta">PRÁCTICA PROFESIONAL</span>

          <h1>Evaluador de Prácticas</h1>

          <p>
            Ingresa tus datos para comprobar si cumples los requisitos
            mínimos para postular.
          </p>
        </div>

        <form onSubmit={evaluar}>
          <div className="campo">
            <label htmlFor="semestre">Semestre actual</label>

            <input
              id="semestre"
              type="number"
              min="1"
              placeholder="Ej: 4"
              value={semestre}
              onChange={(event) => setSemestre(event.target.value)}
              required
            />
          </div>

          <div className="campo">
            <label htmlFor="horas">Horas disponibles por semana</label>

            <input
              id="horas"
              type="number"
              min="0"
              placeholder="Ej: 25"
              value={horas}
              onChange={(event) => setHoras(event.target.value)}
              required
            />
          </div>

          <button type="submit" disabled={cargando}>
            {cargando ? "Evaluando..." : "Evaluar postulación"}
          </button>
        </form>

        {resultado && (
          <div className="resultado">
            <span>Resultado</span>
            <p>{resultado}</p>
          </div>
        )}

        {error && (
          <div className="error">
            <p>{error}</p>
          </div>
        )}
      </section>
    </main>
  );
}

export default App;