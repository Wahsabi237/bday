const questions = [
  // --- LEGIT PERSONALITY QUESTIONS FIRST ---
  {
    question: "Your favorite Tatari Treat?",
    options: [
      { label: "Cookie", image: "elements/choices/tatacookieChoice.png" },
      { label: "Glitter Fruit", image: "elements/choices/tataglitterChoice.png" },
      { label: "Shaved Ice", image: "elements/choices/tatashavediceChoice.png" },
      { label: "Tempura Plate", image: "elements/choices/tatatempuraChoice.png" }
    ]
  },
  {
    question: "If you were in the world of Clash of Critters, what will you do?",
    options: [
      { label: "Collect all Critters" },
      { label: "Fight off Zobos" },
      { label: "Play Dress-up with your Favorite Tataris" },
      { label: "Gamble at the Pinball machine" }
    ]
  },
    {
    question: "If you could, would you:",
    options: [
      { label: "Go back in time and redo everything" },
      { label: "Relive your happiest memory" },
      { label: "Walk into a room full of everyone you love" },
      { label: "Correct your biggest mistake" }
    ]
  },
   {
    question: "Your friend is approached by a creep; what do you do?",
    options: [
      { label: "Politely tell the creep to leave my friend alone" },
      { label: "Pull my friend away and swiftly leave" },
      { label: "Threaten the creep to fuck off" },
      { label: "Fuck it. You’ll see me in the headlines tonight." }
    ]
  },
    {
    question: "What does your ideal evening look like?",
    options: [
      { label: "Minecraft", image: "elements/choices/minecraft.jpg" },
      { label: "DST", image: "elements/choices/dontStarve.jpg" },
      { label: "Genshin", image: "elements/choices/genshin.jpg" },
      { label: "Deep Rock Galactic", image: "elements/choices/deepRock.jpg" }
    ]
  },
  {
    question: "What are your allergies?",
    options: [
      { label: "Shrimp", image: "elements/choices/shrimpChoice.jpg" },
      { label: "Crab", image: "elements/choices/crabChoice.jpg" },
      { label: "Peanuts", image: "elements/choices/peanutChoice.jpg" },
      { label: "All of the above" }
    ]
  },
  {
    question: "What is your preferred casual fit?",
    options: [
      { label: "1", image: "elements/choices/fitOne.jpg" },
      { label: "2", image: "elements/choices/fitTwo.jpg" },
      { label: "3", image: "elements/choices/fitThree.png" },
      { label: "4", image: "elements/choices/fitFour.png" }
    ]
  },
  {
    question: "Who's your favourite artist?",
    options: [
      {
        label: "Cup of Joe",
        hoverLabel: "Stray Kids",
        defaultImage: "elements/choices/CupOfJoe.jpg",
        hoverImage: "elements/choices/strayKidsOne.jpg"
      },
      {
        label: "Sabrina Carpenter",
        hoverLabel: "Stray Kids",
        defaultImage: "elements/choices/SabCarpenter.jpg",
        hoverImage: "elements/choices/strayKidsTwo.jpg"
      },
      {
        label: "MICO",
        hoverLabel: "Stray Kids",
        defaultImage: "elements/choices/Mico.jpg",
        hoverImage: "elements/choices/strayKidsThree.jpg"
      },
      {
        label: "Maki",
        hoverLabel: "Stray Kids",
        defaultImage: "elements/choices/maki.jpg",
        hoverImage: "elements/choices/strayKidsFour.jpg"
      }
    ]
  },
  {
    question: "Uh oh! It really is the end of the world in a week. Where are you staying?",
    options: [
      { label: "Home" },
      { label: "Fly abroad and see the world" },
      { label: "Val's house" },
      { label: "Beach each" }
    ]
  },
  {
    question: "If it was the end of the world, what snack would you eat?",
    options: [
      { label: "ICHA fishcakes", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTm7FjN30KULeY4Lk6wpDWMIZJLRpvTArSJVPoz95suLA&s=10" },
      { label: "Potato Corner", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkjZqy-7XowkEt6TJBs5Lndxk3LCzX-rKEpe8z2U00HQ&s=10"},
      { label: "Jabee", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRprF-R-OvXcPeY2jVnG940dJqOPFdvKRTB9VIAmr5_XS-A0UwM5-er2-o&s=10"},
      { label: "Rolypoly", image: "elements/choices/rolypoly.jpg" }
    ]
  },
  {
    question: "What is your favorite Potato Corner flavor?",
    options: [
      { label: "Cheese" },
      { label: "sALTed" },
      { label: "Truffles" },
      { label: "Sour Cream" }
    ]
  },
  {
    question: "Your favorite Deltarune Character?",
    options: [
      { label: "Susie", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSb4LJYMuxYEd8HL-8KSwnoLp6GAHHcjNGiIRt5slVDIg&s"},
      { label: "Ralsei", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSK8QTD29rLhEFWVZiPmc1ha45PP3g8wtURSABf-g6OmQ&s" },
      { label: "Kris", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrvOQWGKpY3kwg9vC2KGDg8hQFsXAn9DeHeIEpPQee8w&s=10" },
      { label: "Berdly", image: "https://static.wikia.nocookie.net/deltarune/images/d/d4/Berdly_face.png/revision/latest/scale-to-width/360?cb=20210928112118" }
    ]
  },

  // --- GETTING CHAOTIC ---
  {
    question: "Who's your favourite person in the Akasha?",
    options: [
      { label: "Val", hoverLabel: "ALL" },
      { label: "Alexa", hoverLabel: "ALL" },
      { label: "Rei", hoverLabel: "ALL" },
      { label: "Peanut", hoverLabel: "ALL" }
    ]
  },
  {
    question: "What future would you vision yourself having?",
    options: [
      { label: "Mining in the caves" },
      { label: "Napping on the desk after big backing" },
      { label: "Lurking in the shadows (assassin)" },
      { label: "Embracing chud life" }
    ]
  },
  {
    question: "If you were an animal, what would you be?",
    options: [
      { label: "Raccoon" },
      { label: "THE Goat" },
      { label: "Goonerbug", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSt-onSLcBHAZOFOmXkF3gKgWtLiLIyCa7Bwvyp85anar4_FP28yoy-J3s&s=10" },
      { label: "Coca", image: "elements/choices/coca.jpg" }
    ]
  },
  {
    question: "Me when Loogie:",
    options: [
      { label: "1", image: "elements/choices/loogieChoiceOne.jpg" },
      { label: "2", image: "elements/choices/loogieChoiceTwo.jpg" },
      { label: "3", image: "elements/choices/loogieChoiceThree.jpg" },
      { label: "4", image: "elements/choices/loogieChoiceFour.jpg" }
    ]
  },
  {
    question: "Favorite Pokemon?",
    options: [
      { label: "Gengar", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2doPJTfWpvQrEhGhFszfM_x7Ym44eNbqNmo5OfGCU-Q&s=10" },
      { label: "Bulbulsaur", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6JwT0GsTrPTITKDZRMxLQmMJs8S8_m0KorvV4jL_9DA&s=10" },
      { label: "Charizard", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRD-qrNCSE2da3XtM30lYmOJxqV1r0n-t6x65SpY-o3Zw&s=10" },
      { label: "Glock 19 Gen 5" }
    ]
  },
  {
    question: "During a battle with your friends, you see Rei struggling and dazed. Would you:",
    options: [
      { label: "Slap him" },
      { label: "Use your dagger (we were never friends)" },
      { label: "Get dazed too (sibling connection DEBUFF)" },
      { label: "Throw it back" }
    ]
  },
  {
    question: "Something smells stinky. First thing that comes to mind?",
    options: [
      { label: "Val" },
      { label: "Alexa" },
      { label: "Rei" },
      { label: "Me (I'm a chud)" }
    ]
  },

  // --- FULL UNHINGED FINALE ---
  {
    question: "For a million dollars + mind wipe for everyone, would you smash:",
    options: [
      { label: "Lee" },
      { label: "Val" },
      { label: "Alexa" },
      { label: "Pass (keep the dignity, lose the million)" }
    ]
  },
  {
    question: "What kind of feet do you wanna eat?",
    options: [
      { label: "Veiny", image: "elements/choices/veinyfeet.jpg", audio: "elements/choices/disgusting.mp3" },
      { label: "Leptospirosis", image: "elements/choices/leptospirosis.jpg", audio: "elements/choices/disgusting.mp3" },
      { label: "Cracked like parm", image: "elements/choices/crackedFeet.jpg", audio: "elements/choices/disgusting.mp3" },
      { label: "Fresh off from work", image: "elements/choices/workboots.jpg", audio: "elements/choices/disgusting.mp3" }
    ]
  },
  {
    question: "True or False: If the person is Blonde, the bulbul is:",
    options: [
      { label: "Black", image: "elements/choices/lebron.jpg" },
      { label: "Golden", audio: "elements/choices/golden.mp3" },
      { label: "Ginger", image: "elements/choices/edsheeran.jpg" },
      { label: "Bald", image: "elements/choices/boyAbunda.jpg" }
    ]
  },
  {
    question: "If Arlecchino was in front of you, what would you do?",
    options: [
      { label: "Spread your cheeks 🫱(‿¤‿)🫲" },
      { label: "Run", vanishOnHover: true },
      { label: "Moan", audio: "elements/choices/cupcakkeAUGH.mp3" },
      { label: "Choices A and C + cream" }
    ]
  }
];

// Single result shown at the end (set `image: ""` if you don't want a picture)
const result = {
  title: "Starlight Tatari",
  image: "elements/RINGTAIL.webp",
  description: "Every choice led you right here—swap in your own title, image, and description whenever you're ready."
};

let index = 0;

const gameScreen = document.getElementById("game-screen");
const endScreen = document.getElementById("end-screen");
const questionText = document.getElementById("question-text");
const choicesEl = document.getElementById("choices");
const statusEl = document.getElementById("status");
const progressPercentEl = document.getElementById("progress-percent");
const progressFillEl = document.getElementById("progress-fill");
const hoverAudio = document.getElementById("hover-audio");

function stopHoverAudio() {
  hoverAudio.pause();
  hoverAudio.currentTime = 0;
}

function startQuiz() {
  index = 0;
  stopHoverAudio();
  endScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");
  loadQuestion();
}

function loadQuestion() {
  stopHoverAudio();
  const q = questions[index];
  const percent = Math.round(((index + 1) / questions.length) * 100);

  statusEl.textContent = `Question ${index + 1} of ${questions.length}`;
  progressPercentEl.textContent = `${percent}%`;
  progressFillEl.style.width = `${percent}%`;

  questionText.textContent = q.question;
  choicesEl.innerHTML = "";

  q.options.slice(0, 4).forEach((opt, i) => {
    const isObj = typeof opt === "object";
    const text = isObj ? opt.label : opt;
    const hoverText = isObj ? opt.hoverLabel : "";
    const defaultImgSrc = isObj ? opt.defaultImage : "";
    const hoverImgSrc = isObj ? (opt.hoverImage || opt.image) : "";
    const audioSrc = isObj ? opt.audio : "";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `choice c${i}`;

    let bgImg = null;
    if (defaultImgSrc || hoverImgSrc) {
      bgImg = document.createElement("img");
      bgImg.className = "choice-bg";
      bgImg.alt = "";

      if (defaultImgSrc) {
        bgImg.src = defaultImgSrc;
        bgImg.classList.add("has-default");
      } else {
        bgImg.src = hoverImgSrc;
      }

      btn.appendChild(bgImg);
    }

    if (isObj && opt.vanishOnHover) {
      btn.addEventListener("mouseenter", () => {
        btn.classList.add("vanished");
      });
    }

    const labelSpan = document.createElement("span");
    labelSpan.className = "choice-label";
    labelSpan.textContent = text;
    btn.appendChild(labelSpan);

    if (hoverText || (defaultImgSrc && hoverImgSrc)) {
      btn.addEventListener("mouseenter", () => {
        if (hoverText) labelSpan.textContent = hoverText;
        if (bgImg && hoverImgSrc) bgImg.src = hoverImgSrc;
      });
      btn.addEventListener("mouseleave", () => {
        if (hoverText) labelSpan.textContent = text;
        if (bgImg) {
          if (defaultImgSrc) {
            bgImg.src = defaultImgSrc;
          } else {
            bgImg.src = hoverImgSrc;
          }
        }
      });
    }

    if (audioSrc) {
      btn.addEventListener("mouseenter", () => {
        hoverAudio.src = audioSrc;
        hoverAudio.play().catch(() => {});
      });
      btn.addEventListener("mouseleave", stopHoverAudio);
    }

    btn.addEventListener("click", () => {
      stopHoverAudio();
      nextStep();
    });

    choicesEl.appendChild(btn);
  });
}

function nextStep() {
  index += 1;
  if (index < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  stopHoverAudio();
  const resultImg = document.getElementById("result-img");

  if (result.image) {
    resultImg.src = result.image;
    resultImg.classList.remove("hidden");
  } else {
    resultImg.classList.add("hidden");
  }

  document.getElementById("result-title").textContent = result.title;
  document.getElementById("result-desc").textContent = result.description;
  gameScreen.classList.add("hidden");
  endScreen.classList.remove("hidden");
}

document.getElementById("restart-btn").addEventListener("click", startQuiz);

startQuiz();
