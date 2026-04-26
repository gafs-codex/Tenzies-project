import { useState,useRef, useEffect } from 'react'
import Die from './components/Die'
import './style.css'
import ReactConfetti from 'react-confetti'

function generateUniqueKeys() {
  return [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
    .sort(() => Math.random() - 0.5)
}


function generateAllNewDice() {
  const keys = generateUniqueKeys()
  return keys.map((id) => ({
    value: Math.ceil(Math.random() * 6),
    isHeld: false,
    id: id  // ✅ your unique key baked into each die
  }))
}

function App() {
  const [dice, setDice] = useState(() => generateAllNewDice())
  // const buttonRef = useRef(null)


  const gameWon = dice.every(die => die.isHeld) &&
    dice.every(die => die.value === dice[0].value);

  //  useEffect(() => {
  //       if (gameWon) {
  //           buttonRef.current.focus()
  //       }
  //   }, [gameWon])

  dice.every(die => die.isHeld) &&
    dice.every(die => die.value === dice[0].value) ? console.log("Game won") : null;



  function rollDice() {
    !gameWon ? setDice((prevDice) => {
      return prevDice.map((die) => {
        return die.isHeld ? die : { ...die, value: Math.ceil(Math.random() * 6) }
      })
    }) : setDice(generateAllNewDice())

  }

  function Hold(id) {
    setDice((prevDice) =>
      prevDice.map((die) =>
        die.id === id ? { ...die, isHeld: !die.isHeld } : die
      )
    )
  }

  // const buttonEl = <button className='roll' onClick={rollDice}>Roll</button>
  // const buttonNel = <button className='roll' onClick={rollDice}>New Game</button>

  const diceElements = dice.map((dieObj) => (
    <Die
      key={dieObj.id}
      value={dieObj.value}
      isHeld={dieObj.isHeld}
      Fhold={() => Hold(dieObj.id)}
    />
  ))

  return (
    <main>
      {gameWon && <ReactConfetti />}
      <div aria-live='polite' className='sr-only'>
        {gameWon && <p>Congratulations! You won! Press "New Game" to start again.</p>}
      </div>
      <h1 className="title">Tenzies</h1>
      <p className="instructions">Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>
      <div className='die-container'>
        {diceElements}
      </div>
      <button className='roll' onClick={rollDice}>
        {gameWon ? "New Game" : "Roll"}
      </button>
      {/* {gameWon && buttonNel}
      {!gameWon && buttonEl} */}

    </main>
  )
}

export default App