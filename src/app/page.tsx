import { PrimeiroComponent, ArrowFunction } from '@/components/PrimeiroComponebt'
export default function Home() {
  return (
    <div>
      <main>
     <center>  <h1>Olá, vamos criar um site em REACT?</h1>  </center>
     <PrimeiroComponent mensagem='Olá. essa mensagem estou ássando por parâmentro!' mensagemDoBotao='mensagem 
     do botão! 😁'/><br></br>

     <PrimeiroComponent mensagem='Olá, sou outro componente!' mensagemDoBotao='Clicaram em mim! 😁'/><br></br>
     <ArrowFunction/>   
   
      </main>
    </div>
  );
}
