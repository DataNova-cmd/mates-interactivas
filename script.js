// Variables globales para los juegos
let triviaQuestions = [];
let currentTriviaQuestion = 0;
let triviaScore = 0;
let triviaAnswered = false;

let speedGameActive = false;
let speedTimer = null;
let speedTimeLeft = 0;
let speedCorrect = 0;
let speedWrong = 0;
let currentSpeedOperation = {};

let tfQuestions = [];
let currentTFQuestion = 0;
let tfCorrect = 0;
let tfWrong = 0;

let pasapalabraQuestions = [];
let currentPPLetter = 0;
let ppCorrect = 0;

let completeQuestions = [];
let currentCompleteQuestion = 0;
let completeCorrect = 0;
let completeWrong = 0;



// Función para scroll suave
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Variables para navegación de juegos
let currentGame = null;

// Inicialización cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    // Página lista
});

// Función para mostrar/ocultar contenido de aprender
function toggleLearnContent() {
    const content = document.getElementById('learn-content');
    const button = document.querySelector('.learn-toggle-btn');
    
    if (content.classList.contains('learn-content-hidden')) {
        content.classList.remove('learn-content-hidden');
        content.classList.add('learn-content-visible');
        button.innerHTML = '<i class="fas fa-book"></i> Ocultar contenido';
    } else {
        content.classList.remove('learn-content-visible');
        content.classList.add('learn-content-hidden');
        button.innerHTML = '<i class="fas fa-book-open"></i> Aprender matemáticas';
    }
}

// Función para mostrar un juego específico
function showGame(gameType) {
    // Ocultar menú de juegos
    document.querySelector('.games-menu').style.display = 'none';
    
    // Mostrar contenedor de juego
    document.getElementById('game-container').style.display = 'block';
    
    // Ocultar todas las vistas de juegos
    document.querySelectorAll('.game-view').forEach(view => {
        view.classList.remove('active');
    });
    
    // Mostrar la vista del juego seleccionado
    document.getElementById(gameType + '-game-view').classList.add('active');
    
    // Inicializar el juego automáticamente
    currentGame = gameType;
    initializeGame(gameType);
}

// Función para volver al menú de juegos
function backToGamesMenu() {
    // Mostrar menú de juegos
    document.querySelector('.games-menu').style.display = 'block';
    
    // Ocultar contenedor de juego
    document.getElementById('game-container').style.display = 'none';
    
    // Limpiar juego actual
    currentGame = null;
}

// Función para inicializar un juego específico
function initializeGame(gameType) {
    switch(gameType) {
        case 'trivia':
            initializeTriviaGame();
            break;
        case 'speed':
            initializeSpeedGame();
            break;
        case 'truefalse':
            initializeTrueFalseGame();
            break;
        case 'pasapalabra':
            initializePasapalabraGame();
            break;
        case 'complete':
            initializeCompleteGame();
            break;

    }
}

// JUEGO 1: TRIVIA MATEMÁTICA
function initializeTriviaGame() {
    triviaQuestions = generateTriviaQuestions();
    currentTriviaQuestion = 0;
    triviaScore = 0;
    triviaAnswered = false;
    showTriviaQuestion();
}

