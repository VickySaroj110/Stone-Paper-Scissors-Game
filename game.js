let y_score=0;
let comp_score=0;

let choices=document.querySelectorAll(".choice");
let y_sc=document.querySelector("#user");
let comp_sc=document.querySelector("#computer");
let msg = document.querySelector("#msg"); 


choices.forEach((choice)=>
{
    choice.addEventListener("click",()=>
    {
        let u_choice=choice.getAttribute("id");  //for user choice
        game(u_choice);
    });
});

let c_choice=()=>{
    let options=["rock","paper","scissors"];     //for computer choice
    let idx=Math.floor(Math.random()*3);
    return options[idx];
}

let show_game=(u_win,u_choice,comp_choice)=>{
    if(u_win){                                                  //for showing winner
        y_score++;
        y_sc.innerText=y_score;
        msg.innerText=`You win! ${u_choice} beats ${comp_choice}`;
        msg.style.backgroundColor="green";
    }
    else{
        comp_score++;
        comp_sc.innerText=comp_score;
        msg.innerText=`You lose. ${comp_choice} beats ${u_choice}`;
        msg.style.backgroundColor="red";
    }
}

let game=(u_choice)=>
    {
    let comp_choice=c_choice();                         //game condition
    if(u_choice==comp_choice)
    {
        draw();
    }
    else
    {
        let u_win=true;
        if(u_choice=="rock")
        {
            u_win=comp_choice=='paper'?false:true;
        }
        else if(u_choice=="paper")
        {
            u_win=comp_choice=='scissors'?false:true;
        }
        else
        {
            u_win=comp_choice=='rock'?false:true;
        }
        show_game(u_win,u_choice,comp_choice);
    }
}

let draw=()=>
    {                                                    //game draw condition                         
    msg.innerText="game was draw.";
    msg.style.backgroundColor="rgb(6, 6, 79)";
}

