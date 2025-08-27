import { useState } from 'react'
import dice1 from '../assets/dice/dice1.png'
import dice2 from '../assets/dice/dice2.png'
import dice3 from '../assets/dice/dice3.png'
import dice4 from '../assets/dice/dice4.png'
import dice5 from '../assets/dice/dice5.png'
import dice6 from '../assets/dice/dice6.png'


const diceImages = [dice1, dice2, dice3, dice4, dice5, dice6]

const Ludo = () => {

  const [firstDice, setfirstDice] = useState(1);
  const [secondDice, setsecondDice] = useState(1);

  const generateDice = () => {
    const firstRoll = Math.floor(Math.random() * 6) + 1;
    const secondRoll = Math.floor(Math.random() * 6) + 1;
    setfirstDice(firstRoll);
    setsecondDice(secondRoll);
  }

  return (
    <div style={{ textAlign: 'center', marginTop: '200px', border: '2px solid white', boxShadow:'2px 5px 20px black', backgroundColor:'white', width:'400px',height:'300px', marginLeft:'450px' }}>
      <div>
        <h1>LUDO DICE ROLLER</h1>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-around', width: '300px', margin: 'auto'}}>
        <div>
          <p>First Dice: {firstDice}</p>
          <img src={diceImages[firstDice - 1]} alt="" style={{width:'90px'}}/>
        </div>
        <div>
          <p>Second Dice: {secondDice}</p>
          <img src={diceImages[secondDice - 1]} alt=""  style={{width:'90px'}}/>
        </div>
      </div>
      <button onClick={generateDice} style={{width:'200px', border:'none', height: '40px', backgroundColor:'black', color:'white', borderRadius:'20px', marginTop:'10px'}}>Roll Dice</button>
    </div>
  );
}

export default Ludo