function generateTriviaQuestions() {
    const questions = [
        // Números enteros
        { question: "¿Cuál es el resultado de (-5) + 8?", options: ["3", "-3", "13", "-13"], correct: 0 },
        { question: "¿Cuánto es 15 - (-7)?", options: ["8", "22", "-8", "-22"], correct: 1 },
        { question: "¿Cuál es el opuesto de -12?", options: ["-12", "12", "0", "1/12"], correct: 1 },
        { question: "¿Cuánto es (-3) × (-4)?", options: ["-12", "12", "-7", "7"], correct: 1 },
        { question: "¿Cuánto es (-20) ÷ 4?", options: ["5", "-5", "16", "-16"], correct: 1 },
        
        // Operaciones con números grandes
        { question: "¿Cuánto es 125 × 8?", options: ["1000", "1100", "900", "800"], correct: 0 },
        { question: "¿Cuánto es 144 ÷ 12?", options: ["11", "12", "13", "14"], correct: 1 },
        { question: "¿Cuánto es 256 + 189?", options: ["445", "435", "455", "425"], correct: 0 },
        { question: "¿Cuánto es 500 - 237?", options: ["263", "273", "253", "283"], correct: 0 },
        
        // Potencias
        { question: "¿Cuánto es 5²?", options: ["10", "25", "15", "20"], correct: 1 },
        { question: "¿Cuánto es 2⁴?", options: ["8", "16", "12", "6"], correct: 1 },
        { question: "¿Cuánto es 10³?", options: ["30", "100", "1000", "300"], correct: 2 },
        { question: "¿Cuánto es 3³?", options: ["9", "27", "18", "12"], correct: 1 },
        { question: "¿Cuánto es 6²?", options: ["12", "18", "36", "24"], correct: 2 },
        
        // Múltiplos y divisores
        { question: "¿Cuál es un múltiplo de 7?", options: ["15", "21", "18", "25"], correct: 1 },
        { question: "¿Cuál es un divisor de 24?", options: ["5", "7", "8", "9"], correct: 2 },
        { question: "¿Cuántos divisores tiene el número 12?", options: ["4", "5", "6", "7"], correct: 2 },
        { question: "¿Cuál es el mínimo común múltiplo de 4 y 6?", options: ["10", "12", "18", "24"], correct: 1 },
        
        // Fracciones nivel 1º ESO
        { question: "¿Cuál es la fracción equivalente a 2/4?", options: ["1/2", "3/6", "4/8", "Todas"], correct: 3 },
        { question: "¿Cuánto es 3/5 + 1/5?", options: ["4/10", "4/5", "3/10", "2/5"], correct: 1 },
        { question: "¿Cuánto es 7/8 - 3/8?", options: ["4/8", "1/2", "4/16", "10/8"], correct: 1 },
        { question: "¿Qué fracción es mayor: 3/4 o 5/6?", options: ["3/4", "5/6", "Son iguales", "No se puede saber"], correct: 1 },
        { question: "¿Cuánto es 2/3 de 15?", options: ["5", "10", "12", "9"], correct: 1 },
        
        // Prioridad de operaciones
        { question: "¿Cuánto es 2 + 3 × 4?", options: ["20", "14", "11", "24"], correct: 1 },
        { question: "¿Cuánto es (5 + 3) × 2?", options: ["11", "13", "16", "10"], correct: 2 },
        { question: "¿Cuánto es 20 - 4 × 3?", options: ["48", "8", "12", "17"], correct: 1 },
        { question: "¿Cuánto es 15 ÷ 3 + 2?", options: ["7", "3", "5", "17"], correct: 0 },
        { question: "¿Cuánto es 2³ + 4 × 3?", options: ["20", "36", "14", "24"], correct: 0 },
        
        // Problemas aplicados
        { question: "Si 3/4 de una clase son 21 alumnos, ¿cuántos alumnos hay en total?", options: ["24", "28", "30", "32"], correct: 1 },
        { question: "Un número multiplicado por 7 da 91. ¿Cuál es ese número?", options: ["12", "13", "14", "15"], correct: 1 },
        { question: "¿Cuál es el área de un cuadrado de lado 9 cm?", options: ["36 cm²", "81 cm²", "18 cm²", "72 cm²"], correct: 1 },
        { question: "Si tengo -5€ y gano 12€, ¿cuánto dinero tengo?", options: ["7€", "-7€", "17€", "-17€"], correct: 0 }
    ];
    
    // Mezclar preguntas
    return shuffleArray(questions).slice(0, 100);
}

function showTriviaQuestion() {
    if (currentTriviaQuestion >= triviaQuestions.length) {
        showTriviaResults();
        return;
    }
    
    const question = triviaQuestions[currentTriviaQuestion];
    document.getElementById('trivia-progress').textContent = `Pregunta ${currentTriviaQuestion + 1} de ${triviaQuestions.length}`;
    document.getElementById('trivia-question').textContent = question.question;
    
    const optionsContainer = document.getElementById('trivia-options');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.textContent = option;
        button.onclick = () => selectTriviaOption(index);
        optionsContainer.appendChild(button);
    });
    
    triviaAnswered = false;
}

