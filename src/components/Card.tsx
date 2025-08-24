import React, { useState } from 'react'
import { AiFillDelete, AiFillEdit } from "react-icons/ai";
import { MdDone } from "react-icons/md";


type Props = {
    todo: Todo, 
    todos: Todo[],
    setTodos: React.Dispatch<React.SetStateAction<Todo[]>>
}

export const Card = ({todo, todos, setTodos}: Props) => {
    type EditTod = {
        isedit: boolean;
        id: string;
    };
   const [editTodo, setEditTodo] = useState<EditTod>({
        isedit: false,
        id: ""
    });
   const [editingTodos, setEditingTodos] = useState<{
    id: number,
    todo: string,
   }>({})
    const handleDone = (id:number) => {
        setTodos(
            todos.map((todo) => {
                return todo.id === id ? {...todo, isDone: !todo.isDone} : todo
            })
        )
    }
    const hanldDelete = (id:number) => {
        setTodos(
            todos.filter((todo) => {
                return todo.id !== id
            })
        )
    }
    const hanldEdit = (id:number) => {
        let findId = id.toString()
        setEditTodo({
            ...editTodo,
            id: findId,
            isedit: true
        })
        let editingTodo = todos.find((e) => {
            return e.id == findId
        })
        setEditingTodos({
            ...editingTodos,
            id: editingTodo.id,
            todo: editingTodo,
        })
        
        console.log(editingTodos)
    }
  return (
    <form className='card'>
        {
            editTodo.isedit? (
                <input type='text' value={editingTodos.todo}/> 
            ) : todo.isDone ? (
                <s className='card-todo'>{todo.todo}</s>) : (
                <span className='card-todo'>{todo.todo}</span>
            )
        }
        <div>
            <span className='icon'>
                <AiFillEdit  onClick={() => {hanldEdit(todo.id)}} />
            </span>
            <span className='icon'>
                <AiFillDelete onClick={()=>{hanldDelete(todo.id)}}/>
            </span>
            <span className='icon'>
                <MdDone  onClick={()=>{handleDone(todo.id)}}/>
            </span>
        </div>
    </form>
  )
}
