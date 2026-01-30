import { v4 as uuid4 } from "uuid";

export default function reducer(currentTasks, action) {
  switch (action.type) {
    case "added": {
      const newTodo = {
        id: uuid4(),
        title: action.payload.newTitle,
        details: "",
        isCompleted: false,
      };
      const updatedTasks = [...currentTasks, newTodo];
      localStorage.setItem("todos", JSON.stringify(updatedTasks));

      return updatedTasks;
    }
    case "deleted": {
      const updatedTasks = currentTasks.filter((task) => {
        return action.payload.id !== task.id;
      });
      localStorage.setItem("todos", JSON.stringify(updatedTasks));
      return updatedTasks;
    }
    case "edited": {
      const updatedTasks = currentTasks.map((task) => {
        if (task.id == action.payload.id) {
          return {
            ...task,
            title: action.payload.editedTitle,
            details: action.payload.editedDetails,
          };
        } else {
          return task;
        }
      });
      localStorage.setItem("todos", JSON.stringify(updatedTasks));
      return updatedTasks;
    }
    case "get": {
      const storageTodos = JSON.parse(localStorage.getItem("todos")) ?? [];
      return storageTodos;
    }
    case "checked": {
      const updatedTasks = currentTasks.map((task) => {
        if (action.payload.id == task.id) {
          return { ...task, isCompleted: !task.isCompleted };
        }
        return task;
      });
      localStorage.setItem("todos", JSON.stringify(updatedTasks));
      return updatedTasks;
    }
    default: {
      throw Error("error" + action.type);
    }
  }
}