function selectTriviaOption(selectedIndex) {
    if (triviaAnswered) return;
    
    triviaAnswered = true;
    const question = triviaQuestions[currentTriviaQuestion];
    const buttons = document.querySelectorAll('#trivia-options .option-btn');
    
    buttons.forEach((button, index) => {
        if (index === question.correct) {
            button.classList.add('correct');
        } else if (index === selectedIndex && index !== question.correct) {
            button.classList.add('incorrect');
        }
        button.disabled = true;
    });
    
    if (selectedIndex === question.correct) {
        triviaScore++;
        document.getElementById('trivia-score').textContent = triviaScore;
    }
    
    setTimeout(() => {
        currentTriviaQuestion++;
        showTriviaQuestion();
    }, 1500);
}

function showTriviaResults() {
    const percentage = Math.round((triviaScore / triviaQuestions.length) * 100);
    document.getElementById('trivia-question').textContent = `¡Completado! Has acertado ${triviaScore} de ${triviaQuestions.length} preguntas (${percentage}%)`;
    document.getElementById('trivia-options').innerHTML = '<button class="option-btn" onclick="initializeTriviaGame()">Jugar de nuevo</button>';
}

// JUEGO 2: CÁLCULO RÁPIDO
function initializeSpeedGame() {
    speedCorrect = 0;
    speedWrong = 0;
    updateSpeedScore();
    generateSpeedOperation();
    
    // Event listener para Enter
    document.getElementById('speed-answer').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            checkSpeedAnswer();
        }
    });
}

function startSpeedGame(seconds) {
    // Actualizar botones activos
    document.querySelectorAll('.time-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    if (speedTimer) {
        clearInterval(speedTimer);
    }
    
    if (seconds > 0) {
        speedTimeLeft = seconds;
        document.getElementById('speed-timer').style.display = 'block';
        updateTimer();
        
        speedTimer = setInterval(() => {
            speedTimeLeft--;
            updateTimer();
            
            if (speedTimeLeft <= 0) {
                endSpeedGame();
            }
        }, 1000);
    } else {
        document.getElementById('speed-timer').style.display = 'none';
        speedGameActive = true;
    }
    
    speedGameActive = true;
    speedCorrect = 0;
    speedWrong = 0;
    updateSpeedScore();
    generateSpeedOperation();
}

