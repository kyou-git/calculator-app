import { useState } from 'react';

export default function App() {
  const [display, setDisplay] = useState('0');
  const [prevValue, setPrevValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [newNumber, setNewNumber] = useState(true);

  const handleNumber = (num) => {
    if (newNumber) {
      setDisplay(String(num));
      setNewNumber(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
    }
  };

  const handleDecimal = () => {
    if (newNumber) {
      setDisplay('0.');
      setNewNumber(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const handleOperation = (op) => {
    const currentValue = parseFloat(display);
    
    if (prevValue === null) {
      setPrevValue(currentValue);
    } else if (operation && !newNumber) {
      const result = calculate(prevValue, currentValue, operation);
      setDisplay(String(result));
      setPrevValue(result);
    }
    
    setOperation(op);
    setNewNumber(true);
  };

  const calculate = (a, b, op) => {
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case '×': return a * b;
      case '÷': return b !== 0 ? a / b : 0;
      default: return b;
    }
  };

  const handleEquals = () => {
    if (operation && prevValue !== null) {
      const currentValue = parseFloat(display);
      const result = calculate(prevValue, currentValue, operation);
      setDisplay(String(result));
      setPrevValue(null);
      setOperation(null);
      setNewNumber(true);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setPrevValue(null);
    setOperation(null);
    setNewNumber(true);
  };

  const handlePercent = () => {
    const value = parseFloat(display) / 100;
    setDisplay(String(value));
  };

  const handlePlusMinus = () => {
    const value = parseFloat(display) * -1;
    setDisplay(String(value));
  };

  const Button = ({ children, onClick, className = '' }) => (
    <button
      onClick={onClick}
      className={`h-16 text-xl font-medium rounded-xl transition-all active:scale-95 ${className}`}
    >
      {children}
    </button>
  );

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-4">
      <div className="w-full max-w-xs bg-black rounded-3xl shadow-2xl p-5">
        {/* ディスプレイ */}
        <div className="bg-gradient-to-b from-slate-900 to-slate-800 rounded-2xl p-6 mb-4 text-right">
          <div className="text-5xl font-light text-white break-all">
            {display}
          </div>
        </div>

        {/* ボタングリッド */}
        <div className="grid grid-cols-4 gap-3">
          <Button onClick={handleClear} className="bg-slate-600 hover:bg-slate-500 text-white">
            AC
          </Button>
          <Button onClick={handlePlusMinus} className="bg-slate-600 hover:bg-slate-500 text-white">
            +/-
          </Button>
          <Button onClick={handlePercent} className="bg-slate-600 hover:bg-slate-500 text-white">
            %
          </Button>
          <Button onClick={() => handleOperation('÷')} className="bg-orange-500 hover:bg-orange-400 text-white">
            ÷
          </Button>

          <Button onClick={() => handleNumber(7)} className="bg-slate-700 hover:bg-slate-600 text-white">
            7
          </Button>
          <Button onClick={() => handleNumber(8)} className="bg-slate-700 hover:bg-slate-600 text-white">
            8
          </Button>
          <Button onClick={() => handleNumber(9)} className="bg-slate-700 hover:bg-slate-600 text-white">
            9
          </Button>
          <Button onClick={() => handleOperation('×')} className="bg-orange-500 hover:bg-orange-400 text-white">
            ×
          </Button>

          <Button onClick={() => handleNumber(4)} className="bg-slate-700 hover:bg-slate-600 text-white">
            4
          </Button>
          <Button onClick={() => handleNumber(5)} className="bg-slate-700 hover:bg-slate-600 text-white">
            5
          </Button>
          <Button onClick={() => handleNumber(6)} className="bg-slate-700 hover:bg-slate-600 text-white">
            6
          </Button>
          <Button onClick={() => handleOperation('-')} className="bg-orange-500 hover:bg-orange-400 text-white">
            -
          </Button>

          <Button onClick={() => handleNumber(1)} className="bg-slate-700 hover:bg-slate-600 text-white">
            1
          </Button>
          <Button onClick={() => handleNumber(2)} className="bg-slate-700 hover:bg-slate-600 text-white">
            2
          </Button>
          <Button onClick={() => handleNumber(3)} className="bg-slate-700 hover:bg-slate-600 text-white">
            3
          </Button>
          <Button onClick={() => handleOperation('+')} className="bg-orange-500 hover:bg-orange-400 text-white">
            +
          </Button>

          <Button onClick={() => handleNumber(0)} className="col-span-2 bg-slate-700 hover:bg-slate-600 text-white">
            0
          </Button>
          <Button onClick={handleDecimal} className="bg-slate-700 hover:bg-slate-600 text-white">
            .
          </Button>
          <Button onClick={handleEquals} className="bg-orange-500 hover:bg-orange-400 text-white">
            =
          </Button>
        </div>
      </div>
    </div>
  );
}