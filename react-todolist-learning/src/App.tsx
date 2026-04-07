import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { Tabs } from 'antd';
import TodoList from './pages/TodoList';
import FormPage from './pages/FormPage';
import BlankPage from './pages/BlankPage';
import { TodoProvider } from './store/todoContext';
import { Provider } from 'react-redux';
import { store } from './store';
import './App.css';

  //导航组件,使用 Ant Design 的 Tabs
  const Navigation = () => {
    const location = useLocation()//拿到当前路由路径
    const navigate = useNavigate()//拿到导航函数

  //定义导航菜单有哪些选项
  const items = [
    {key:'/',label:'Todo List'},
    {key:'/form',label:'表单示例'},
    {key:'/blank',label:'空白页面'}
  ];

  return(
    <Tabs 
      activeKey={location.pathname}//当前哪个标签亮着，取决于地址栏
      items={items}
      onChange={(key)=>{
        //当你点击不同的标签，地址栏就会跟着变
        navigate(key)
      }}
      style={{marginBottom:20}}
    />
  );
 };

  //主应用内容区域
  const AppContent = () => {
    return (
      <div className="container">
        {/*顶部导航栏*/}
        <Navigation />

        {/*路由规则：决定显示哪个页面*/}
        <Routes>
          <Route path="/" element={<TodoList />} />
          <Route path="/form" element={<FormPage />} />
          <Route path="/blank" element={<BlankPage seconds={100} />} />
        </Routes>
      </div>
      );
  };

  function App(){
    return (
      <Router>
        {/* Redux的电源 */}
        <Provider store={store}>
          {/* Context的电源 */}
          <TodoProvider>
            <div className="App">
              <AppContent />
            </div>
          </TodoProvider>
        </Provider>
      </Router>
    );
  }
  
  export default App;
