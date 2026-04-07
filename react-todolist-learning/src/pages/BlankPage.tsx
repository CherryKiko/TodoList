import React,{useEffect,useState} from 'react';

//定义这个页面接受的参数: seconds (秒数)
const BlankPage:React.FC<{seconds:number}> = ({seconds}) => {
    const [time,setTime] = useState(seconds);


  //核心逻辑:倒计时
  useEffect(()=>{
    //1.如果时间到了，就停止
    if(time <= 0) return;

    //2.开启一个定时器，每一秒减1
    const timer = setInterval(() => {
        setTime(t => t - 1);
    },1000);

    //3.重要！【清理函数】
    //离开界面时，要清除定时器，防止内存泄漏
    return () => clearInterval(timer);
  },[time]); //只要时间变了，就重新检查

 return <div>剩余：{time} 秒</div>;
};

export default BlankPage;