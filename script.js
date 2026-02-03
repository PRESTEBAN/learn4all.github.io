let selectedAnswers = {
    'ex3-1': -1,
    'ex3-2': -1,
    'ex3-3': -1
};

let totalCorrect = 0;
let totalQuestions = 12;

function showTab(tabName) {
    const sections = document.querySelectorAll('.content-section');
    const buttons = document.querySelectorAll('.tab-btn');
    
    sections.forEach(section => section.classList.remove('active'));
    buttons.forEach(button => button.classList.remove('active'));
    
    document.getElementById(tabName).classList.add('active');
    event.target.closest('.tab-btn').classList.add('active');
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function checkExercise1() {
    const answer1 = document.getElementById('ex1-1').value.toLowerCase().trim();
    const answer2 = document.getElementById('ex1-2').value.toLowerCase().trim();
    
    const result1 = document.getElementById('result1-1');
    const result2 = document.getElementById('result1-2');
    
    let correct = 0;
    
    if (answer1 === 'studied') {
        result1.className = 'result correct show';
        result1.textContent = '✓ Correct! "I studied for the exam yesterday."';
        correct++;
    } else {
        result1.className = 'result incorrect show';
        result1.textContent = '✗ Incorrect. The correct answer is: "I studied for the exam yesterday."';
    }
    
    if (answer2 === 'will study' || answer2 === 'am going to study') {
        result2.className = 'result correct show';
        result2.textContent = '✓ Correct! "I will study for the exam tomorrow." or "I am going to study for the exam tomorrow."';
        correct++;
    } else {
        result2.className = 'result incorrect show';
        result2.textContent = '✗ Incorrect. The correct answer is: "I will study" or "I am going to study"';
    }
    
    return correct;
}

function checkExercise2() {
    const answer1 = document.getElementById('ex2-1').value.toLowerCase().trim();
    const answer2 = document.getElementById('ex2-2').value.toLowerCase().trim();
    const answer3 = document.getElementById('ex2-3').value.toLowerCase().trim();
    
    const result1 = document.getElementById('result2-1');
    const result2 = document.getElementById('result2-2');
    const result3 = document.getElementById('result2-3');
    
    let correct = 0;
    
    if (answer1 === 'she studies every day' || answer1 === 'she studies every day.') {
        result1.className = 'result correct show';
        result1.textContent = '✓ Correct! "She studies every day."';
        correct++;
    } else {
        result1.className = 'result incorrect show';
        result1.textContent = '✗ Incorrect. The correct answer is: "She studies every day."';
    }
    
    if (answer2 === 'i agree with you' || answer2 === 'i agree with you.') {
        result2.className = 'result correct show';
        result2.textContent = '✓ Correct! "I agree with you."';
        correct++;
    } else {
        result2.className = 'result incorrect show';
        result2.textContent = '✗ Incorrect. The correct answer is: "I agree with you."';
    }
    
    if (answer3 === "he doesn't like homework" || answer3 === "he doesn't like homework." || answer3 === "he does not like homework" || answer3 === "he does not like homework.") {
        result3.className = 'result correct show';
        result3.textContent = '✓ Correct! "He doesn\'t like homework."';
        correct++;
    } else {
        result3.className = 'result incorrect show';
        result3.textContent = '✗ Incorrect. The correct answer is: "He doesn\'t like homework."';
    }
    
    return correct;
}

function selectOption(exerciseId, optionIndex) {
    selectedAnswers[exerciseId] = optionIndex;
    
    const options = document.querySelectorAll(`#${exerciseId}-options .option`);
    options.forEach((opt, idx) => {
        opt.classList.remove('selected');
        if (idx === optionIndex) {
            opt.classList.add('selected');
        }
    });
}

function checkExercise3() {
    const correctAnswers = {
        'ex3-1': 1,
        'ex3-2': 1,
        'ex3-3': 1
    };
    
    let correct = 0;
    
    Object.keys(correctAnswers).forEach(exerciseId => {
        const result = document.getElementById(`result${exerciseId.replace('ex', '')}`);
        const options = document.querySelectorAll(`#${exerciseId}-options .option`);
        
        options.forEach((opt, idx) => {
            opt.classList.remove('correct', 'incorrect');
        });
        
        if (selectedAnswers[exerciseId] === correctAnswers[exerciseId]) {
            result.className = 'result correct show';
            result.textContent = '✓ Correct!';
            options[selectedAnswers[exerciseId]].classList.add('correct');
            correct++;
        } else if (selectedAnswers[exerciseId] !== -1) {
            result.className = 'result incorrect show';
            result.textContent = '✗ Incorrect. The correct answer is option ' + String.fromCharCode(97 + correctAnswers[exerciseId]) + ').';
            options[selectedAnswers[exerciseId]].classList.add('incorrect');
            options[correctAnswers[exerciseId]].classList.add('correct');
        } else {
            result.className = 'result incorrect show';
            result.textContent = '✗ Please select an option.';
        }
    });
    
    return correct;
}

function checkExercise4() {
    const answers = {
        'ex4-1': 'went',
        'ex4-2': 'seen',
        'ex4-3': 'did',
        'ex4-4': 'made'
    };
    
    let correct = 0;
    
    Object.keys(answers).forEach(id => {
        const userAnswer = document.getElementById(id).value.toLowerCase().trim();
        const result = document.getElementById(`result${id.replace('ex', '')}`);
        
        if (userAnswer === answers[id]) {
            result.className = 'result correct show';
            result.textContent = '✓ Correct!';
            correct++;
        } else {
            result.className = 'result incorrect show';
            result.textContent = `✗ Incorrect. The correct answer is: "${answers[id]}"`;
        }
    });
    
    totalCorrect = checkExercise1() + checkExercise2() + checkExercise3() + correct;
    
    const scoreDisplay = document.getElementById('totalScore');
    const scoreValue = document.getElementById('scoreValue');
    scoreValue.textContent = totalCorrect;
    scoreDisplay.style.display = 'block';
    scoreDisplay.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    
    return correct;
}