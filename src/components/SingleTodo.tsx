import React, { useState } from 'react'
import { Todo } from './model'
import { Edit, Trash,Check} from "lucide-react";
import './styles.css';
import TodoList from './TodoList';

type Props={
    todo:Todo;
    todos:Todo[];
    setTodos:React.Dispatch<React.SetStateAction<Todo[]>>;
}

const SingleTodo = ({todo,todos,setTodos}:Props) => {

    const [edit,setEdit]=useState<boolean>(false);
    const [editTodo,setEditTodo]=useState<string>(todo.todo);


    const handleDone=(id:number)=>{
        setTodos(
            todos.map((todo)=>todo.id===id?{...todo,isDone:!todo.isDone }:todo
        ));
    };

    const handleEdit=(e:React.FormEvent,id:number)=>{
        e.preventDefault();
        setTodos(todos.map((todo)=>(
            todo.id===id?{...todo,todo:editTodo}:todo
        )

        ));
        setEdit(false);
    }

const handleDelete=(id:number)=>{
    setTodos(todos.filter((todo)=>todo.id !==id));
};

  return (
    <form className='todos__single' onSubmit={(e)=>handleEdit(e,todo.id)}>
        {
            edit?(
                <input value={editTodo} onChange={(e)=>setEditTodo(e.target.value)} className='todos__single--text'/>
            ):(
                todo.isDone?(
            <s className="todos__singletext">{todo.todo}</s>
            ):(
            <span className="todos__singletext">{todo.todo}</span>
            )
            )
        }
       


        <div className='icon-group' onClick={()=>{
            if(!edit && !todo.isDone){
                setEdit(!edit);
            }}
        }>
          <span className="icon">
                <Edit size={20} />
        </span>

           <span className="icon" onClick={()=>handleDelete(todo.id)}>
                <Trash size={20} />
            </span>
           <span className="icon" onClick={()=>handleDone(todo.id)}>
                <Check size={20}/>
            </span> 
        </div>
    </form>
  )
}

export default SingleTodo
