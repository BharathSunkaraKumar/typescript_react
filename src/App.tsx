import { useState } from 'react'
import './app.css'
import InputFeild from './components/InputFeild'
import type { Todo } from './model'
import { TodoList } from './components/TodoList'

function App() {
  const [todo, setTodo] = useState<string>("")
  const [todos, setTodos] = useState<Todo[]>([])

  const handleAdd = (e:React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if(todo) {
      setTodos([...todos, {id: Date.now(), todo, isDone: false}])
      setTodo("")
    }
  }
  console.log(todos)
  return (
    <div className="app">
      <span className="title">Todo list</span>
      <InputFeild todo={todo} setTodo={setTodo} handleAdd={handleAdd}/>
      <TodoList todos={todos} setTodos={setTodos} />
    </div>
  )
}

export default App
