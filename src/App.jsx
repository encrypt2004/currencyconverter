import { useState } from "react"
import InputBox from "./components/inputBox"
import useCurrencyInfo from "./hooks/useCurrencyInfo"


function App() {
  const [from,setFrom]=useState("usd")
  const [to,setTo]=useState("inr")
  const [amount,setAmount]=useState("")
  const [convertedAmount,setConvertedAmount]=useState("")
  const currencyinfo=useCurrencyInfo(from)
  const options=Object.keys(currencyinfo)
  function swap(){
    setFrom(to)
    setTo(from)
    setAmount(convertedAmount)
    setConvertedAmount(amount)
  }
  return (
    <div className="w-full h-screen flex justify-center items-center bg-cover "   style={{backgroundImage:`url('https://images.pexels.com/photos/3532540/pexels-photo-3532540.jpeg')`}}>
        <div className="w-1/3 p-4 flex flex-col gap-2 border-black backdrop-blur-md rounded-2xl ">
          <div className="relative flex flex-col gap-2">
            <InputBox amount={amount} onAmountChange={(amount)=>{setAmount(amount)}} currency={from} OnCurrencyChange={(currency)=>{setFrom(currency)}} currencyOptions={options} enableDisable={false}/>
            <InputBox amount={convertedAmount} currency={to} OnCurrencyChange={(currency)=>{setTo(currency)}} currencyOptions={options} enableDisable={true}/>
            <button className="text-white bg-blue-600 rounded-lg p-2 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" onClick={()=>{swap()}}>Swap</button>
          </div>
          <div className="text-center bg-blue-600 p-2 rounded-2xl" onClick={()=>{
            setConvertedAmount(amount*currencyinfo[to])
          }}>Convert {from.toUpperCase()} to {to.toUpperCase()}</div>
        </div>


    </div>

  )
}

export default App
