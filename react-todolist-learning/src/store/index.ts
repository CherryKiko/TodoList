import {configureStore} from '@reduxjs/toolkit'
import todoReducer from './todoSlice'

//创建 Redux Store
export const store = configureStore({
    reducer:{
     //这里定义 state 的切片名称
     //state.todos 就会对应 todoReducer 管理的数据
      todos:todoReducer
    }
})

//导出类型,供Typescript 使用
export type RootState = ReturnType<typeof store.getState>
//AppDispatch:dispatch 函数的类型
export type AppDispatch = typeof store.dispatch