'use client'

import React from "react";

interface PrimeiroComponentProps{
    mensagem: string;
    mensagemDoBotao: string;
}

export const PrimeiroComponent: React.FC<PrimeiroComponentProps>  =  (props: PrimeiroComponentProps )=>{
function CliqueNoBotao(){
    console.log(props.mensagemDoBotao)
}

    return(
       <>
        {props.mensagem}<br></br>
        <button onClick={CliqueNoBotao}>BOTÃO</button>
       </>
    )
}

export const ArrowFunction = ()=>{
    function CliqueNoBotao(){
        console.log("cliquei no ArrowFunction!!!")
    }
    return(
        <>
        <h2> ArrowFunction </h2>
<button onClick={CliqueNoBotao} type="button" className="text-white bg-gradient-to-r from-purple-500 via-purple-600 to-purple-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-purple-300 dark:focus:ring-purple-800 shadow-lg shadow-purple-500/50 dark:shadow-lg dark:shadow-purple-800/80 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5">Purple</button>

        </>
    )
}