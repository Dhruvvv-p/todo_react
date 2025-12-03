import React, { useState } from 'react';
import './App.css';
import InputField from './components/InputField';
import { Todo } from './components/model';
import TodoList from './components/TodoList';

// let name:string;
// name="Dhruv";

// //defining a object

// type Person={
//   name:string;
//   age:number;
// };

// let per:Person={
//   name:"Dhruv",
//   age:22,
// };

// let lotsOfPeople: Person[];

// //declaring a function

// function printName(name:string){
//   console.log(name);
// }
// printName("Dhruv");

// let na: string | number;

// na=2;

// console.log(na);



const App:React.FC=()=> {
  const [todo,setTodo]=useState<string>("");
  const [todos,setTodos]=useState<Todo[]>([]);

  const handleAdd=(e:React.FormEvent)=>{
    e.preventDefault();
    if(todo){
      setTodos([...todos,{id:Date.now(),todo,isDone:false}]);
      setTodo("");
    }
  };
console.log(todos);

  return (
    <div className='App'>
      <span className='heading'>Task Manager</span>
      <InputField todo={todo} setTodo={setTodo} handleAdd={handleAdd} />
      <TodoList todos={todos} setTodos={setTodos} />
    </div>
  );
}

export default App;
