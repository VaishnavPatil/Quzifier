let readlineSync = require("readline-sync");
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

function getCorrectAnswer(userAnswer, correctAnswer)
{
    if(userAnswer === correctAnswer)
    {
        console.log("Correct Answer!");
        score++;
        console.log(`Your Score is ${score}`);
    }
    else
    {
        console.log(`Wrong Answer! The Correct Answer is option '${correctAnswer}'`)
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
showQuestionsAndoptions(dataset);