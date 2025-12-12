import React, { useEffect, useRef, useState } from "react";

const App = () => {
  const [password, setPassword] = useState("");
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [length, setLength] = useState(6);

  const passwordRef = useRef(null)

  const passwordGenerator = () => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%&*()[]{}';?";

    for (let i = 0; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }
    setPassword(pass);
  };

  const copyPassToClipboard = () => {
    passwordRef.current.select()
    passwordRef.current.setSelectionRange(0,100)
    window.navigator.clipboard.writeText(password)
  }

  useEffect(() => {
    passwordGenerator()
  }, [numberAllowed, charAllowed, length]);

  return (
    <div className="h-screen w-full bg-[#111] text-white p-8 flex justify-center ">
      <div className="bg-gray-800 p-5 rounded-2xl max-h-max w-135">
        <h1 className="text-4xl text-center ">Password Generator</h1>
        <div className="mt-5 ">
          <div className="rounded-lg overflow-hidden flex">
            <input
              type="text"
              value={password}
              placeholder="Password"
              className="bg-white text-gray-900  w-90 px-2 py-1 outline-none flex-grow"
              readOnly
              ref={passwordRef}
            />
            <button
            onClick={copyPassToClipboard}
             className="px-2 py-1 bg-blue-600 cursor-pointer hover:bg-blue-500">
              Copy
            </button>
          </div>
          <div className="flex items-center mt-4 gap-4 pr-5">
            <div className="flex items-center gap-1 flex-grow">
              <input
                type="range"
                id="range"
                value={length}
                min={6}
                max={100}
                className="cursor-pointer"
                onChange={(e) => setLength(e.target.value)}
              />
              <label htmlFor="range">Length: {length}</label>
            </div>
            <div className="flex items-center gap-1 ">
              <input
                type="checkbox"
                id="checkbox"
                className="cursor-pointer"
                checked={numberAllowed}
                onChange={() => setNumberAllowed((prev) => !prev)}
              />
              <label htmlFor="checkbox">Numbers</label>
            </div>
            <div className="flex items-center gap-1 ">
              <input
                type="checkbox"
                id="spChar"
                className="cursor-pointer"
                checked={charAllowed}
                onChange={() => setCharAllowed((prev) => !prev)}
              />
              <label htmlFor="spChar">Special characters</label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
