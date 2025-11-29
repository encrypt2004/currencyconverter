function InputBox({amount,onAmountChange,currency,OnCurrencyChange,currencyOptions=[],enableDisable}){
    return(
        <div className="flex bg-white p-2 rounded-2xl ">
            <input type="number" className="w-4/5 p-2" placeholder="amount" value={amount} onChange={(e)=>{onAmountChange && onAmountChange(e.target.value)}} disabled={enableDisable}/>
            <select name="" id="" className="w-1/5 p-2 bg-gray-300 rounded-2xl" placeholder="amount" value={currency} onChange={(e)=>{OnCurrencyChange && OnCurrencyChange(e.target.value)}} >
                {currencyOptions.map((ele)=>(<option value={ele} >{ele}</option>))}
            </select>
        </div>
    )
}
export default InputBox