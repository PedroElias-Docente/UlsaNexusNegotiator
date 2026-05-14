import { useEffect, useState } from "react";
import { getLeaderboard, resetStudent } from "../api";

export default function AdminDashboard({ user, setUser }) {
  const [leaderboard, setLeaderboard] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getLeaderboard().then(setLeaderboard);
  }, []);

  const filteredStudents = leaderboard.filter((student) => {
    const text = `${student.matricula} ${student.nombre}`.toLowerCase();
    return text.includes(search.toLowerCase());
  });

  async function handleResetStudent(matricula) {
    const confirmReset = confirm(
      "¿Seguro que deseas reiniciar el progreso de este estudiante?"
    );

    if (!confirmReset) return;

    const result = await resetStudent(matricula);

    if (result.success) {
      alert("Progreso reiniciado correctamente.");
      getLeaderboard().then(setLeaderboard);
    } else {
      alert("No se pudo reiniciar.");
    }
  }

  function exportCSV() {
    const headers = [
      "Posición",
      "Matrícula",
      "Estudiante",
      "Puntos",
      "Nivel",
      "Misiones completadas"
    ];

    const rows = filteredStudents.map((student, index) => [
      index + 1,
      student.matricula,
      student.nombre,
      student.puntos,
      student.nivel,
      student.misiones_completadas
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) =>
        row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(",")
      )
    ].join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "nexus_negotiator_resultados.csv";
    link.click();

    URL.revokeObjectURL(url);
  }

  return (
    <div className="app-page">
      <div className="hero-card">
        <h1>Panel Administrador</h1>
        <h2>Bienvenido, {user.nombre}</h2>

        <p>Desde aquí puedes revisar avances y resultados de los estudiantes.</p>

        <button className="secondary-button" onClick={() => setUser(null)}>
          Salir
        </button>
      </div>

      <div className="hero-card">
        <h2>Avance general de estudiantes</h2>

        <input
          className="admin-search"
          placeholder="Buscar por matrícula o nombre..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button className="primary-button" onClick={exportCSV}>
          Exportar CSV
        </button>

        <div style={{ overflowX: "auto", WebkitOverflowScrolling: "touch" }}>
          <table className="leaderboard-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Matrícula</th>
                <th>Estudiante</th>
                <th>Puntos</th>
                <th>Nivel</th>
                <th>Misiones</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.map((student, index) => (
                <tr key={student.matricula}>
                  <td>{index + 1}</td>
                  <td>{student.matricula}</td>
                  <td>{student.nombre}</td>
                  <td>{student.puntos}</td>
                  <td>{student.nivel}</td>
                  <td>{student.misiones_completadas}</td>
                  <td>
                    <button
                      className="secondary-button"
                      onClick={() => handleResetStudent(student.matricula)}
                    >
                      Reiniciar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}