function updateTimer() {
    const minutes = Math.floor(speedTimeLeft / 60);
    const seconds = speedTimeLeft % 60;
    document.getElementById('time-left').textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

function generateSpeedOperation() {
    const operations = ['+', '-', '×', '÷'];
    const operation = operations[Math.floor(Math.random() * operations.length)];
    let num1, num2, result;
    
    switch(operation) {
        case '+':
            num1 = Math.floor(Math.random() * 50) + 1;
            num2 = Math.floor(Math.random() * 50) + 1;
            result = num1 + num2;
            break;
        case '-':
            num1 = Math.floor(Math.random() * 50) + 20;
            num2 = Math.floor(Math.random() * num1);
            result = num1 - num2;
            break;
        case '×':
            num1 = Math.floor(Math.random() * 12) + 1;
            num2 = Math.floor(Math.random() * 12) + 1;
            result = num1 * num2;
            break;
        case '÷':
            result = Math.floor(Math.random() * 12) + 1;
            num2 = Math.floor(Math.random() * 12) + 1;
            num1 = result * num2;
            break;
    }
    
    currentSpeedOperation = { num1, num2, operation, result };
    document.getElementById('speed-operation').textContent = `${num1} ${operation} ${num2} = ?`;
    document.getElementById('speed-answer').value = '';
    document.getElementById('speed-answer').focus();
}

function checkSpeedAnswer() {
    if (!speedGameActive) return;
    
    const userAnswer = parseInt(document.getElementById('speed-answer').value.trim());
    
    if (isNaN(userAnswer)) return;
    
    if (userAnswer === currentSpeedOperation.result) {
        speedCorrect++;
    } else {
        speedWrong++;
    }
    
    updateSpeedScore();
    generateSpeedOperation();
}

function updateSpeedScore() {
    document.getElementById('speed-correct').textContent = speedCorrect;
    document.getElementById('speed-wrong').textContent = speedWrong;
}

function endSpeedGame() {
    speedGameActive = false;
    clearInterval(speedTimer);
    document.getElementById('speed-operation').textContent = `¡Tiempo terminado! Correctas: ${speedCorrect}, Incorrectas: ${speedWrong}`;
    document.getElementById('speed-answer').disabled = true;
    
    setTimeout(() => {
        document.getElementById('speed-answer').disabled = false;
        initializeSpeedGame();
    }, 3000);
}

// JUEGO 3: VERDADERO O FALSO
function initializeTrueFalseGame() {
    tfQuestions = generateTrueFalseQuestions();
    currentTFQuestion = 0;
    tfCorrect = 0;
    tfWrong = 0;
    updateTFScore();
    showTFQuestion();
}

function generateTrueFalseQuestions() {
    const questions = [
        { statement: "5 × 6 = 30", answer: true },
        { statement: "8 + 7 = 16", answer: false },
        { statement: "20 ÷ 4 = 5", answer: true },
        { statement: "15 - 8 = 6", answer: false },
        { statement: "3 × 9 = 27", answer: true },
        { statement: "50% es lo mismo que 1/2", answer: true },
        { statement: "1/4 es mayor que 1/3", answer: false },
        { statement: "0,5 = 1/2", answer: true },
        { statement: "25% de 100 es 20", answer: false },
        { statement: "12 × 12 = 144", answer: true },
        { statement: "100 - 37 = 63", answer: true },
        { statement: "7 × 8 = 54", answer: false },
        { statement: "36 ÷ 6 = 6", answer: true },
        { statement: "2/4 = 1/2", answer: true },
        { statement: "75% de 20 es 15", answer: true },
        { statement: "9 + 8 = 18", answer: false },
        { statement: "11 × 11 = 121", answer: true },
        { statement: "80 - 35 = 45", answer: true },
        { statement: "3/4 es menor que 1/2", answer: false },
        { statement: "0,25 = 1/4", answer: true }
    ];
    
    return shuffleArray(questions);
}

function showTFQuestion() {
    if (currentTFQuestion >= tfQuestions.length) {
        currentTFQuestion = 0;
        tfQuestions = shuffleArray(tfQuestions);
    }
    
    const question = tfQuestions[currentTFQuestion];
    document.getElementById('tf-statement').textContent = question.statement;
}

function checkTrueFalse(userAnswer) {
    const question = tfQuestions[currentTFQuestion];
    
    if (userAnswer === question.answer) {
        tfCorrect++;
    } else {
        tfWrong++;
    }
    
    updateTFScore();
    
    // Feedback visual
    const buttons = document.querySelectorAll('.tf-btn');
    buttons.forEach(btn => {
        btn.style.opacity = '0.5';
        btn.disabled = true;
    });
    
    setTimeout(() => {
        buttons.forEach(btn => {
            btn.style.opacity = '1';
            btn.disabled = false;
        });
        currentTFQuestion++;
        showTFQuestion();
    }, 1000);
}

function updateTFScore() {
    document.getElementById('tf-correct').textContent = tfCorrect;
    document.getElementById('tf-wrong').textContent = tfWrong;
}

// JUEGO 4: PASAPALABRA MATEMÁTICO
function initializePasapalabraGame() {
    pasapalabraQuestions = generatePasapalabraQuestions();
    currentPPLetter = 0;
    ppCorrect = 0;
    updatePPScore();
    showPPQuestion();
    
    // Event listener para Enter
    document.getElementById('pp-answer').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            checkPasapalabraAnswer();
        }
    });
}

