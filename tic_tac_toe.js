 let boxes = document.querySelectorAll('.box');
 let resetBtn= document.getElementById('reset-btn');
 let newGameBtn = document.querySelector("#new-btn");
 let msgContainer = document.querySelector(".msg-container");
 let msg = document.querySelector("#msg");

 let turnO = true;//playerX ,playerO
 let moves = 0;
 const winPatterns = [
     [0, 1, 2],
     [0, 3, 6],
     [0, 4, 8],
     [1, 4, 7],
     [2, 5, 8],
     [2, 4, 6],
     [3, 4, 5],
     [6, 7, 8]
 ];
 const resetGame = () =>{
    turnO = true;
    moves = 0;
    enableBoxes();
    msgContainer.classList.add("hide");


 };
 boxes.forEach((box, index) => {
        box.addEventListener('click', () => {   
            if(turnO){
                box.innerText = 'O';
                turnO = false;
            }else{
                box.innerText = 'X';
                turnO = true;
            }
            box.disabled = true;
            moves++;
            checkWinner();

        });
    });
    const disableBoxes = () =>{
        for (let box of boxes){
            box.disabled = true;
        }
    };
    const enableBoxes = () =>{
        for (let box of boxes){
            box.disabled = false;
            box.innerText = "";
        }
    };
    const showWinner =(winner) =>{
        msg.innerText = `Congratulations , Winner is ${winner}`;
        msgContainer.classList.remove("hide");
        disableBoxes();
    };
    const showDraw =() =>{
        msg.innerText = "It's a draw!";
        msgContainer.classList.remove("hide");
        disableBoxes();
    };
    const checkWinner =() =>{
        for (const pattern of winPatterns){
            let pos1Value = boxes[pattern[0]].innerText;
            let pos2Value = boxes[pattern[1]].innerText;
            let pos3Value = boxes[pattern[2]].innerText;
            if(pos1Value != "" && pos2Value != "" && pos3Value != ""){
                if(pos1Value===pos2Value && pos2Value===pos3Value){
                    console.log('Winner is', pos1Value);
                    showWinner(pos1Value);
                    return;
                }
            }   
        }
        if (moves === boxes.length){
            showDraw();
        }
    };
     
    newGameBtn.addEventListener('click', resetGame);
     resetBtn.addEventListener('click', resetGame);