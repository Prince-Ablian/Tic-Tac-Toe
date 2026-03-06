class TicTacToe {

    constructor(){

        this.board = ["","","","","","","","",""];

        this.currentPlayer = "X";

        this.cells = document.querySelectorAll(".cell");

        this.statusText = document.getElementById("status");

        this.resetButton = document.getElementById("reset");

        this.xScore = 0;
        this.oScore = 0;
        this.drawScore = 0;

        this.winningPatterns = [

            [0,1,2],
            [3,4,5],
            [6,7,8],

            [0,3,6],
            [1,4,7],
            [2,5,8],

            [0,4,8],
            [2,4,6]
        ];

        this.startGame();
    }

    startGame(){

        this.cells.forEach(cell => {

            cell.addEventListener("click",(e)=>{

                this.cellClicked(e);

            });

        });

        this.resetButton.addEventListener("click", ()=>{

            this.resetGame();

        });

        this.updateStatus();
    }

    cellClicked(event){

        const cell = event.target;

        const index = cell.dataset.index;

        if(this.board[index] !== ""){
            return;
        }

        this.board[index] = this.currentPlayer;

        cell.textContent = this.currentPlayer;

        if(this.checkWinner()){

            this.statusText.textContent = "Player " + this.currentPlayer + " Wins!";

            this.updateScore();

            this.showWinningCells();

            this.disableBoard();

            return;
        }

        if(!this.board.includes("")){

            this.statusText.textContent = "Draw!";

            this.drawScore++;

            document.getElementById("drawScore").textContent = this.drawScore;

            return;
        }

        this.switchPlayer();
    }

    checkWinner(){

        for(let combo of this.winningPatterns){

            const [a,b,c] = combo;

            if(
                this.board[a] &&
                this.board[a] === this.board[b] &&
                this.board[a] === this.board[c]
            ){
                this.winningCells = combo;
                return true;
            }

        }

        return false;
    }

    showWinningCells(){

        this.winningCells.forEach(index => {

            this.cells[index].classList.add("winner");

        });
    }

    switchPlayer(){

        if(this.currentPlayer === "X"){
            this.currentPlayer = "O";
        }
        else{
            this.currentPlayer = "X";
        }

        this.updateStatus();
    }

    updateStatus(){

        this.statusText.textContent = "Player " + this.currentPlayer + "'s turn";
    }

    updateScore(){

        if(this.currentPlayer === "X"){

            this.xScore++;

            document.getElementById("xScore").textContent = this.xScore;

        } else {

            this.oScore++;

            document.getElementById("oScore").textContent = this.oScore;

        }
    }

    disableBoard(){

        this.cells.forEach(cell => {

            cell.style.pointerEvents = "none";

        });
    }

    resetGame(){

        this.board = ["","","","","","","","",""];

        this.cells.forEach(cell => {

            cell.textContent = "";

            cell.classList.remove("winner");

            cell.style.pointerEvents = "auto";

        });

        this.currentPlayer = "X";

        this.updateStatus();
    }

}

new TicTacToe();