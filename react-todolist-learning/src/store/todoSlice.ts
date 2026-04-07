import {createSlice,createAsyncThunk} from '@reduxjs/toolkit'
import type {PayloadAction} from '@reduxjs/toolkit'

  //定义 Todo 项的类型
  export interface TodoItem{
    id:string
    title:string
    completed:boolean
    createdAt:Date
}

  //定义整个slice的状态类型
  interface TodoState{
    todos: TodoItem[]
    status:'idle'|'loading'|'succeeded'|'failed'
    error: string|null
}
  //初始状态
  const initialState:TodoState = {
    todos:[],
    status:'idle',
    error:null
  } 

  //异步加载todos(从localStorage)
  export const fetchTodos = createAsyncThunk(
    'todos/fetchTodos',
    async () => {
      const savedTodos = localStorage.getItem('redux-todos')
      if(savedTodos){
        const parsedTodos = JSON.parse(savedTodos,(key,value)=>
        key === 'createdAt'? new Date(value) : value
      )
      return parsedTodos
      }
      return []
    }
  )

  //创建slice
  const todoSlice = createSlice({
    name:'todos',
    initialState,
    reducers:{
      //添加Todo
      addTodo:(state,action:PayloadAction<string>) => {
        const newTodo : TodoItem = {
          id:Date.now().toString(),
          title:action.payload,
          completed:false,
          createdAt:new Date()
        }
        state.todos.push(newTodo)
        localStorage.setItem('redux-todos',JSON.stringify(state.todos))
      },
      
      //切换完成状态
      toggleTodo:(state,action:PayloadAction<string>) => {
        const todo = state.todos.find(t => t.id === action.payload)
        if(todo){
          todo.completed = !todo.completed
          localStorage.setItem('redux-todos',JSON.stringify(state.todos))
        }
      },

      //删除Todo
      deleteTodo:(state,action:PayloadAction<string>) => {
        state.todos = state.todos.filter(todo => todo.id !== action.payload)
        localStorage.setItem('redux-todos',JSON.stringify(state.todos))
      },

      //更新Todo内容
      updateTodo:(state,action:PayloadAction<{id:string,title:string}>) => {
        const todo = state.todos.find(t => t.id === action.payload.id)
        if(todo){
          todo.title = action.payload.title
          localStorage.setItem('redux-todos',JSON.stringify(state.todos))
        }
      },

      //清楚已完成
      clearCompleted:(state) => {
        state.todos = state.todos.filter(todo => !todo.completed)
        localStorage.setItem('redux-todos',JSON.stringify(state.todos))
      }
    },
    extraReducers:(builder) => {
      builder
      .addCase(fetchTodos.pending,(state) => {
        state.status = 'loading'
      })
      .addCase(fetchTodos.fulfilled,(state,action) => {
        state.status = 'succeeded'
        state.todos = action.payload
      })
      .addCase(fetchTodos.rejected,(state,action) => {
        state.status = 'failed'
        state.error = action.error.message || null
      })
    }
  })

  export const { addTodo, toggleTodo, deleteTodo, updateTodo, clearCompleted } = todoSlice.actions
  export default todoSlice.reducer
