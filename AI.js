const quizzes = {
  1: [
    { q: "What does AI stand for?", a: "Artificial Intelligence", options: ["Artificial Intelligence", "Automated Input", "Advanced Internet"] },
    { q: "Which is NOT a type of AI?", a: "Organic AI", options: ["Narrow AI", "General AI", "Organic AI"] }
  ],
  2: [
    { q: "What is Machine Learning?", a: "Training computers to learn from data", options: ["Programming without data", "Training computers to learn from data", "Teaching humans"] },
    { q: "Which algorithm is common in ML?", a: "Decision Tree", options: ["Decision Tree", "Color Wheel", "Audio Mixer"] }
  ]
};

// Render quizzes
function renderQuiz(num) {
  const quizContainer = document.getElementById(quiz${num});
  quizzes[num].forEach((item, i) => {
    let html = <p>${i+1}. ${item.q}</p>;
    item.options.forEach(opt => {
      html += <label><input type="radio" name="quiz${num}q${i}" value="${opt}"> ${opt}</label><br>;
    });
    quizContainer.innerHTML += html;
  });
}

// Submit quiz
function submitQuiz(num) {
  let score = 0;
  quizzes[num].forEach((item, i) => {
    const selected = document.querySelector(input[name="quiz${num}q${i}"]:checked);
    if (selected && selected.value === item.a) score++;
  });
  document.getElementById(result${num}).textContent = You scored ${score} out of ${quizzes[num].length};
}

// Initialize
renderQuiz(1);
renderQuiz(2);                                                                                                                