function generatePasapalabraQuestions() {
    const questions = [
        { letter: 'A', definition: 'Operación matemática que consiste en juntar cantidades', answer: 'adición' },
        { letter: 'B', definition: 'Sistema de numeración que solo usa 0 y 1', answer: 'binario' },
        { letter: 'C', definition: 'Figura geométrica redonda', answer: 'círculo' },
        { letter: 'D', definition: 'Operación inversa a la multiplicación', answer: 'división' },
        { letter: 'E', definition: 'Expresión matemática con variables e igualdad', answer: 'ecuación' },
        { letter: 'F', definition: 'Número que representa una parte del total', answer: 'fracción' },
        { letter: 'G', definition: 'Unidad de medida angular', answer: 'grado' },
        { letter: 'H', definition: 'Lado más largo de un triángulo rectángulo', answer: 'hipotenusa' },
        { letter: 'I', definition: 'Número que no se puede dividir exactamente', answer: 'impar' },
        { letter: 'J', definition: 'Unidad de medida de trabajo o energía', answer: 'julio' },
        { letter: 'K', definition: 'Unidad de medida de masa equivalente a 1000 gramos', answer: 'kilo' },
        { letter: 'L', definition: 'Unidad de medida de capacidad', answer: 'litro' },
        { letter: 'M', definition: 'Unidad básica de longitud en el sistema métrico', answer: 'metro' },
        { letter: 'N', definition: 'Números que usamos para contar: 1, 2, 3...', answer: 'naturales' },
        { letter: 'O', definition: 'Resultado de una operación matemática', answer: 'operación' },
        { letter: 'P', definition: 'Símbolo que significa "de cada cien"', answer: 'porcentaje' },
        { letter: 'Q', definition: 'Polígono de cuatro lados iguales', answer: 'cuadrado' },
        { letter: 'R', definition: 'Operación inversa a la potenciación', answer: 'raíz' },
        { letter: 'S', definition: 'Operación que consiste en quitar cantidades', answer: 'sustracción' },
        { letter: 'T', definition: 'Polígono de tres lados', answer: 'triángulo' },
        { letter: 'U', definition: 'Cada elemento de un conjunto', answer: 'unidad' },
        { letter: 'V', definition: 'Letra que representa una cantidad desconocida', answer: 'variable' },
        { letter: 'W', definition: 'Unidad de potencia eléctrica', answer: 'watt' },
        { letter: 'X', definition: 'Variable más común en álgebra', answer: 'equis' },
        { letter: 'Y', definition: 'Segunda variable más común en álgebra', answer: 'ye' },
        { letter: 'Z', definition: 'Número que no es positivo ni negativo', answer: 'cero' }
    ];
    
    // Mantener orden alfabético (no mezclar)
    return questions;
}

function showPPQuestion() {
    if (currentPPLetter >= pasapalabraQuestions.length) {
        showPPResults();
        return;
    }
    
    const question = pasapalabraQuestions[currentPPLetter];
    document.getElementById('pp-letter').textContent = question.letter;
    document.getElementById('pp-definition').textContent = `${question.definition}`;
    document.getElementById('pp-current').textContent = currentPPLetter + 1;
    document.getElementById('pp-answer').value = '';
    document.getElementById('pp-answer').focus();
}

function checkPasapalabraAnswer() {
    const userAnswer = document.getElementById('pp-answer').value.trim().toLowerCase();
    const question = pasapalabraQuestions[currentPPLetter];
    
    if (userAnswer === '') return;
    
    const isCorrect = userAnswer === question.answer.toLowerCase();
    
    if (isCorrect) {
        ppCorrect++;
        updatePPScore();
        // Mostrar feedback positivo
        document.getElementById('pp-definition').style.backgroundColor = '#d4edda';
        document.getElementById('pp-definition').style.color = '#155724';
        document.getElementById('pp-definition').textContent = `¡Correcto! ${question.answer}`;
    } else {
        // Mostrar la respuesta correcta si falla
        document.getElementById('pp-definition').style.backgroundColor = '#f8d7da';
        document.getElementById('pp-definition').style.color = '#721c24';
        document.getElementById('pp-definition').textContent = `Incorrecto. La respuesta era: ${question.answer}`;
    }
    
    // Deshabilitar input temporalmente
    document.getElementById('pp-answer').disabled = true;
    document.querySelector('#pasapalabra-game-view .submit-btn').disabled = true;
    
    setTimeout(() => {
        // Restaurar estilos
        document.getElementById('pp-definition').style.backgroundColor = '';
        document.getElementById('pp-definition').style.color = '';
        
        // Habilitar input
        document.getElementById('pp-answer').disabled = false;
        document.querySelector('#pasapalabra-game-view .submit-btn').disabled = false;
        
        currentPPLetter++;
        showPPQuestion();
    }, 2000);
}

function updatePPScore() {
    document.getElementById('pp-correct').textContent = ppCorrect;
}

function showPPResults() {
    document.getElementById('pp-definition').textContent = `¡Completado! Has acertado ${ppCorrect} de 26 letras`;
    document.getElementById('pp-answer').style.display = 'none';
    document.querySelector('#pasapalabra-game .submit-btn').textContent = 'Jugar de nuevo';
    document.querySelector('#pasapalabra-game .submit-btn').onclick = initializePasapalabraGame;
}

