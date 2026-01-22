let user_score = 0;
let comp_score = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#you");
const compScorePara = document.querySelector("#computer");
const button = document.querySelector("#btn");

const genCompChoice = () =>{
    const options = ["rock✊", "paper✋", "scissor✌️"];
    const randidx = Math.floor(Math.random()*3);
    return options[randidx];
};

const drawGame = ()=>{
    msg.innerText = "Game Drawn..🤝.. let's paly again";
    msg.style.backgroundColor = "#ad3bf8ff";
};

const show_winner = (user_win , user_choice , comp_choice)=>
{
    if(user_win)
    {
        user_score++;
        userScorePara.innerText = `Your Score ${user_score}`;
        msg.innerText = `You Win!🎉. ${user_choice} Beats ${comp_choice}`;
        msg.style.backgroundColor = "Green";
    }
    else
    {
        comp_score++;
        compScorePara.innerText =  `Computer Score ${comp_score}`;
        msg.innerText = `comp Win!🥲. ${comp_choice} Beats ${user_choice}`;
        msg.style.backgroundColor = "red";
    }
};

const playGame = (user_choice)=>{
    let comp_choice = genCompChoice();

    if(user_choice === comp_choice)
    {
        drawGame();
    }
    else
    {
        let user_win = true;
        if(user_choice === "rock✊")
        {
            user_win = comp_choice === "paper✋"? false : true;
        }
        else if(user_choice === "paper✋")
        {
            user_win = comp_choice === "scissor✌️" ? false : true;
        }
        else
        {
            user_win = comp_choice === "rock✊" ? false : true;
        }
        show_winner(user_win , user_choice , comp_choice);
    }
}
button.addEventListener("click", () => {

    comp_score = 0;
    user_score = 0;

    compScorePara.innerText = "Computer Score: 0";
    userScorePara.innerText = "Your Score: 0";

    msg.innerText = "Play your Move";
    msg.style.backgroundColor = ""; 
});

choices.forEach((choice) => {
    choice.addEventListener("click", () =>{
        const user_choice = choice.getAttribute("id");
        playGame(user_choice);
    });
});