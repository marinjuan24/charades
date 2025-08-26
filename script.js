
        document.addEventListener('DOMContentLoaded', function() {
            // Elementos del DOM
            const setupScreen = document.getElementById('setupScreen');
            const gameScreen = document.getElementById('gameScreen');
            const resultsScreen = document.getElementById('resultsScreen');
            const wordsInput = document.getElementById('wordsInput');
            const timeInput = document.getElementById('timeInput');
            const playBtn = document.getElementById('playBtn');
            const timerDisplay = document.getElementById('timer');
            const progressBar = document.getElementById('progressBar');
            const wordDisplay = document.getElementById('wordDisplay');
            const correctBtn = document.getElementById('correctBtn');
            const incorrectBtn = document.getElementById('incorrectBtn');
            const scoreDisplay = document.getElementById('score');
            const totalWordsDisplay = document.getElementById('totalWords');
            const restartBtn = document.getElementById('restartBtn');
            
            // Variables del juego
            let words = [];
            let remainingWords = [];
            let currentWord = '';
            let timeLimit = 30;
            let timeLeft = 0;
            let timerInterval = null;
            let score = 0;
            
            // Iniciar juego
            playBtn.addEventListener('click', startGame);
            restartBtn.addEventListener('click', resetGame);
            
            // Botones de respuesta
            correctBtn.addEventListener('click', () => handleAnswer(true));
            incorrectBtn.addEventListener('click', () => handleAnswer(false));
            
            function startGame() {
                // Obtener palabras y validar
                const inputText = wordsInput.value.trim();
                if (!inputText) {
                    alert('Por favor, ingresa al menos una palabra.');
                    return;
                }
                
                // Procesar palabras (separadas por comas o saltos de línea)
                words = inputText.split(/[\n,]+/).map(word => word.trim()).filter(word => word.length > 0);
                
                if (words.length === 0) {
                    alert('Por favor, ingresa al menos una palabra válida.');
                    return;
                }
                
                // Configurar tiempo
                timeLimit = parseInt(timeInput.value) || 30;
                if (timeLimit < 10) timeLimit = 10;
                if (timeLimit > 300) timeLimit = 300;
                
                // Inicializar variables del juego
                remainingWords = [...words];
                score = 0;
                
                // Mostrar pantalla de juego
                setupScreen.style.display = 'none';
                gameScreen.style.display = 'flex';
                
                // Iniciar temporizador
                startTimer();
                
                // Mostrar primera palabra
                showNextWord();
            }
            
            function startTimer() {
                timeLeft = timeLimit;
                updateTimerDisplay();
                
                clearInterval(timerInterval);
                timerInterval = setInterval(() => {
                    timeLeft--;
                    updateTimerDisplay();
                    
                    if (timeLeft <= 0) {
                        endGame();
                    }
                }, 1000);
            }
            
            function updateTimerDisplay() {
                timerDisplay.textContent = timeLeft;
                const progressPercentage = (timeLeft / timeLimit) * 100;
                progressBar.style.width = `${progressPercentage}%`;
                
                // Cambiar color cuando queda poco tiempo
                if (timeLeft <= 10) {
                    timerDisplay.style.color = 'var(--accent)';
                    progressBar.style.backgroundColor = 'var(--accent)';
                } else {
                    timerDisplay.style.color = 'var(--primary)';
                    progressBar.style.backgroundColor = 'var(--primary)';
                }
            }
            
            function showNextWord() {
                if (remainingWords.length === 0) {
                    endGame();
                    return;
                }
                
                // Seleccionar palabra aleatoria
                const randomIndex = Math.floor(Math.random() * remainingWords.length);
                currentWord = remainingWords[randomIndex];
                
                // Mostrar palabra
                wordDisplay.textContent = currentWord;
                
                // Eliminar palabra de la lista de disponibles
                remainingWords.splice(randomIndex, 1);
            }
            
            function handleAnswer(isCorrect) {
                if (isCorrect) {
                    score++;
                }
                
                showNextWord();
            }
            
            function endGame() {
                clearInterval(timerInterval);
                
                // Ocultar pantalla de juego, mostrar resultados
                gameScreen.style.display = 'none';
                resultsScreen.style.display = 'flex';
                
                // Mostrar puntuación
                scoreDisplay.textContent = score;
                totalWordsDisplay.textContent = words.length;
            }
            
            function resetGame() {
                // Regresar a pantalla de configuración
                resultsScreen.style.display = 'none';
                setupScreen.style.display = 'flex';
                
                // Restablecer entrada de tiempo
                timeInput.value = "30";
            }
        });