// JUEGO 5: COMPLETA LA OPERACIÓN
function initializeCompleteGame() {
    completeQuestions = generateCompleteQuestions();
    currentCompleteQuestion = 0;
    completeCorrect = 0;
    completeWrong = 0;
    updateCompleteScore();
    showCompleteQuestion();
    
    // Event listener para Enter
    document.getElementById('complete-answer').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            checkCompleteAnswer();
        }
    });
}

function generateCompleteQuestions() {
    const questions = [];
    
    // Generar preguntas aleatorias
    for (let i = 0; i < 50; i++) {
        const operations = ['+', '-', '×', '÷'];
        const operation = operations[Math.floor(Math.random() * operations.length)];
        let num1, num2, result, missing;
        
        switch(operation) {
            case '+':
                num1 = Math.floor(Math.random() * 20) + 1;
                num2 = Math.floor(Math.random() * 20) + 1;
                result = num1 + num2;
                missing = Math.random() < 0.5 ? 'num1' : 'num2';
                break;
            case '-':
                result = Math.floor(Math.random() * 20) + 1;
                num2 = Math.floor(Math.random() * 20) + 1;
                num1 = result + num2;
                missing = Math.random() < 0.5 ? 'num1' : 'num2';
                break;
            case '×':
                num1 = Math.floor(Math.random() * 12) + 1;
                num2 = Math.floor(Math.random() * 12) + 1;
                result = num1 * num2;
                missing = Math.random() < 0.5 ? 'num1' : 'num2';
                break;
            case '÷':
                num2 = Math.floor(Math.random() * 12) + 1;
                result = Math.floor(Math.random() * 12) + 1;
                num1 = result * num2;
                missing = Math.random() < 0.5 ? 'num1' : 'num2';
                break;
        }
        
        questions.push({ num1, num2, operation, result, missing });
    }
    
    return shuffleArray(questions);
}

function showCompleteQuestion() {
    if (currentCompleteQuestion >= completeQuestions.length) {
        currentCompleteQuestion = 0;
        completeQuestions = shuffleArray(completeQuestions);
    }
    
    const question = completeQuestions[currentCompleteQuestion];
    let displayText;
    
    if (question.missing === 'num1') {
        displayText = `___ ${question.operation} ${question.num2} = ${question.result}`;
    } else {
        displayText = `${question.num1} ${question.operation} ___ = ${question.result}`;
    }
    
    document.getElementById('complete-operation').textContent = displayText;
    document.getElementById('complete-answer').value = '';
    document.getElementById('complete-answer').focus();
}

function checkCompleteAnswer() {
    const userAnswer = parseInt(document.getElementById('complete-answer').value.trim());
    const question = completeQuestions[currentCompleteQuestion];
    
    if (isNaN(userAnswer)) return;
    
    const correctAnswer = question.missing === 'num1' ? question.num1 : question.num2;
    
    if (userAnswer === correctAnswer) {
        completeCorrect++;
    } else {
        completeWrong++;
    }
    
    updateCompleteScore();
    
    // Feedback visual
    const input = document.getElementById('complete-answer');
    input.classList.add(userAnswer === correctAnswer ? 'feedback-correct' : 'feedback-incorrect');
    
    setTimeout(() => {
        input.classList.remove('feedback-correct', 'feedback-incorrect');
        currentCompleteQuestion++;
        showCompleteQuestion();
    }, 1000);
}

function updateCompleteScore() {
    document.getElementById('complete-correct').textContent = completeCorrect;
    document.getElementById('complete-wrong').textContent = completeWrong;
}



// FUNCIONES AUXILIARES
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

// MODAL DE PRIVACIDAD
function showPrivacyPolicy() {
    document.getElementById('privacy-modal').style.display = 'block';
}

function closePrivacyModal() {
    document.getElementById('privacy-modal').style.display = 'none';
}

// Cerrar modal al hacer clic fuera
window.onclick = function(event) {
    const modal = document.getElementById('privacy-modal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}

// Prevenir errores de consola
window.addEventListener('error', function(e) {
    console.log('Error capturado:', e.message);
    return true;
});

// Optimización para móviles
if ('ontouchstart' in window) {
    document.body.classList.add('touch-device');
}