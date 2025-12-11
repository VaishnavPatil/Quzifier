let readlineSync = require("readline-sync");
let kuler = require("kuler");
let userName = readlineSync.question(kuler("Enter your Name:- ", "#800080"));
let score  = 0;
const dataset = {
  data: [
    {
      question: `let a = {}, b = {}
            console.log(a==b)
            console.log(a===b)`,
      options: {
        a: "false, false",
        b: "true, false",
        c: "false true",
        d: "true, true",
      },
      correctAnswer: "a",
    },
    {
      question: "Object.assign(target, source) creates which type of copy?",
      options: {
        a: "Shallow copy",
        b: "Deep copy",
        c: "Nested Copy",
        d: "Reference Copy",
      },
      correctAnswer: "a",
    },
    {
        question : "Is method chaining ?",
        options :
        {
            a : "Yes",
            b : "No"
        },
        correctAnswer: "b",
    }
  ]
};

const leaderBoard = 
{
    data :[
    {
        name : "Alice",
        score : 3
    },
    {
        name : "Bob",
        score : 2,
    },
    {
        name : "Charlie",
        score : 1,
    }
]
}

function getCorrectAnswer(userAnswer, correctAnswer)
{
    if(userAnswer === correctAnswer)
    {
        console.log(kuler("Correct Answer!", "#00FF00"));
        score++;
        console.log(`Your Score is ${score}`);
    }
    else
    {
        console.log(kuler(`Wrong Answer! The Correct Answer is option '${correctAnswer}'`, "#FF0000"));
    }
}
function showQuestionsAndoptions(dataset)
{
    for(let i=0; i<dataset.data.length; i++)
    {
       console.log(`\nQ${i+1} - ${dataset.data[i].question}\n`);
       for(let key in dataset.data[i].options)
       {
        console.log(`${key} - ${dataset.data[i].options[key]}`)
       }
       let userAnswer = readlineSync.question("Enter Your Answer:- ").toLowerCase();
       getCorrectAnswer(userAnswer, dataset.data[i].correctAnswer)
    }
}
function HighScore(leaderBoard)
{
    leaderBoard.data.push({name : userName, score : score});
    console.log(leaderBoard);
    let sortedList = leaderBoard.data.sort((a, b)=> b.score - a.score)
    console.log("Check your position on leaderboard");
    //console.log(sortedList);
    for(let leader of sortedList)
    {
        console.log(`${leader.name} - Score:- ${leader.score}`);
    }
}
showQuestionsAndoptions(dataset);
HighScore(leaderBoard);