import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'antd/dist/reset.css'//Ant Design的重置样式，确保所有元素的样式都符合Ant Design的规范
import App from './App.tsx'
import { fetchTodos } from './store/todoSlice'
import { store } from './store'

// 初始化时加载Redux数据
store.dispatch(fetchTodos())

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
