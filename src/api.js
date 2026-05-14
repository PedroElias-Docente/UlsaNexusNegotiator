const BASE_URL = "https://script.google.com/macros/s/AKfycbySMAs-AA1grIchQnESgnX9hUIiTV2q1z3Pr-Ow18s5Dt8hn1MHcyB9mshmGfZqzmEgyw/exec";

export async function login(matricula, password) {
  const url = `${BASE_URL}?action=login&matricula=${encodeURIComponent(matricula)}&password=${encodeURIComponent(password)}`;
  const response = await fetch(url);
  return response.json();
}

export async function getMissions(matricula) {

  const url =
    `${BASE_URL}?action=missions&matricula=${encodeURIComponent(matricula)}`;

  const response = await fetch(url);

  return response.json();
}

export async function getQuestions(missionId) {
  const url = `${BASE_URL}?action=questions&missionId=${encodeURIComponent(missionId)}`;
  const response = await fetch(url);
  return response.json();
}

export async function getOptions(questionId) {
  const url = `${BASE_URL}?action=options&questionId=${encodeURIComponent(questionId)}`;
  const response = await fetch(url);
  return response.json();
}

export async function saveAnswer(data) {
  const url =
    `${BASE_URL}?action=saveAnswer` +
    `&matricula=${encodeURIComponent(data.matricula)}` +
    `&missionId=${encodeURIComponent(data.missionId)}` +
    `&questionId=${encodeURIComponent(data.questionId)}` +
    `&selectedOption=${encodeURIComponent(data.selectedOption)}` +
    `&isCorrect=${encodeURIComponent(data.isCorrect)}` +
    `&points=${encodeURIComponent(data.points)}`;

  const response = await fetch(url);
  return response.json();
}
export async function getUser(matricula) {
  const url =
    `${BASE_URL}?action=getUser&matricula=${encodeURIComponent(matricula)}`;

  const response = await fetch(url);
  return response.json();
}
export async function getBadges(matricula) {
  const url =
    `${BASE_URL}?action=badges&matricula=${encodeURIComponent(matricula)}`;

  const response = await fetch(url);
  return response.json();
}

export async function getLeaderboard() {
  const url = `${BASE_URL}?action=leaderboard`;

  const response = await fetch(url);
  return response.json();
}



export async function resetStudent(matricula) {
  const url =
    `${BASE_URL}?action=resetStudent&matricula=${encodeURIComponent(matricula)}`;

  const response = await fetch(url);

  return response.json();
}