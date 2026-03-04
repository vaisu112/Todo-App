import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllTodos, deleteTodo, TodoStatus } from "../Redux/todoSlice";
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import CreateTodoPopup from "../components/CreateTodoPopup";

function AllTodos() {
  const [open, setOpen] = useState(false);
  const [todoId, setTodoId] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  const [getTodos, setGetTodos] = useState([]);

  const dispatch = useDispatch();
  const { todos } = useSelector((state) => state.todo);

  useEffect(() => {
    dispatch(getAllTodos());
  }, [dispatch]);

  useEffect(() => {
    setGetTodos(todos);
  }, [todos]);

  const editHandle = (id) => {
    setTodoId(id);
    setOpen(true);
  };

  const closeHandler = () => {
    setTodoId("");
    setOpen(false);
  };

  const deleteHandler = (id) => {
    dispatch(deleteTodo(id));
  };

  const completeHandler = (id) => {
    dispatch(TodoStatus(id));
  };

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearch(value);

    if (value.trim() === "") {
      setGetTodos(todos);
    } else {
      const filteredTodos = todos.filter((item) =>
        item.title.toLowerCase().includes(value.toLowerCase())
      );
      setGetTodos(filteredTodos);
    }
  };

  const handleStatus = (e) => {
    const value = e.target.value;
    setStatus(value);

    if (value === "") {
      setGetTodos(todos);
    } else {
      const filteredTodos = todos.filter(
        (item) => item.isComplete === value
      );
      setGetTodos(filteredTodos);
    }
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}>
        <TextField
          label="Search Todo"
          type="text"
          value={search}
          onChange={handleSearch}
          sx={{ width: "300px" }}
        />
        <FormControl sx={{ minWidth: 150 }}>
          <InputLabel id="status-select-label">Status</InputLabel>
          <Select
            labelId="status-select-label"
            id="status-select"
            value={status}
            label="Status"
            onChange={handleStatus}
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value={true}>Completed</MenuItem>
            <MenuItem value={false}>Pending</MenuItem>
          </Select>
        </FormControl>
      </Box>

      <Typography variant="h4" gutterBottom>
        All Todos
      </Typography>

      <Grid container spacing={3}>
        {getTodos.map((item) => (
          <Grid item xs={12} sm={6} key={item._id}>
            <Card elevation={3}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {item.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {item.description || "No description"}
                </Typography>
                <Typography
                  variant="caption"
                  display="block"
                  color={item.isComplete ? "green" : "red"}
                  sx={{ mt: 1 }}
                >
                  {item.isComplete ? "Completed" : "Pending"}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Created at: {new Date(item.createdAt).toLocaleString()}
                </Typography>
              </CardContent>
              <Button onClick={() => editHandle(item._id)}>Edit</Button>
              <Button onClick={() => deleteHandler(item._id)}>Delete</Button>
              <Button onClick={() => completeHandler(item._id)}>
                {item.isComplete ? "Uncomplete" : "Complete"}
              </Button>
            </Card>
          </Grid>
        ))}
      </Grid>

      <CreateTodoPopup id={todoId} open={open} onClose={closeHandler} />
    </Container>
  );
}

export default AllTodos;
