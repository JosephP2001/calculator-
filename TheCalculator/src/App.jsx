import { useState } from 'react';
import './App.css';

function App() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const handleNumber = (num) => {
    if (waitingForOperand) {
      setDisplay(String(num));
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const handleDelete = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
    }
  };

  const handleOperation = (nextOperation) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = calculate(currentValue, inputValue, operation);
      
      setDisplay(String(newValue));
      setPreviousValue(newValue);
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const calculate = (firstValue, secondValue, operation) => {
    switch (operation) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case '*':
        return firstValue * secondValue;
      case '/':
        return firstValue / secondValue;
      case '%':
        return firstValue * (secondValue / 100);
      default:
        return secondValue;
    }
  };

  const handleEquals = () => {
    const inputValue = parseFloat(display);

    if (previousValue !== null && operation) {
      const newValue = calculate(previousValue, inputValue, operation);
      setDisplay(String(newValue));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForOperand(true);
    }
  };

  return (
    <div className="calculator">
      <div className="display">{display}</div>
      
      <div className="buttons">
        <div className="row">
          <button className="btn function" onClick={handleClear}>C</button>
          <button className="btn function" onClick={handleDelete}>DEL</button>
          <button className="btn operation" onClick={() => handleOperation('%')}>%</button>
          <button className="btn operation" onClick={() => handleOperation('/')}>÷</button>
        </div>

        <div className="row">
          <button className="btn" onClick={() => handleNumber(7)}>7</button>
          <button className="btn" onClick={() => handleNumber(8)}>8</button>
          <button className="btn" onClick={() => handleNumber(9)}>9</button>
          <button className="btn operation" onClick={() => handleOperation('*')}>×</button>
        </div>

        <div className="row">
          <button className="btn" onClick={() => handleNumber(4)}>4</button>
          <button className="btn" onClick={() => handleNumber(5)}>5</button>
          <button className="btn" onClick={() => handleNumber(6)}>6</button>
          <button className="btn operation" onClick={() => handleOperation('-')}>−</button>
        </div>

        <div className="row">
          <button className="btn" onClick={() => handleNumber(1)}>1</button>
          <button className="btn" onClick={() => handleNumber(2)}>2</button>
          <button className="btn" onClick={() => handleNumber(3)}>3</button>
          <button className="btn operation" onClick={() => handleOperation('+')}>+</button>
        </div>

        <div className="row">
          <button className="btn" onClick={() => handleNumber(0)}>0</button>
          
          <button className="btn equals" onClick={handleEquals}>=</button>
        </div>
      </div>
    </div>
  );
}

export default App;