import { createContext, useContext, useReducer } from "react";
import todosReducer from "../reducers/todosReducer";

export const TaskContext = createContext([]);
export const DispatchContext = createContext(null);

export const TasksProvider = ({ children }) => {
  const [tasks, dispatch] = useReducer(todosReducer, []);
  return (
    <TaskContext.Provider value={tasks}>
      <DispatchContext.Provider value={dispatch}>
        {children}
      </DispatchContext.Provider>
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  return useContext(TaskContext);
};
export const useTasksDispatch = () => {
  return useContext(DispatchContext);
};
