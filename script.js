const quizData = [
  // Level 1: Sports
  [
    {q:"Who won the 2023 Cricket World Cup?", a:["India","Australia","England","New Zealand"], correct:2, hint:"They are called the Three Lions."},
    {q:"Who has won the most Grand Slam tennis titles?", a:["Roger Federer","Rafael Nadal","Novak Djokovic","Pete Sampras"], correct:2, hint:"He is Serbian."},
    {q:"Which country has the most FIFA World Cup wins?", a:["Germany","Brazil","Italy","Argentina"], correct:1, hint:"They are five-time winners and wear yellow kits."},
    {q:"Who holds the NBA's all-time scoring record?", a:["LeBron James","Michael Jordan","Kareem Abdul-Jabbar","Kobe Bryant"], correct:2, hint:"He played with skyhook."},
    {q:"Who won the men's 100m gold at Tokyo 2020 Olympics?", a:["Yohan Blake","Justin Gatlin","Lamont Marcell Jacobs","Usain Bolt"], correct:2, hint:"He is Italian."},
    {q:"Which IPL team has the most titles?", a:["Chennai Super Kings","Mumbai Indians","Kolkata Knight Riders","Royal Challengers Bangalore"], correct:1, hint:"They wear blue and gold."},
    {q:"Which country hosts the Wimbledon tennis?", a:["USA","Australia","England","France"], correct:2, hint:"Held on grass courts."},
    {q:"Who won the UEFA Euro 2024?", a:["France","Spain","Germany","Italy"], correct:0, hint:"They are nicknamed Les Bleus."},
    {q:"Cassius Clay later became known as?", a:["Mike Tyson","Muhammad Ali","Floyd Mayweather","Canelo Alvarez"], correct:1, hint:"He said, 'I am the greatest!'"},
    {q:"Which country hosted the 2022 FIFA World Cup?", a:["Russia","Brazil","Qatar","Germany"], correct:2, hint:"A Middle Eastern nation."}
  ],
  // Level 2: Mythology
  [
    {q:"Who is the Hindu god of destruction?", a:["Brahma","Vishnu","Shiva","Indra"], correct:2, hint:"He has a trident and third eye."},
    {q:"Zeus is the king god of which pantheon?", a:["Norse","Greek","Roman","Egyptian"], correct:1, hint:"He wields thunderbolts."},
    {q:"Thor is the Norse god of what?", a:["War","Thunder","Sun","Sea"], correct:1, hint:"He uses a hammer named Mjölnir."},
    {q:"Who descended to the underworld to retrieve his wife Orpheus?", a:["Hercules","Perseus","Orpheus","Odysseus"], correct:2, hint:"He played beautiful music."},
    {q:"Ra is the sun god of which civilization?", a:["Mayan","Greek","Egyptian","Norse"], correct:2, hint:"He has the head of a falcon."},
    {q:"Pandora opened a box releasing?", a:["Evils","Hope","Death","Flood"], correct:0, hint:"She brought misfortune to mankind."},
    {q:"Loki is the trickster god in which myth?", a:["Greek","Roman","Norse","Celtic"], correct:2, hint:"He’s the father of Fenrir the wolf."},
    {q:"Krishna is an avatar of which god?", a:["Shiva","Vishnu","Brahma","Ganesha"], correct:1, hint:"One of the Hindu Trimurti."},
    {q:"Which Roman goddess was born from the sea foam?", a:["Venus","Minerva","Diana","Juno"], correct:0, hint:"She's associated with love."},
    {q:"Ravana is the demon king in which epic?", a:["Mahabharata","Ramayana","Puranas","Vedas"], correct:1, hint:"He kidnaps Sita."}
  ],
  // Level 3: Bollywood
  [
    {q:"Who directed '3 Idiots'?", a:["Karan Johar","Rajkumar Hirani","Imtiaz Ali","Farhan Akhtar"], correct:1, hint:"His surname starts with 'Hir'."},
    {q:"Lead actor in 'Dangal'?", a:["Salman Khan","Aamir Khan","Shah Rukh Khan","Akshay Kumar"], correct:1, hint:"He played a wrestler."},
    {q:"'Baahubali' was directed by?", a:["S.S. Rajamouli","Rohit Shetty","Anurag Kashyap","Zoya Akhtar"], correct:0, hint:"Also directed 'RRR'."},
    {q:"Kangana Ranaut played the lead in 'Queen' as?", a:["Rani","Tara","Maya","Pooja"], correct:0, hint:"The title is the English word for a female monarch."},
    {q:"The film 'Chak De! India' revolves around which sport?", a:["Cricket","Hockey","Football","Kabaddi"], correct:1, hint:"The national game of India."},
    {q:"Amitabh Bachchan's debut was in which film?", a:["Zanjeer","Sholay","Don","Guide"], correct:0, hint:"His character was 'Inspector Vijay'."},
    {q:"Ranbir Kapoor portrayed who in 'Sanju'?", a:["Salman Khan","Dilip Kumar","Sanju","Manish"], correct:2, hint:"Biopic of actor Sanjay Dutt."},
    {q:"Deepika Padukone debuted in?", a:["Om Shanti Om","Piku","Cocktail","Padmaavat"], correct:0, hint:"She starred opposite Shah Rukh Khan."},
    {q:"Who sang 'Kalank' (title track)?", a:["Arijit Singh","Armaan Malik","Shreya Ghoshal","Sonu Nigam"], correct:1, hint:"Young playback singer, son of Daboo Malik."},
    {q:"First Indian film to win Best Foreign at Oscars?", a:["Lagaan","Slumdog Millionaire","Devdas","Dangal"], correct:1, hint:"Danny Boyle directed it."}
  ],
  // Level 4: General Science
  [
    {q:"What is the approximate speed of light (m/s)?", a:["3×10^6","3×10^7","3×10^8","3×10^9"], correct:2, hint:"About 300,000 km/s."},
    {q:"What is the chemical formula for water?", a:["H2O","CO2","O2","H2"], correct:0, hint:"Two hydrogen, one oxygen."},
    {q:"SI unit of force?", a:["Joule","Pascal","Newton","Watt"], correct:2, hint:"Named after Isaac."},
    {q:"Which planet has prominent rings?", a:["Mars","Venus","Saturn","Mercury"], correct:2, hint:"Known for its beauty."},
    {q:"Human cells contain?", a:["Virus","Organelle","Neuron","Antibody"], correct:1, hint:"They have mitochondria."},
    {q:"Acceleration due to gravity on Earth?", a:["9.8 m/s²","9.8 km/s²","9.8 kg","9.8 N"], correct:0, hint:"Near 10."},
    {q:"Light splits through a prism due to?", a:["Diffraction","Reflection","Refraction","Interference"], correct:2, hint:"Bends light."},
    {q:"DNA stands for?", a:["Deoxyribo Nuc Acid","Deoxy Nucleic Acid","Deoxyribonucleic Acid","Di Nuc Acid"], correct:2, hint:"Longest phrase."},
    {q:"Force attracting masses is called?", a:["Gravity","Friction","Magnetism","Tension"], correct:0, hint:"Keeps us grounded."},
    {q:"Electron has what charge?", a:["Positive","Neutral","Negative","Variable"], correct:2, hint:"Opposite of proton."}
  ],
  // Level 5: General Knowledge
  [
    {q:"Capital of Australia?", a:["Canberra","Sydney","Melbourne","Brisbane"], correct:0, hint:"Not the largest city."},
    {q:"Where were the 2020 Summer Olympics held?", a:["Tokyo","Beijing","Rio","London"], correct:0, hint:"Held in Japan."},
    {q:"In which year was the UN founded?", a:["1945","1919","1939","1950"], correct:0, hint:"After World War II."},
    {q:"What is the largest ocean on Earth?", a:["Atlantic","Pacific","Indian","Arctic"], correct:1, hint:"Named for peace."},
    {q:"What is the currency of Japan?", a:["Yuan","Yen","Won","Dollar"], correct:1, hint:"The 'Y' currency."},
    {q:"Which is the longest river?", a:["Nile","Amazon","Yangtze","Mississippi"], correct:0, hint:"Flows north in Africa."},
    {q:"Mount Everest lies between Nepal and which country?", a:["India","China","Bhutan","Pakistan"], correct:1, hint:"Above Tibet region."},
    {q:"Who wrote 'Hamlet'?", a:["Dante","Shakespeare","Cervantes","Goethe"], correct:1, hint:"English Bard."},
    {q:"We breathe in primarily which gas?", a:["CO2","O2","N2","H2O"], correct:1, hint:"Essential for life."},
    {q:"World’s highest mountain?", a:["K2","Everest","Kangchenjunga","Lhotse"], correct:1, hint:"Also called Sagarmatha."}
  ]
];

