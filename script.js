let username="";
let currentDomain="";
let currentQuestion=0;
let score=0;
let selected=null;
let timer;
let timeLeft=10;
let answers=[];

// Load leaderboard from localStorage
let leaderboard = JSON.parse(localStorage.getItem("quizLeaderboard")) || [];

const quizData={
java:[
{question:"What is extension used for Java files?",options:[".js",".java",".class",".py"],answer:1},
{question:"Which keyword is used to inherit a class?",options:["this","super","extends","implements"],answer:2},
{question:"JVM stands for?",options:["Java Virtual Machine","Java Variable Method","Joint VM","None"],answer:0},
{question:"Which is not primitive type?",options:["int","float","String","boolean"],answer:2},
{question:"Main method return type?",options:["int","void","String","float"],answer:1},
{question:"Package keyword is used for?",options:["Importing","Grouping classes","Loop","Condition"],answer:1},
{question:"Java supports?",options:["OOP","Procedural","Functional","None"],answer:0},
{question:"Array index starts from?",options:["0","1","-1","2"],answer:0},
{question:"Which loop exists?",options:["for","while","do-while","All"],answer:3},
{question:"Exception handling uses?",options:["try-catch","if","loop","switch"],answer:0},
{question:"Java is?",options:["Compiled","Interpreted","Both","None"],answer:2},
{question:"String is?",options:["Primitive","Class","Interface","Package"],answer:1},
{question:"Wrapper class of int?",options:["Integer","Float","Double","Boolean"],answer:0},
{question:"Which symbol ends statement?",options:[";","{}",":","."],answer:0},
{question:"Which keyword creates object?",options:["new","create","make","object"],answer:0}
],
python:[
{question:"Python file extension?",options:[".py",".java",".js",".txt"],answer:0},
{question:"Which keyword defines function?",options:["func","define","def","function"],answer:2},
{question:"List is?",options:["Mutable","Immutable","None","Both"],answer:0},
{question:"Tuple is?",options:["Mutable","Immutable","None","Both"],answer:1},
{question:"Indentation is?",options:["Optional","Mandatory","Ignored","None"],answer:1},
{question:"Which is dictionary symbol?",options:["[]","()","{}","<>"],answer:2},
{question:"len() does?",options:["Length","Print","Input","Convert"],answer:0},
{question:"Python supports?",options:["OOP","Functional","Procedural","All"],answer:3},
{question:"Which is comment?",options:["//","#","/*","--"],answer:1},
{question:"Which converts to int?",options:["int()","str()","float()","len()"],answer:0},
{question:"Range returns?",options:["List","Tuple","Object","String"],answer:2},
{question:"Which is boolean?",options:["True","Yes","1","None"],answer:0},
{question:"Input function?",options:["read()","input()","scan()","get()"],answer:1},
{question:"Which library for math?",options:["math","random","sys","os"],answer:0},
{question:"Python is?",options:["Compiled","Interpreted","Both","None"],answer:1}
],
fullstack:[
{question:"HTML stands for?",options:["Hyper Text Markup Language","High Text Machine","None","Home Tool"],answer:0},
{question:"CSS used for?",options:["Logic","Styling","Database","Backend"],answer:1},
{question:"JS is?",options:["Backend","Frontend","Both","None"],answer:2},
{question:"React is?",options:["Library","Language","Database","Server"],answer:0},
{question:"Node.js runs on?",options:["Browser","Server","Database","None"],answer:1},
{question:"HTTP stands for?",options:["HyperText Transfer Protocol","High Transfer","None","Host Tool"],answer:0},
{question:"API means?",options:["Application Programming Interface","App Program","None","All"],answer:0},
{question:"SQL used for?",options:["Styling","Database","Loop","Condition"],answer:1},
{question:"Bootstrap is?",options:["Framework","Language","DB","Server"],answer:0},
{question:"Git is?",options:["Version Control","DB","Server","API"],answer:0},
{question:"JSON stands for?",options:["JavaScript Object Notation","None","Java Syntax","Object Note"],answer:0},
{question:"DOM means?",options:["Document Object Model","None","Data Object","Domain"],answer:0},
{question:"Express is?",options:["Framework","DB","Language","API"],answer:0},
{question:"MongoDB is?",options:["SQL","NoSQL","Frontend","API"],answer:1},
{question:"Which is frontend?",options:["HTML","CSS","JS","All"],answer:3}
]
};

function login(){
username=document.getElementById("username").value;
if(username===""){alert("Enter username");return;}
document.getElementById("loginPage").classList.add("hidden");
document.getElementById("instructionPage").classList.remove("hidden");
}

function startSelection(){
document.getElementById("instructionPage").classList.add("hidden");
document.getElementById("domainPage").classList.remove("hidden");
}

function startQuiz(){
currentDomain=document.getElementById("domain").value;
currentQuestion=0;
score=0;
answers=[];
document.getElementById("domainPage").classList.add("hidden");
document.getElementById("quizPage").classList.remove("hidden");
loadQuestion();
}

function loadQuestion(){
let q=quizData[currentDomain][currentQuestion];
document.getElementById("question").innerText=(currentQuestion+1)+". "+q.question;

let optionsHTML="";
q.options.forEach((opt,i)=>{
optionsHTML+=`<div class="option" onclick="selectOption(${i},this)">${opt}</div>`;
});
document.getElementById("options").innerHTML=optionsHTML;
selected=null;
startTimer();
}

function selectOption(i,el){
selected=i;
document.querySelectorAll(".option").forEach(o=>o.classList.remove("selected"));
el.classList.add("selected");
}

function startTimer(){
timeLeft=10;
document.getElementById("timer").innerText="Time Left: "+timeLeft+" sec";
clearInterval(timer);
timer=setInterval(()=>{
timeLeft--;
document.getElementById("timer").innerText="Time Left: "+timeLeft+" sec";
if(timeLeft===0){
clearInterval(timer);
submitAnswer();
}
},1000);
}

function submitAnswer(){
clearInterval(timer);
let q=quizData[currentDomain][currentQuestion];

answers.push({
question:q.question,
your:selected!==null?q.options[selected]:"Not Answered",
correct:q.options[q.answer]
});

if(selected===q.answer) score++;

currentQuestion++;
if(currentQuestion<15) loadQuestion();
else showResult();
}

function showResult(){
document.getElementById("quizPage").classList.add("hidden");
document.getElementById("resultPage").classList.remove("hidden");
document.getElementById("score").innerText="Score: "+score+" / 15";

let reviewHTML="";
answers.forEach((a,i)=>{
reviewHTML+=`<div class="review">
<b>Q${i+1}:</b> ${a.question}<br>
Your Answer: ${a.your}<br>
Correct Answer: ${a.correct}
</div>`;
});
document.getElementById("review").innerHTML=reviewHTML;

leaderboard.push({name:username,score:score,domain:currentDomain});
leaderboard.sort((a,b)=>b.score-a.score);

localStorage.setItem("quizLeaderboard",JSON.stringify(leaderboard));

displayLeaderboard();
}

function displayLeaderboard(){
let lbHTML="";
leaderboard.forEach((l,i)=>{
lbHTML+=`${i+1}. ${l.name} (${l.domain}) - ${l.score}/15<br>`;
});
document.getElementById("leaderboard").innerHTML=lbHTML;
}

// Show leaderboard when page loads
window.onload=function(){
displayLeaderboard();
}