import React, { useState } from 'react';
// 从 antd (Ant Design) 拿我们要用的按钮、输入框、列表等零件
import { List, Input, Button, Checkbox, Space, Typography, Radio, Card, message } from 'antd';
// 拿几个漂亮的图标
import { PlusOutlined, DeleteOutlined, EditOutlined } from '@ant-design/icons';

// 拿我们辛苦写的三个“取货工具”
import { useTodoStore } from '../store/todoStore'; // Zustand
import { useTodoContext } from '../store/todoContext'; // Context
import { useAppDispatch, useAppSelector } from '../store/hook'; // Redux
// 拿 Redux 的动作指令
import { addTodo, toggleTodo, deleteTodo, updateTodo, clearCompleted } from '../store/todoSlice';

const { Title, Text } = Typography;
const { Search } = Input;

//定义三个选项的名字,三者选一
type StateManagementType = 'zustand' | 'context' | 'redux'

// 定义 Todo 项的类型
interface TodoItem {
  id: string;
  title: string;
  completed: boolean;
  createdAt: Date | string;
}

// 定义 store 的类型
interface TodoStore {
  todos: TodoItem[];
  addTodo: (title: string) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  updateTodo: (id: string, title: string) => void;
  clearCompleted: () => void;
}

const TodoList: React.FC = () => {
  //1.一个局部小开关，记录当前用户选了哪种方案 默认 Zustand
  const [stateManagement, setStateManagement] = useState<StateManagementType>('zustand');

  //2.准备几个输入框用的临时状态
  const [newTodo, setNewTodo] = useState(''); //新任务的文字
  const [editingId, setEditingId] = useState<string | null>(null); //正在改的任务的id
  const [editingText, setEditingText] = useState(''); //改成什么文字

  //拿 Zustand 的货
  const zustandStore = useTodoStore();
  //拿 Context 的货
  const contextStore = useTodoContext();
  //拿 Redux 的货
  const reduxTodos = useAppSelector((state) => state.todos.todos);
  const dispatch = useAppDispatch(); //Redux 的动作指令

  //【核心逻辑】根据开关，决定用那套数据和动作
  const getStore = (): TodoStore => {
    switch (stateManagement) {
      case 'zustand':
        return zustandStore;
      case 'context':
        return contextStore;
      case 'redux':
        return {
          todos: reduxTodos,
          addTodo: (title: string) => dispatch(addTodo(title)),
          toggleTodo: (id: string) => dispatch(toggleTodo(id)),
          deleteTodo: (id: string) => dispatch(deleteTodo(id)),
          updateTodo: (id: string, title: string) => dispatch(updateTodo({ id, title })),
          clearCompleted: () => dispatch(clearCompleted()),
        };
      default:
        return zustandStore;
    }
  };
  
  //统一结构出来，后面写页面就不用管是哪套方案了
  const { todos, addTodo: addTodoMethod, toggleTodo: toggleTodoMethod, deleteTodo: deleteTodoMethod, updateTodo: updateTodoMethod, clearCompleted: clearCompletedMethod } = getStore();


    //1.处理“添加任务”动作
    const handleAddTodo = () => {
        if(newTodo.trim()){
            addTodoMethod(newTodo);//调用添加方法
            setNewTodo('');//添加完后，清空输入框
            message.success('任务添加成功')//弹出成功提示窗口
        }else{
            message.error('任务内容不能为空')//如果没写字就提示错误
        }
    };

    //2.处理“点下编辑按钮”那一刻
    const handleEdit =(todo: TodoItem) => {
        setEditingId(todo.id);//记住现在是哪一行在变身
        setEditingText(todo.title);//把原来的文字填进编辑框里面
    }

    //3.处理"保存编辑"动作
    const handleSaveEdit = () => {
        if(editingText.trim() && editingId){
            updateTodoMethod(editingId,editingText)//调用修改方法
            setEditingId(null);//修改完退出编辑状态
            setEditingText('');//清空临时文字
            message.success('任务更新成功')//弹出成功提示窗口
        }else{
            message.error('任务内容不能为空')//如果没写字就提示错误
        }
    };

      // 4. 处理“取消编辑”动作（后悔药）
       const handleCancelEdit = () => {
         setEditingId(null); // 把记在心里的 ID 抹掉，退出编辑状态
         setEditingText(''); // 把还没存的临时文字擦掉
    };


    //5.计算：到底有多少个任务已经打勾了
    const completedCount = todos.filter(todo => todo.completed).length;


    //开始写网页
      return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: 20, width: '100%' }}>
      {/* 1. 大标题 */}
      <Title level={2} style={{ textAlign: 'left' }}>Todo List App</Title>

      {/* 2. 方案切换卡片 */}
      <Card style={{ marginBottom: 20 }}>
        <Space orientation="vertical" style={{ width: '100%', alignItems: 'flex-start' }}>
          {/* 单选组合：切换三种状态管理方案 */}
          <Radio.Group 
            value={stateManagement} 
            onChange={(e) => setStateManagement(e.target.value)}
            buttonStyle="solid"
            style={{ textAlign: 'left' }}
          >
            <Radio.Button value="zustand">Zustand</Radio.Button>
            <Radio.Button value="context">Context API</Radio.Button>
            <Radio.Button value="redux">Redux Toolkit</Radio.Button>
          </Radio.Group>

          {/* 输入框区域 */}
          <Space style = {{width:'100%'}}>
            <Search 
            placeholder="输入新任务"
            value={newTodo}
            onChange={(e)=>setNewTodo(e.target.value)}
            onSearch={handleAddTodo}//按回车键触发添加
            enterButton
            style={{flex:1}}
            />
            <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={handleAddTodo}//点按钮触发添加
            >
              添加
            </Button>
          </Space>

          {/*进度统计和清除按钮 */}
          <Space style ={{justifyContent:'space-between',width:'100%'}}>
            <Text type="secondary">
                已完成 {completedCount} / 总计 {todos.length}
            </Text>
            <Button
            danger
            onClick={clearCompletedMethod}
            disabled={completedCount === 0} //如果一个都没完成，按钮变灰不能点
            >
                清除已完成
            </Button>
          </Space>
          </Space>
           </Card>
         
               {/* 3. 核心列表区域 */}
      <List
        itemLayout="horizontal"
        dataSource={todos} // 告诉列表：数据源是 todos 数组
        renderItem={(todo) => ( // 就像循环一样，对每一条数据进行“加工”
          <List.Item
            // 右侧的操作按钮：编辑和删除
            actions={[
              <Button
                key="edit"
                icon={<EditOutlined />}
                onClick={() => handleEdit(todo)} // 点一下，进入编辑模式
                disabled={editingId !== null} // 如果正在改别的行，这个按钮变灰
              />,
              <Button
                key="delete"
                danger
                icon={<DeleteOutlined />}
                onClick={() => deleteTodoMethod(todo.id)} // 点一下，删除这行
              />,
            ]}
          >
            <List.Item.Meta
              // 左侧：勾选框
              avatar={
                <Checkbox 
                  checked={todo.completed} 
                  onChange={() => toggleTodoMethod(todo.id)} // 点一下，切换完成状态
                />
              }
              // 中间：标题内容（这里最精彩！）
              title={
                editingId === todo.id ? ( // 如果这行正在被编辑（变身模式）
                  <Space>
                    <Input
                      value={editingText}
                      onChange={(e) => setEditingText(e.target.value)}
                      onPressEnter={handleSaveEdit} // 按回车保存
                      autoFocus // 自动把光标点进去
                    />
                    <Button type="primary" size="small" onClick={handleSaveEdit}>
                      保存
                    </Button>
                    <Button size="small" onClick={handleCancelEdit}>
                      取消
                    </Button>
                  </Space>
                ) : ( // 如果是正常显示模式
                  <span 
                    style={{
                      textDecoration: todo.completed ? 'line-through' : 'none', // 做完了就画横线
                      opacity: todo.completed ? 0.6 : 1, // 做完了颜色变淡
                      textAlign: 'left',
                      display: 'inline-block',
                      width: '100%'
                    }}
                  >
                    {todo.title}
                  </span>
                )
              }
              // 下方：创建时间
              description={
                <Text type="secondary" style={{ fontSize: 12, textAlign: 'left', display: 'inline-block', width: '100%' }}>
                  创建于: {new Date(todo.createdAt).toLocaleString()}
                </Text>
              }
            />
          </List.Item>
        )}
        // 如果列表是空的，显示一句话
        locale={{
          emptyText: <Text type="secondary">暂无任务，开始添加吧！</Text>,
        }}
      />
    </div>
  );
};

export default TodoList;

