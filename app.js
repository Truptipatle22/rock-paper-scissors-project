let userscore = 0;
let compscore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userscorepara = document.querySelector("#user-score");
const compscorepara = document.querySelector("#comp-score");

const gencompchoice = () => {
    const options =["rock", "paper", "scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options [randIdx];
};

const drawGame = () => {
    msg.innerText = "Game was Draw. play again.";
    msg.style.backgroundcolor ="#081b31";
};
const showwinner = (userwin, usechoice ,compchoice) => {
    if (userwin) {
        userscore++;
        userscorepara.innerText = userscore;
        msg.innerText = `you win! your ${usechoice} beats ${compchoice}`;
        msg.style.backgroundcolor = "green";
    } else {
    compscore++;
    compscorepara.innerText = compscore;
    msg.innerText = `you lost.${compchoice} beats your ${usechoice}`;
    msg.style.backgroundColor = "red";
}
};
const playGame = (userchoice) => {
    const compchoice = gencompchoice();

    if (userchoice === compchoice) {
        drawGame();
    } else {
        let userWin = true;
        if (userchoice === "rock") {
            userWin = compchoice === "paper" ? false : true;
        }else if (userchoice === "paper") {
            userWin = compchoice === "scissors" ? false : true;
        } else {
            userWin = compchoice === "rock" ? false : true;
        }
        showwinner(userWin,userchoice,compchoice);
    }
};

choices.forEach((choice) => {
    choice. addEventListener("click", () => {
        const userchoice = choice.getAttribute("id");
        playGame(userchoice);
    });
});
