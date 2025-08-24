import type React from "react"
import { Card } from "./Card"

interface Props {
    todos: Todo[],
    setTodos: React.Dispatch<React.SetStateAction<Todo[]>>
}
export const TodoList = ({todos, setTodos }: Props) => {
  return (
    <div className="todos">
        {
        todos.map((todo) => {
          return <Card todo={todo} key={todo.id} todos={todos} setTodos={setTodos}/>
        })
      }
    </div>
  )
}
