

const quizData = [

    {
        question: "1. What does HTML stand for?",
        a: "Hyper Text Markup Language",
        b: "High Text Machine Language",
        c: "Hyper Transfer Markup Language",
        d: "Hyperlink and Text Markup Language",
        correct: "a",
    },
    {
        question: "2. Which HTML tag is used to create a hyperlink?",
        a: "<a>",
        b: "<href>",
        c: "<link>",
        d: "<img>",
        correct: "a",
    },
    {
        question: "3. Which CSS property is used to change text color?",
        a: "font-color",
        b: "background-color",
        c: "color",
        d: "text-color",
        correct: "c",
    },
    {
        question: "4. Which JavaScript keyword is used to declare a variable?",
        a: "var",
        b: "let",
        c: "const",
        d: "variable",
        correct: "a",
    },
    {
        question: "5. Which CSS property is used to make a webpage responsive?",
        a: "position",
        b: "display",
        c: "media queries",
        d: "float",
        correct: "c",
    },
    {
        question: "6. What does CSS stand for?",
        a: "Computer Style Sheets",
        b: "Creative Style Sheets",
        c: "Colorful Style Sheets",
        d: "Cascading Style Sheets",
        correct: "d",
    },
    {
        question: "7. Which JavaScript method is used to print something in the browser console?",
        a: "console.log()",
        b: "document.write()",
        c: "alert()",
        d: "prompt()",
        correct: "a",
    },
    {
        question: "8. Which HTML element is used to insert an image?",
        a: "<img>",
        b: "<image>",
        c: "<picture>",
        d: "<src>",
        correct: "a",
    },
    {
        question: "9. Which CSS property controls the space outside an element?",
        a: "margin",
        b: "padding",
        c: "border",
        d: "outline",
        correct: "a",
    },
    {
        question: "10. Which JavaScript operator is used for strict equality?",
        a: "===",
        b: "==",
        c: "!=",
        d: "!==",
        correct: "a",
    },

];

const quiz = document.getElementById('quiz')
const answerEls = document.querySelectorAll('.answer')
const questionEl = document.getElementById('question')
const a_text = document.getElementById('a_text')
const b_text = document.getElementById('b_text')
const c_text = document.getElementById('c_text')
const d_text = document.getElementById('d_text')
const submitBtn = document.getElementById('submit')

let currentQuiz = 0
let score = 0

loadQuiz()

function loadQuiz() {
    deselectAnswers()

    const currentQuizData = quizData[currentQuiz]

    questionEl.innerText = currentQuizData.question
    a_text.innerText = currentQuizData.a
    b_text.innerText = currentQuizData.b
    c_text.innerText = currentQuizData.c
    d_text.innerText = currentQuizData.d
}

function deselectAnswers() {
    answerEls.forEach(answerEl => answerEl.checked = false)
}

function getSelected() {
    let answer

    answerEls.forEach(answerEl => {
        if (answerEl.checked) {
            answer = answerEl.id
        }
    })

    return answer
}

submitBtn.addEventListener('click', () => {
    const answer = getSelected()

    if (answer) {
        if (answer === quizData[currentQuiz].correct) {
            score++
        }

        currentQuiz++

        if (currentQuiz < quizData.length) {
            loadQuiz()
        } else {
            quiz.innerHTML = `
                <h2 class="box" >You answered ${score}/${quizData.length} questions correctly</h2>

                <button class="btn" onclick="location.reload()">Reload</button>
            `
        }
    }
})