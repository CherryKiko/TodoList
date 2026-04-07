import { useDispatch, useSelector, type TypedUseSelectorHook } from 'react-redux';
import type { RootState, AppDispatch } from './index';

// 1. 定义一个带类型的 Dispatch（发送指令的函数）
export const useAppDispatch = () => useDispatch<AppDispatch>();

// 2. 定义一个带类型的 Selector（挑选数据的函数）
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
