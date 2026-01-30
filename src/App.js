import "./App.css";
import TodoList from "./components/TodoList";
import { createTheme, ThemeProvider } from "@mui/material/styles";

import { ToastProvider } from "./contexts/ToastContext";
import { TasksProvider } from "./contexts/todoContext";

const theme = createTheme({
  typography: {
    fontFamily: ["Oswald"],
  },
  palette: {
    primary: {
      main: "#ffab00",
      light: "#F5EBFF",
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <TasksProvider>
        <ToastProvider>
          <div
            className="App"
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: "#3e2723",
              height: "100vh",
            }}
          >
            <TodoList />
          </div>
        </ToastProvider>
      </TasksProvider>
    </ThemeProvider>
  );
}

export default App;
