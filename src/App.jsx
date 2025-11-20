import { useState, useCallback, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState('')

  // Generate the Password 
  const passwordGenerator = useCallback(() => {
    let pass = ''
    let str = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'

    if (numberAllowed) str += "0123456789"
    if (charAllowed) str += "!@#$%&*"

    for (let i = 0; i < length; i++) {
      let charIndex = Math.floor(Math.random() * str.length)
      pass += str.charAt(charIndex)
    }
    
    setPassword(pass)
  }, [length, numberAllowed, charAllowed])

  // Call passwordGenerator when dependencies change
  useEffect(() => {
    passwordGenerator()
  }, [passwordGenerator])


  const passwordRef = useRef(null)

const copyPassToClip = useCallback(()=>{
passwordRef.current?.select()
passwordRef.current?.setSelectionRange(0,30)


window.navigator.clipboard.writeText(password)
},[password])


  

  return (
    <>
      <div className="min-h-screen bg-gray-600 p-8">
        <h1 className="text-4xl font-bold text-white-600 mb-4 text-center ">Password Generator</h1>
        <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-lg">
          <div className="flex shadow rounded-lg overflow-hidden mb-4  ">
          <input ref={passwordRef} type="text" value={password} className=' bg-black text-white outline-none w-full py-1 px-3' readOnly placeholder='Password'/>
          <button onClick={copyPassToClip} className='outline-none rounded-md   bg-blue-600 active:bg-blue-300   text-white px-3 py-.5  shrink-0' > copy</button>
          
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">
              Length: {length}
            </label>
            <input
              type="range"
              min="6"
              max="30"
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
              className="w-full curser-pointer"
            />
          </div>
          
          <div className="flex items-center mb-4">
            <input
              type="checkbox"
              id="numberAllowed"
              checked={numberAllowed}
              onChange={(e) =>{ setNumberAllowed((prev)=>!prev)}}
              className="mr-2"
            />
            <label htmlFor="numberAllowed" className="text-gray-700">
              Numbers
            </label>
          </div>
          
          <div className="flex items-center mb-4">
            <input
              type="checkbox"
              id="charAllowed"
              checked={charAllowed}
              onChange={(e) => setCharAllowed(e.target.checked)}
              className="mr-2"
            />
            <label htmlFor="charAllowed" className="text-gray-700">
              Special Characters
            </label>
          </div>
          
          <button
            onClick={passwordGenerator}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            Generate Password
          </button>
        </div>
      </div>
    
    </>
  )
}

export default App
