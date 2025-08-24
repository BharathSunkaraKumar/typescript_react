import type React from "react"
import { useRef } from "react"

interface Props {
    todo: string,
    setTodo: React.Dispatch<React.SetStateAction<string>>,
    handleAdd: (e:React.FormEvent<HTMLFormElement>) => void
}

const InputFeild = ({todo, setTodo, handleAdd}: Props) => {
  const inputRef = useRef<HTMLInputElement>(null)
  return (
    <div>
        <form className="input" onSubmit={(e)=>{
          handleAdd(e)
          inputRef.current?.blur( )
        }}>
            <input ref={inputRef} value={todo} onChange={(e)=> setTodo(e.target.value)} type="text" placeholder="Enter a todo" className="inputfiled"/>
            <button  className="input_submit" type="submit">Add</button>
        </form>
    </div>
  )
}

export default InputFeild