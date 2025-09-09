let boxes = document.querySelectorAll(".but");
let reset = document.querySelector("#reset");

let turnx = true;
let gameOver = false;

const winpattern = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (gameOver) return;

        if (turnx) {
            box.innerText = "X";
            turnx = false;
        } else {
            box.innerText = "O";
            turnx = true;
        }
        box.disabled = true;

        checkwinner();
    });
});

const checkwinner = () => {
    for (let pattern of winpattern) {
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if (pos1val !== "" && pos2val !== "" && pos3val !== "") {
            if (pos1val === pos2val && pos2val === pos3val) {
                gameOver = true;
                setTimeout(() => {
                    alert(`Winner is ${pos1val}! 🎉`);
                }, 100);
                return;
            }
        }
    }

    let filled = [...boxes].every(box => box.innerText !== "");
    if (filled && !gameOver) {
        gameOver = true;
        setTimeout(() => {
            alert("It's a Draw!");
        }, 100);
    }
};

reset.addEventListener("click", () => {
    boxes.forEach(box => {
        box.innerText = "";
        box.disabled = false;
    });
    turnx = true;
    gameOver = false;
});
