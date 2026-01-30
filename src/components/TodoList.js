import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Task from "./Task";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import { v4 as uuid4 } from "uuid";
import { useEffect, useState, useContext, useMemo, useReducer } from "react";
import { TaskContext } from "../contexts/todoContext";
import { useToast } from "../contexts/ToastContext";
import { useTasks, useTasksDispatch } from "../contexts/todoContext";

// DIALOG

import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

export default function TodoList() {
  const { showHideToast } = useToast();
  const tasks = useTasks();
  const dispatch = useTasksDispatch();

  const [input, setInput] = useState("");
  const [toggleType, setToggleType] = useState("all");
  const [deleteDialogShow, setDeleteDialogShow] = useState(false);
  const [dialogTodo, setDialogTodo] = useState({});
  const [editDialogShow, setEditDialogShow] = useState(false);
  const [editInput, setEditInput] = useState({
    title: dialogTodo.title,
    details: dialogTodo.details,
  });

  // filtering arrays
  const completedTasks = useMemo(() => {
    return tasks.filter((task) => {
      return task.isCompleted;
    });
  }, [tasks]);

  const notCompletedTasks = useMemo(() => {
    return tasks.filter((task) => {
      return !task.isCompleted;
    });
  }, [tasks]);

  let tasksToRender = tasks;
  if (toggleType == "completed") {
    tasksToRender = completedTasks;
  } else if (toggleType == "not-completed") {
    tasksToRender = notCompletedTasks;
  } else {
    tasksToRender = tasks;
  }

  const tasksList = tasksToRender.map((task) => {
    return (
      <Task
        key={task.id}
        todos={task}
        handleDelete={handleDelete}
        handleEdit={handleEdit}
      />
    );
  });

  useEffect(() => {
    dispatch({ type: "get" });
  }, []);

  // HANDLERS
  function handleChange() {
    dispatch({ type: "added", payload: { newTitle: input } });
    setInput("");
    showHideToast("The Task Is Added");
  }

  function handleDelete(todo) {
    setDialogTodo(todo);
    setDeleteDialogShow(true);
  }

  function handleDeleteClose() {
    setDeleteDialogShow(false);
  }
  function handleDeleteConfirm() {
    dispatch({ type: "deleted", payload: dialogTodo });
    setDeleteDialogShow(false);
    showHideToast("The task is deleted");
  }

  function handleEdit(todo) {
    setDialogTodo(todo);
    setEditInput({ title: todo.title, details: todo.details });
    setEditDialogShow(true);
  }
  function handleEditClose() {
    setEditDialogShow(false);
  }
  function handleEditConfirm() {
    dispatch({
      type: "edited",
      payload: {
        id: dialogTodo.id,
        editedTitle: editInput.title,
        editedDetails: editInput.details,
      },
    });
    setEditDialogShow(false);
    showHideToast("Updated Successfully");
  }

  return (
    <>
      <Dialog
        open={deleteDialogShow}
        onClose={handleDeleteClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          Are you sure you want to delete this task?
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            If you delete this task you can't go back
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteClose}>Cancel</Button>
          <Button autoFocus onClick={handleDeleteConfirm}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog
        open={editDialogShow}
        onClose={handleEditClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          You can edit your task here
        </DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            required
            margin="dense"
            id="name"
            name="email"
            label="Title"
            fullWidth
            variant="standard"
            value={editInput.title}
            onChange={(e) => {
              setEditInput({ ...editInput, title: e.target.value });
            }}
          />
          <TextField
            autoFocus
            required
            margin="dense"
            id="name"
            name="email"
            label="Details"
            fullWidth
            variant="standard"
            value={editInput.details}
            onChange={(e) => {
              setEditInput({ ...editInput, details: e.target.value });
            }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleEditClose}>Cancel</Button>
          <Button autoFocus onClick={handleEditConfirm}>
            Edit
          </Button>
        </DialogActions>
      </Dialog>
      <Container maxWidth="sm">
        <Card sx={{ minWidth: 275, maxHeight: "80vh", overflow: "scroll" }}>
          <CardContent>
            <Typography variant="h2" style={{ fontWeight: "bold" }}>
              My Tasks
            </Typography>
            <Divider />
            {/* OPTIONS FILTER */}
            <ToggleButtonGroup
              style={{ marginTop: "30px" }}
              exclusive
              aria-label="text alignment"
              value={toggleType}
              onChange={(e) => {
                setToggleType(e.target.value);
              }}
              color="primary  "
            >
              <ToggleButton value="not-completed" aria-label="left aligned">
                Not Done
              </ToggleButton>
              <ToggleButton value="completed" aria-label="centered">
                Done
              </ToggleButton>
              <ToggleButton value="all" aria-label="right aligned">
                All
              </ToggleButton>
            </ToggleButtonGroup>
            {/* ==== END OPTION FILTER ==== */}
            {/* ALL TODOS */}
            {tasksList}
            {/* ==== ALL TODOS ==== */}
            {/* === INPUT AND ADD === */}
            <Grid container style={{ marginTop: "20px" }} spacing={2}>
              <Grid
                display={"flex"}
                alignItems={"center"}
                justifyContent={"space-around"}
                item
                size={4}
              >
                <Button
                  disabled={input.length == 0}
                  style={{
                    width: "100%",
                    height: "100%",
                    backgroundColor: "primary",
                  }}
                  variant="contained"
                  onClick={() => {
                    handleChange();
                  }}
                >
                  Add
                </Button>
              </Grid>
              <Grid
                display={"flex"}
                alignItems={"center"}
                justifyContent={"space-around"}
                item
                size={8}
              >
                <TextField
                  style={{ width: "100%" }}
                  id="outlined-basic"
                  label="Task Label"
                  variant="outlined"
                  value={input}
                  onChange={(e) => {
                    setInput(e.target.value);
                  }}
                />
              </Grid>
            </Grid>
            {/* === INPUT AND ADD === */}
          </CardContent>
        </Card>
      </Container>
    </>
  );
}
