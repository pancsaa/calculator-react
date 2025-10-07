import React, { useEffect, useRef, useState } from 'react'

const Calculator = () => {
    const [n1, setN1] = useState<number | string>("");
    const [n2, setN2] = useState<number | string>("");
    const [op, setOp] = useState<string>("");
    const [result, setResult] = useState<number | string | null>("");

    const n1Ref = useRef<HTMLInputElement | null>(null);
    const n2Ref = useRef<HTMLInputElement | null>(null);
    const opRef = useRef<HTMLSelectElement | null>(null);


    useEffect(() => {
        n1Ref.current?.focus()
    },[result])

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault(); //A request funkciot tiltjuk
        //toDo
        if (n2 === "") {
            alert("Please fill out the form completely!")
            n2Ref.current?.focus()
            return;
        } if (op === "") {
            alert("Please fill out the whole form!")
            opRef.current?.focus()
            return;
        } if (n1 === "") {
            alert("Please fill out the form completely!")
            n1Ref.current?.focus()
            return;
        }
        let calcResult;
        let num1 = Number(n1)
        let num2 = Number(n2)

        switch (op) {
            case "+": calcResult = num1 + num2;
                break;
            case "-": calcResult = num1 - num2;
                break;
            case "*": calcResult = num1 * num2;
                break;
            case "/":
                calcResult = num2 === 0 ? null : num1 / num2;
                break;
            default: calcResult = null;
                break
        }
        setResult(calcResult)
    }

    const handlereset=()=>{
        setN1("");
        setN2("");
        setOp("");
        setResult("");
    }

    return (
        <form className='w-[60vw] flex flex-col gap-5 items-center bg-pink-900 border-black rounded-md' onSubmit={handleSubmit}>
            <article>
                <input type="number" placeholder='first-num' className='font-serif text-2xl p-1 text-center border-amber-50 text-white' onChange={e => setN1(e.target.value === "" ? "" : Number(e.target.value))} ref={n1Ref} value={n1}/>
                <select className='font-serif text-2xl text-center p-1' onChange={e => setOp(e.target.value)} ref={opRef} value={op}>
                    <option value="">Művelet</option>
                    <option value="+">+</option>
                    <option value="-">-</option>
                    <option value="*">*</option>
                    <option value="/">/</option>
                </select>
                <input type="number" placeholder='second-num' className=' font-serif text-2xl p-1 text-center border-amber-50 text-white' onChange={e => setN2(e.target.value === "" ? "" : Number(e.target.value))} ref={n2Ref} value={n2}/>
                <input type="number" readOnly placeholder='result' className=' font-serif text-2xl p-1 text-center border-amber-50 text-white' value={result === null ? "" : result} />
            </article>
            <div className="buttons flex justify-around gap-6 w-full">
                <button type='submit' className='font-serif px-1 py-1 rounded-md bg-amber-50 text-lg hover:bg-black hover:text-white shadow-md shadow-black cursor-pointer w-full'>Count</button>
                <button type='button' className='font-serif px-1 py-1 rounded-md bg-amber-50 text-lg hover:bg-black hover:text-white shadow-md shadow-black cursor-pointer w-full' onClick={handlereset}>Delete</button>
            </div>
        </form>
    )
}

export default Calculator