let level=1, qIndex=0, correctCount=0, timer, timeLeft=15;
const levelEl = document.getElementById('level'),
      qNumEl  = document.getElementById('qNum'),
      timerEl = document.getElementById('timer'),
      questionEl = document.getElementById('question'),
      optionsEl  = document.getElementById('options'),
      nextBtn    = document.getElementById('nextBtn'),
      hintBtn    = document.getElementById('hintBtn'),
      hintText   = document.getElementById('hintText'),
      quiz       = document.getElementById('quiz');

function startTimer(){
  clearInterval(timer);
  timeLeft = 15;
  timerEl.innerText = timeLeft;
  timer = setInterval(()=>{
    timeLeft--;
    timerEl.innerText = timeLeft;
    if(timeLeft <= 0){
      clearInterval(timer);
      selectAnswer(-1);
    }
  },1000);
}

function loadQuestion(){
  const cur = quizData[level-1][qIndex];
  levelEl.innerText = level;
  qNumEl.innerText = qIndex+1;
  questionEl.innerText = cur.q;
  optionsEl.innerHTML = "";
  cur.a.forEach((opt,i)=>{
    const btn = document.createElement('button');
    btn.innerText = opt;
    btn.onclick = () => selectAnswer(i);
    optionsEl.appendChild(btn);
  });
  hintText.style.display = "none";
  hintBtn.disabled = false;
  nextBtn.style.display = "none";
  startTimer();
}

