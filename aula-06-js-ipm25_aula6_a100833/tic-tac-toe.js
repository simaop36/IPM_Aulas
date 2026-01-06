document.addEventListener('DOMContentLoaded', () => {
    const cells = document.querySelectorAll('.cell');
    const jogadorX = document.querySelector('.jogador_x');
    const jogadorO = document.querySelector('.jogador_o');
    const statusDisplay = document.createElement('div');
    statusDisplay.className = 'status-display';
    document.body.insertBefore(statusDisplay, document.body.firstChild);
    const resetButton = document.getElementById('reset-button');
    const errorMessage = document.createElement('div');
    errorMessage.style.color = 'red';
    document.body.appendChild(errorMessage);
    let currentPlayer = 'X';
    let grid = ['', '', '', '', '', '', '', '', ''];
    let movesCount = 0;
    let gameActive = true;
   
    cells.forEach((cell, index) => {
        cell.addEventListener('click', () => {
            if (cell.textContent === '' && gameActive) {
                cell.textContent = currentPlayer;
                grid[index] = currentPlayer;
                movesCount++;
               
                if (checkWinner()) {
                    // Mostrar mensagem de vitória
                    displayGameMessage(`Jogador ${currentPlayer} venceu!`);
                    gameActive = false;
                } else if (movesCount === 9) {
                    // Verificação de empate - todas as células preenchidas
                    displayGameMessage('Empate! O jogo terminou sem vencedor.');
                    gameActive = false;
                } else {
                    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
                    updatePlayerDisplay();
                }
            } else if (!gameActive) {
                errorMessage.textContent = 'Jogo finalizado! Clique em "Reiniciar" para jogar novamente.';
                setTimeout(() => errorMessage.textContent = '', 2000);
            } else {
                alert("Erro: Célula já preenchida!");
            }
        });
    });
   
    resetButton.addEventListener('click', () => {
        resetGame();
    });
   
    function resetGame() {
        cells.forEach(cell => {
            cell.textContent = '';
        });
        grid = ['', '', '', '', '', '', '', '', ''];
        movesCount = 0;
        currentPlayer = 'X';
        gameActive = true;
        updatePlayerDisplay();
        statusDisplay.textContent = '';
    }
   
    function updatePlayerDisplay() {
        if (currentPlayer === 'X') {
            jogadorX.style.display = 'block';
            jogadorO.style.display = 'none';
        } else {
            jogadorX.style.display = 'none';
            jogadorO.style.display = 'block';
        }
    }
    
    function displayGameMessage(message) {
        statusDisplay.textContent = message;
        // Ocultar indicadores de jogador
        jogadorX.style.display = 'none';
        jogadorO.style.display = 'none';
    }
   
    function checkWinner() {
        const winningCombinations = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6]
        ];
        return winningCombinations.some(combination => {
            const [a, b, c] = combination;
            return grid[a] && grid[a] === grid[b] && grid[a] === grid[c];
        });
    }
   
    // Initialize the display
    updatePlayerDisplay();
});