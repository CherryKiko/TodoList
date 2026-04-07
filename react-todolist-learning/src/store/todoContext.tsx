import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

interface TodoItem {
    id:string 
    title:string
    completed:boolean
    createdAt:Date
}
const TodoContext = createContext<any>(undefined)
export const TodoProvider: React.FC<{ children:ReactNode}> = ({children}) => {
    const [todos,setTodos] = useState<TodoItem[]>([])
    
    //读取
    useEffect(() => {
        const savedTodos = localStorage.getItem('redux-todos')
        if(savedTodos){
            setTodos(JSON.parse(savedTodos,(key,value)=>{
              return  key === 'createdAt'? new Date(value) : value
            }))
        }
    },[])

    //写入
    useEffect(() => {
        localStorage.setItem('redux-todos',JSON.stringify(todos))
    },[todos])

    //CRUD操作
    //增加任务
    const addTodo = (title:string) => {
        const newTodo : TodoItem = {
            id:Date.now().toString(),
            title,
            completed:false,
            createdAt:new Date()
        }
         setTodos((prev) => {
            const safePrev = Array.isArray(prev) ? prev : [];
            return [...safePrev, newTodo];
        });
    };
    //切换状态
    const toggleTodo = (id:string) => {
        setTodos(prevTodos => 
            prevTodos.map(todo => 
                todo.id === id ? {
                    ...todo,
                    completed:!todo.completed
                } : todo
            )
        )
    };
    //打包环节
    const value = {
        todos,
        addTodo,
        toggleTodo,
        deleteTodo: (id: string) => setTodos(prev => prev.filter(t => t.id !== id)),
        updateTodo: (id: string, title: string) => setTodos(prev => prev.map(t => t.id === id ? {...t, title} : t)),
        clearCompleted: () => setTodos(prev => prev.filter(t => !t.completed)),
  }; 
    return (
        <TodoContext.Provider value={value}>
            {children}
        </TodoContext.Provider>
    )
}

//Hook
export const useTodoContext = () => {
    const context = useContext(TodoContext)
    if(!context){
        throw new Error('必须在 TodoProvider 里面才能使用')
    }
    return context
}