function selectAnswer(selected){
  clearInterval(timer);
  const cur = quizData[level-1][qIndex];
  Array.from(optionsEl.children).forEach((btn,i)=>{
    btn.disabled = true;
    if(i === cur.correct) btn.classList.add('correct');
    else if(i === selected) btn.classList.add('wrong');
  });
  if(selected === cur.correct) correctCount++;
  nextBtn.style.display = "inline-block";
}

hintBtn.onclick = () => {
  const hint = quizData[level-1][qIndex].hint;
  hintText.innerText = hint;
  hintText.style.display = "block";
  hintBtn.disabled = true;
}

nextBtn.onclick = () => {
  qIndex++;
  if(qIndex < 10){
    loadQuestion();
  } else {
    if(correctCount === 10){
      if(level < 5){
        level++; qIndex=0; correctCount=0;
        loadQuestion();
      } else {
        showScoreboard();
      }
    } else {
      showScoreboard();
    }
  }
}

function showScoreboard(){
  quiz.innerHTML = `
    <div class="scoreboard">
      <h2>🏆 Quiz Finished!</h2>
      <p>Level Reached: ${level}</p>
      <p>Correct Answers This Level: ${correctCount}/10</p>
      <button onclick="location.reload()">Play Again</button>
    </div>`;
}

loadQuestion();
