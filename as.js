function openLeaderboard() {
  window.location.href = 'leaderbord.html';
}
function startQuiz(url) {
  window.location.href = url;
}

function exitGame() {
  window.close();
}
function showNameInput() {
  document.getElementById('mainMenu').classList.add('hidden');
  document.getElementById('nameMenu').classList.remove('hidden');
}
function goBack() {
  document.getElementById('nameMenu').classList.add('hidden');
  document.getElementById('mainMenu').classList.remove('hidden');
}
function continueGame() {
  const name = document.getElementById('playerName').value.trim();
  if (name) {
    localStorage.setItem('playerName', name);
    startQuiz('category.html'); // Ye ab kaam karega
  } else {
    alert('Please enter your name!');
  }
}