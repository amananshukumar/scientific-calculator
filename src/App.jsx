import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [display, setDisplay] = useState('0');

  const handleButtonClick = (value) => {
    if (display === '0' && value !== '.') {
      setDisplay(value);
    } else if (display === 'Error') {
      setDisplay(value);
    }
    else {
      setDisplay(display + value);
    }
  };

  const handleClear = () => {
    setDisplay('0');
  };

  const handleBackspace = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
    }
  };

  const handleCalculate = () => {
    try {
      // Using Function constructor for safe evaluation. Avoid eval().
      // This is still a security risk if the input is not properly sanitized.
      // For a production app, a proper math expression parser is recommended.
      const calculate = new Function('return ' + display);
      const result = calculate();
      if (isNaN(result) || !isFinite(result)) {
        setDisplay('Error');
      } else {
        setDisplay(String(result));
      }
    } catch (error) {
      setDisplay('Error');
    }
  };

  const handleFunction = (func) => {
    try {
      const currentVal = parseFloat(display);
      if (isNaN(currentVal)) {
        setDisplay('Error');
        return;
      }
      let result;
      switch (func) {
        case 'sin':
          result = Math.sin(currentVal * Math.PI / 180); // Assuming degrees
          break;
        case 'cos':
          result = Math.cos(currentVal * Math.PI / 180); // Assuming degrees
          break;
        case 'tan':
          result = Math.tan(currentVal * Math.PI / 180); // Assuming degrees
          break;
        case 'sqrt':
          result = Math.sqrt(currentVal);
          break;
        case 'log':
          result = Math.log10(currentVal);
          break;
        case 'ln':
          result = Math.log(currentVal);
          break;
        case 'pi':
          setDisplay(String(Math.PI));
          return;
        case 'e':
          setDisplay(String(Math.E));
          return;
        default:
          result = 'Error';
      }
      if (isNaN(result) || !isFinite(result)) {
        setDisplay('Error');
      } else {
        setDisplay(String(result));
      }
    } catch (error) {
      setDisplay('Error');
    }
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      const { key } = event;
      if (/[0-9.]/.test(key)) {
        handleButtonClick(key);
      } else if (['+', '-', '*', '/'].includes(key)) {
        handleButtonClick(key);
      } else if (key === 'Enter' || key === '=') {
        event.preventDefault(); // Prevent form submission if inside a form
        handleCalculate();
      } else if (key === 'Backspace') {
        handleBackspace();
      } else if (key.toLowerCase() === 'c' || key === 'Escape') {
        handleClear();
      } else if (key === '(' || key === ')') {
        handleButtonClick(key);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [display]); // Re-add listener if display changes, to have the latest state

  const buttons = [
    'sin', 'cos', 'tan', 'sqrt', 'C', 'DEL',
    '7', '8', '9', '(', ')',
    '4', '5', '6', '*', '/',
    '1', '2', '3', '+', '-',
    '0', '.', 'pi', 'e', '=',
    'log', 'ln'
  ];

  const getButtonClass = (btn) => {
    if (['+', '-', '*', '/', '(', ')'].includes(btn)) return 'operator';
    if (['sin', 'cos', 'tan', 'sqrt', 'log', 'ln', 'pi', 'e'].includes(btn)) return 'function';
    if (btn === 'C' || btn === 'DEL') return 'clear';
    if (btn === '=') return 'equals';
    if (btn === '0') return 'zero';
    return '';
  };

  return (
    <div className="app">
      <div className="calculator">
        <div className="display">{display}</div>
        <div className="buttons">
          {buttons.map((btn) => (
            <button
              key={btn}
              onClick={() => {
                if (btn === 'C') handleClear();
                else if (btn === 'DEL') handleBackspace();
                else if (btn === '=') handleCalculate();
                else if (['sin', 'cos', 'tan', 'sqrt', 'log', 'ln', 'pi', 'e'].includes(btn)) handleFunction(btn);
                else handleButtonClick(btn);
              }}
              className={getButtonClass(btn)}
            >
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App
