import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import { useTasks, useTasksDispatch } from "../contexts/todoContext";
import { useToast } from "../contexts/ToastContext";

// ICONS
import IconButton from "@mui/material/IconButton";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import CheckIcon from "@mui/icons-material/Check";
import ModeEditOutlineOutlinedIcon from "@mui/icons-material/ModeEditOutlineOutlined";

export default function Task({ todos, handleDelete, handleEdit }) {
  const dispatch = useTasksDispatch();
  const { showHideToast } = useToast();

  // EVENT HANDLERS

  function handleCheck() {
    dispatch({ type: "checked", payload: todos });
    showHideToast("Edit is done");
  }

  return (
    <>
      <Card
        className="todoCard"
        sx={{
          minWidth: 275,
          backgroundColor: "#6d4c41",
          marginTop: 2,
          color: "white",
        }}
      >
        <CardContent>
          <Grid container spacing={2}>
            <Grid
              item
              size={4}
              display={"flex"}
              alignItems={"center"}
              justifyContent={"space-around"}
            >
              {/* BUTTONS  */}

              {/* DELETE BUTTON */}
              <IconButton
                onClick={() => {
                  handleDelete(todos);
                }}
                className="iconButton"
                aria-label="delete"
                style={{
                  backgroundColor: "white",
                  border: "3px solid #b23c17 ",
                  color: "#b23c17",
                }}
              >
                <DeleteOutlineOutlinedIcon />
              </IconButton>

              {/* === DELETE BUTTON === */}

              <IconButton
                onClick={() => {
                  handleEdit(todos);
                }}
                className="iconButton"
                aria-label="delete"
                style={{
                  backgroundColor: "white",
                  border: "3px solid #1769aa ",
                  color: "#1769aa",
                }}
              >
                <ModeEditOutlineOutlinedIcon />
              </IconButton>

              {/* CHECK BUTTON */}
              <IconButton
                onClick={() => {
                  handleCheck();
                }}
                className="iconButton"
                aria-label="delete"
                style={{
                  backgroundColor: todos.isCompleted ? "#8bc34a" : "white",
                  border: "3px solid #8bc34a ",
                  color: todos.isCompleted ? "white" : "#8bc34a",
                }}
              >
                <CheckIcon />
              </IconButton>
              {/* ==== CHECK BUTTON ==== */}

              {/* ==== BUTTONS ====  */}
            </Grid>
            <Grid item size={8}>
              <Typography
                sx={{ textAlign: "right" }}
                style={{
                  textDecoration: todos.isCompleted ? "line-through" : "none",
                }}
                variant="h5"
              >
                {todos.title}
              </Typography>
              <Typography sx={{ textAlign: "right" }} variant="h6">
                {todos.details}
              </Typography>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}
