const scenarios = [
  {
    title: "1) User Data Shortcut",
    text:
      "A teammate asks you to copy real customer data into a public demo server to save time before a client presentation.",
    theory: "Utilitarianism",
    choices: [
      {
        text: "Do it quickly so the demo succeeds and everyone looks good.",
        correct: false,
        feedback:
          "This may help in the short term, but risks major harm to many users if data is exposed.",
      },
      {
        text:
          "Refuse and suggest anonymized test data, even if the team needs extra work.",
        correct: true,
        feedback:
          "This choice minimizes risk and protects the greater number of affected people.",
      },
      {
        text: "Let your teammate decide so you are not involved.",
        correct: false,
        feedback:
          "Avoiding responsibility does not reduce the ethical impact of the action.",
      },
    ],
  },
  {
    title: "2) Team Culture Pressure",
    text:
      "Your office culture says staying silent about security mistakes is normal. You discover a misconfiguration that could expose internal records.",
    theory: "Cultural Relativism",
    choices: [
      {
        text: "Follow team culture and stay silent to avoid conflict.",
        correct: false,
        feedback:
          "Cultural norms can explain behavior, but blindly following them can sustain harmful practices.",
      },
      {
        text: "Report the risk respectfully and propose a fix.",
        correct: true,
        feedback:
          "You acknowledge workplace culture, but also challenge unsafe norms in a constructive way.",
      },
      {
        text: "Post the issue publicly to embarrass the team.",
        correct: false,
        feedback:
          "Public shaming may damage trust and is rarely the first ethical response.",
      },
    ],
  },
  {
    title: "3) Personal Belief vs. Policy",
    text:
      "You personally believe software piracy is acceptable for students, but your role requires compliance checks for licensed software.",
    theory: "Subjective Relativism",
    choices: [
      {
        text: "Ignore violations because your personal belief says it is fine.",
        correct: false,
        feedback:
          "Subjective belief explains your view, but professional duties require consistent standards.",
      },
      {
        text:
          "Apply policy fairly, and share your personal concerns through proper channels.",
        correct: true,
        feedback:
          "You separate personal opinion from professional obligation while still voicing concerns ethically.",
      },
      {
        text: "Only enforce rules when your manager is watching.",
        correct: false,
        feedback:
          "Inconsistent enforcement undermines fairness and accountability.",
      },
    ],
  },
  {
    title: "4) Promotion Opportunity",
    text:
      "You can gain recognition by taking credit for a junior intern's work because no one else saw who solved the bug.",
    theory: "Ethical Egoism vs. Virtue Ethics",
    choices: [
      {
        text: "Take full credit to maximize your own career benefit.",
        correct: false,
        feedback:
          "This aligns with narrow self-interest but conflicts with honesty and fairness.",
      },
      {
        text: "Share credit accurately and mentor the intern.",
        correct: true,
        feedback:
          "This demonstrates integrity, justice, and character expected in virtue ethics.",
      },
      {
        text: "Say nothing so credit stays unclear.",
        correct: false,
        feedback:
          "Lack of transparency can still produce unfair outcomes.",
      },
    ],
  },
  {
    title: "5) AI Feature Launch",
    text:
      "Your company wants to launch an AI hiring filter quickly. Testing shows it disadvantages candidates from one background.",
    theory: "Virtue Ethics + Utilitarianism",
    choices: [
      {
        text: "Launch now; fixing fairness can wait until after market success.",
        correct: false,
        feedback:
          "This choice sacrifices fairness and may cause significant social harm.",
      },
      {
        text:
          "Delay launch, improve fairness, and document ethical risks for leadership.",
        correct: true,
        feedback:
          "This reflects responsible character and seeks better outcomes for those affected.",
      },
      {
        text: "Remove all logs so bias evidence cannot be traced.",
        correct: false,
        feedback:
          "Hiding evidence violates transparency and professional accountability.",
      },
    ],
  },
];

const state = {
  index: 0,
  score: 0,
  history: [],
};

const introEl = document.getElementById("intro");
const scenarioEl = document.getElementById("scenario");
const feedbackEl = document.getElementById("feedback");
const resultsEl = document.getElementById("results");

const progressEl = document.getElementById("progress");
const scoreEl = document.getElementById("score");
const scenarioTitleEl = document.getElementById("scenario-title");
const scenarioTextEl = document.getElementById("scenario-text");
const choicesEl = document.getElementById("choices");

const feedbackTitleEl = document.getElementById("feedback-title");
const feedbackTextEl = document.getElementById("feedback-text");
const feedbackTheoryEl = document.getElementById("feedback-theory");

const finalScoreEl = document.getElementById("final-score");
const summaryListEl = document.getElementById("summary-list");

document.getElementById("start-btn").addEventListener("click", startGame);
document.getElementById("next-btn").addEventListener("click", nextScenario);
document.getElementById("restart-btn").addEventListener("click", resetGame);

function startGame() {
  introEl.classList.add("hidden");
  resultsEl.classList.add("hidden");
  scenarioEl.classList.remove("hidden");
  renderScenario();
}

function renderScenario() {
  const current = scenarios[state.index];

  progressEl.textContent = `Scenario ${state.index + 1} of ${scenarios.length}`;
  scoreEl.textContent = `Score: ${state.score}`;
  scenarioTitleEl.textContent = current.title;
  scenarioTextEl.textContent = current.text;

  choicesEl.innerHTML = "";
  current.choices.forEach((choice, choiceIndex) => {
    const button = document.createElement("button");
    button.className = "choice-btn";
    button.textContent = choice.text;
    button.addEventListener("click", () => selectChoice(choiceIndex));
    choicesEl.appendChild(button);
  });
}

function selectChoice(choiceIndex) {
  const current = scenarios[state.index];
  const selected = current.choices[choiceIndex];

  if (selected.correct) {
    state.score += 1;
  }

  state.history.push({
    scenario: current.title,
    theory: current.theory,
    selected: selected.text,
    correct: selected.correct,
  });

  scenarioEl.classList.add("hidden");
  feedbackEl.classList.remove("hidden");

  feedbackTitleEl.textContent = selected.correct
    ? "Good ethical decision"
    : "Needs improvement";
  feedbackTitleEl.className = selected.correct ? "good" : "bad";
  feedbackTextEl.textContent = selected.feedback;
  feedbackTheoryEl.textContent = `Relevant theory: ${current.theory}`;
}

function nextScenario() {
  feedbackEl.classList.add("hidden");
  state.index += 1;

  if (state.index >= scenarios.length) {
    showResults();
    return;
  }

  scenarioEl.classList.remove("hidden");
  renderScenario();
}

function showResults() {
  resultsEl.classList.remove("hidden");

  finalScoreEl.textContent = `You made ${state.score} ethically strong decisions out of ${scenarios.length}.`;

  summaryListEl.innerHTML = "";
  state.history.forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${item.scenario}</strong><br>${item.selected}<br><em>${item.theory}</em> - ${
      item.correct ? "Appropriate choice" : "Consider alternatives"
    }`;
    summaryListEl.appendChild(li);
  });
}

function resetGame() {
  state.index = 0;
  state.score = 0;
  state.history = [];

  feedbackEl.classList.add("hidden");
  resultsEl.classList.add("hidden");
  introEl.classList.remove("hidden");
}
