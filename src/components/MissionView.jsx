import { useEffect, useState } from "react";
import { getQuestions, getOptions, saveAnswer } from "../api";

export default function MissionView({ mission, user, setUser, onClose }) {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [options, setOptions] = useState([]);
  const [missionPoints, setMissionPoints] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [missionCompleted, setMissionCompleted] = useState(false);
  const [newBadges, setNewBadges] = useState([]);
  const correctSound = new Audio("/sounds/correct.mp3");
  const incorrectSound = new Audio("/sounds/incorrect.mp3");
  const badgeSound = new Audio("/sounds/badge.mp3");
  const missionCompleteSound = new Audio("/sounds/mission-complete.mp3");

  useEffect(() => {
    getQuestions(mission.id).then(setQuestions);
  }, [mission.id]);

  useEffect(() => {
    if (questions[currentIndex]) {
      getOptions(questions[currentIndex].id).then(setOptions);
    }
  }, [questions, currentIndex]);

  if (questions.length === 0) {
    return (
      <div className="app-page">
        <div className="hero-card">
          <h2>{mission.title}</h2>
          <p>Cargando preguntas...</p>
          <button className="secondary-button" onClick={onClose}>
            Volver
          </button>
        </div>
      </div>
    );
  }

  const question = questions[currentIndex];
  const missionProgress = ((currentIndex + 1) / questions.length) * 100;

  async function handleOptionClick(option) {
    const isCorrect = option.isCorrect === true || option.isCorrect === "TRUE";
    const points = isCorrect ? Number(option.score) : 0;

  const result = await saveAnswer({
   matricula: user.matricula,
   missionId: mission.id,
   questionId: question.id,
   selectedOption: option.label,
   isCorrect,
   points,
   });

if (result.newBadges && result.newBadges.length > 0) {
  setNewBadges(result.newBadges);
}

    const totalMissionPoints = missionPoints + points;
    setMissionPoints(totalMissionPoints);

    setFeedback({
     isCorrect,
     points,
     totalMissionPoints,
     message: option.feedback,
    });
    if (isCorrect) {
  correctSound.play();
} else {
  incorrectSound.play();
}

if (result.newBadges && result.newBadges.length > 0) {
  badgeSound.play();
}
  }

function continueMission() {
  setFeedback(null);

  if (currentIndex < questions.length - 1) {
    setCurrentIndex(currentIndex + 1);
  } else {
    const updatedUser = {
      ...user,
      puntos: Number(user.puntos || 0) + missionPoints,
      misiones_completadas: Number(user.misiones_completadas || 0) + 1,
    };

    setUser(updatedUser);
    missionCompleteSound.play();
    setMissionCompleted(true);
  }
}
if (missionCompleted) {
  return (
    <div className="app-page">
      <div className="hero-card mission-complete-card">
        <div className="complete-icon">🎉</div>

        <h1>Misión completada</h1>

        <h2>{mission.title}</h2>

        <p>
          Has obtenido <strong>{missionPoints}</strong> puntos en esta misión.
        </p>

        <p>
          Tu progreso ha sido actualizado y la siguiente misión puede estar disponible.
        </p>
        {mission.debrief && (
         <div className="mission-debrief">
          <h3>🧠 Lección clave</h3>
          <p>{mission.debrief}</p>
        </div>
        )}

         {newBadges.length > 0 && (
           <div className="badge-unlocked-box">
           <h2>🏅 Nueva insignia desbloqueada</h2>

           {newBadges.map((badge, index) => (
           <p key={index}>
           <strong>{badge}</strong>
          </p>
          ))}
        </div>
        )}
        <button className="primary-button" onClick={onClose}>
          Volver al panel
        </button>
      </div>
    </div>
  );
}
  return (
    <div className="app-page">
      <div className="mission-header">
        <button className="secondary-button" onClick={onClose}>
          ← Volver al panel
        </button>

        <div>
          <h1>{mission.title}</h1>
          <p>{mission.theme}</p>
        </div>
      </div>

      <div className="hero-card">
        <div className="mission-briefing-label">Briefing de misión</div>
        <p className="mission-briefing">{mission.briefing}</p>
      </div>

      <div className="hero-card">
        <p>
          Pregunta {currentIndex + 1} de {questions.length}
        </p>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${missionProgress}%` }}
          />
        </div>

        <h2 className="question-title">{question.text}</h2>

        {feedback ? (
          <div className={feedback.isCorrect ? "feedback-card correct" : "feedback-card incorrect"}>
            <h2>{feedback.isCorrect ? "✅ Respuesta correcta" : "❌ Respuesta incorrecta"}</h2>
            {feedback.message && (
              <p className="feedback-message">
              {feedback.message}
             </p>
            )}
            <p>
              Puntos obtenidos en esta pregunta: <strong>{feedback.points}</strong>
            </p>

            <p>
              Puntos acumulados en esta misión: <strong>{feedback.totalMissionPoints}</strong>
            </p>

            <button className="primary-button" onClick={continueMission}>
              {currentIndex < questions.length - 1
                ? "Continuar"
                : "Finalizar misión"}
            </button>
          </div>
        ) : (
          <div className="options-list">
            {options.map((option) => (
              <button
                key={option.id}
                className="option-button"
                onClick={() => handleOptionClick(option)}
              >
                <strong>{option.label.toUpperCase()})</strong> {option.text}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}