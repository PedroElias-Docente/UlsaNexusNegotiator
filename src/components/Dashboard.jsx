import { useEffect, useState } from "react";
import { getMissions, getUser, getBadges, getLeaderboard } from "../api";
import MissionView from "./MissionView";


export default function Dashboard({ user, setUser }) {
  const [missions, setMissions] = useState([]);
  const [selectedMission, setSelectedMission] = useState(null);
  const [badges, setBadges] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);

  useEffect(() => {
    getMissions(user.matricula).then(setMissions);
    getBadges(user.matricula).then(setBadges);
    getLeaderboard().then(setLeaderboard);
  }, [user.matricula]);

  async function refreshDashboard() {
    const updated = await getUser(user.matricula);

    if (updated.success) {
      setUser(updated.user);
    }

    getMissions(user.matricula).then(setMissions);
    getBadges(user.matricula).then(setBadges);
    getLeaderboard().then(setLeaderboard);
  }

  if (selectedMission) {
    return (
      <MissionView
        mission={selectedMission}
        user={user}
        setUser={setUser}
        onClose={() => {
          setSelectedMission(null);
          refreshDashboard();
        }}
      />
    );
  }

  const progressPercent = Math.min(Number(user.puntos || 0), 100);

  return (
    <div className="app-page">
      <div className="hero-card">
        <h1>Nexus Negotiator</h1>
        <h2>Bienvenido, {user.nombre}</h2>

        <p>
          <strong>Puntos:</strong> {user.puntos} / 100
        </p>

        <p>
          <strong>Nivel:</strong> {user.nivel}
        </p>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <br />

        <button className="secondary-button" onClick={() => setUser(null)}>
          Salir
        </button>
      </div>
      <div className="hero-card">
        <h2>🎯 Cómo ganar insignias</h2>

        <p>
        Cada 2 misiones puedes desbloquear una insignia especial.
       </p>

       <ul className="rules-list">
        <li>
          Las misiones se desbloquean por participación.
        </li>

        <li>
         Las insignias requieren buen desempeño.
        </li>

        <li>
          Necesitas al menos <strong>75% de efectividad </strong>
          en cada bloque de 2 misiones.
        </li>

        <li>
          En términos prácticos:
          necesitas al menos <strong>3 respuestas correctas de 4</strong>.
        </li>
       </ul>
      </div>
      <div className="hero-card">
        <h2>Insignias obtenidas</h2>

        {badges.length === 0 ? (
          <p>Aún no tienes insignias.</p>
        ) : (
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {badges.map((badge, index) => (
              <div className="badge-card" key={index}>
                🏅 {badge.name}
              </div>
            ))}
          </div>
        )}
      </div>

<div className="hero-card">
  <h2>🏆 Ranking de estudiantes</h2>

  <div
  style={{
    overflowX: "auto",
    WebkitOverflowScrolling: "touch"
  }}
>
    <table className="leaderboard-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Estudiante</th>
          <th>Puntos</th>
          <th>Nivel</th>
          <th>Misiones</th>
        </tr>
      </thead>

<tbody className="desktop-leaderboard">
  {leaderboard.map((student, index) => (
    <tr
      key={student.matricula}
      className={
        String(student.matricula) === String(user.matricula)
          ? "current-user-row"
          : ""
      }
    >
      <td>{index + 1}</td>
      <td>{student.nombre}</td>
      <td>{student.puntos}</td>
      <td>{student.nivel}</td>
      <td>{student.misiones_completadas}</td>
    </tr>
  ))}
</tbody>

    </table>

<div className="mobile-leaderboard">
  {leaderboard.map((student, index) => (
    <div
      key={student.matricula}
      className={
        String(student.matricula) === String(user.matricula)
          ? "mobile-rank-card current-user-row"
          : "mobile-rank-card"
      }
    >
      <div className="mobile-rank-header">
        <span>#{index + 1}</span>
        <span>Nivel {student.nivel}</span>
      </div>

      <h3>{student.nombre}</h3>

      <p>⭐ Puntos: {student.puntos}</p>
      <p>🎯 Misiones: {student.misiones_completadas}</p>
    </div>
  ))}
</div>

  </div>
</div>

      <div className="hero-card">
        <h2>Misiones</h2>

        <div className="mission-grid">
          {missions.map((mission) => {
            const status = mission.completed
              ? "Completada"
              : mission.unlocked
              ? "Disponible"
              : "Bloqueada";

            const cardClass = mission.completed
              ? "mission-card completed"
              : mission.unlocked
              ? "mission-card available"
              : "mission-card locked";

            return (
              <div
                key={mission.id}
                className={cardClass}
                onClick={() => {
                  if (mission.unlocked && !mission.completed) {
                    setSelectedMission(mission);
                  }
                }}
              >
                <h3>
                  <span className="mission-icon">{mission.icon}</span> {mission.id}. {mission.title}
                </h3>

                <p>
                  <strong>Tema:</strong> {mission.theme}
                </p>

                <p>{mission.briefing}</p>

                <p>
                  <strong>Estado:</strong> {status}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}