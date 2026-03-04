import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// create todo
export const createTodo = createAsyncThunk(
  "todo/create",
  async (todoData, thunkAPI) => {
    try {
      const response = await axios.post(
        "https://api.freeapi.app/api/v1/todos/",
        todoData
      );
      thunkAPI.dispatch(getAllTodos())
      return response.data; // return { user, token } etc.
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  }
);

// getAll todos
export const getAllTodos = createAsyncThunk(
  "todo/getAll",
  async (todoData, thunkAPI) => {
    try {
      const response = await axios.get(
        "https://api.freeapi.app/api/v1/todos",
        todoData
      );
      return response.data; // return { user, token } etc.
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  }
);

// delete todos
export const deleteTodo = createAsyncThunk(
  "todo/delete",
  async (todoId, thunkAPI) => {
    try {
      const response = await axios.delete(
        `https://api.freeapi.app/api/v1/todos/${todoId}`,
        todoId
      );
      thunkAPI.dispatch(getAllTodos());
      return response.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  }
);

//todo status//
export const TodoStatus = createAsyncThunk(
  "todo/Status",
  async (todoId, thunkAPI) => {
    try {
      const response = await axios.patch(
        `https://api.freeapi.app/api/v1/todos/toggle/status/${todoId}`,
        todoId
      );
      thunkAPI.dispatch(getAllTodos());
      return response.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  }
);

//get single todo//
export const singleTodo = createAsyncThunk(
  "todo/single",
  async (todoId, thunkAPI) => {
    try {
      const response = await axios.get(
        `https://api.freeapi.app/api/v1/todos/${todoId}`,
        todoId
      );
      return response.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  }
);

//update todo//
export const updateTodo = createAsyncThunk(
  "todo/update",
  async (todoData, thunkAPI) => {
    try {
      const response = await axios.patch(
        `https://api.freeapi.app/api/v1/todos/${todoData.id}`,
        todoData
      );
      thunkAPI.dispatch(getAllTodos())
      return response.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  }
);
const initialState = {
  todos: [],
  todo: {},
  isLoading: false,
  error: null,
  isSuccess: null,
};

const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers:{
       resetState: (state) => {
      (state.error = null), (state.isSuccess = false), (state.message = null);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createTodo.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createTodo.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = action.payload.success;
      })
      .addCase(createTodo.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Something went wrong";
        state.isSuccess = action.payload.success;
      })
      //getAllTodos//
      .addCase(getAllTodos.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getAllTodos.fulfilled, (state, action) => {
        state.isLoading = false;
        state.todos = action.payload.data;
      })
      .addCase(getAllTodos.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Something went wrong";
      })

      .addCase(deleteTodo.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteTodo.fulfilled, (state, action) => {
        state.isLoading = false;
        state.error = null;
      })
      .addCase(deleteTodo.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Something went wrong";
      })

      .addCase(TodoStatus.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(TodoStatus.fulfilled, (state, action) => {
        state.isLoading = false;
        state.error = null;
      })
      .addCase(TodoStatus.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Something went wrong";
      })

      .addCase(singleTodo.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(singleTodo.fulfilled, (state, action) => {
        state.isLoading = false;
        state.error = null;
        state.todo = action.payload.data;
      })
      .addCase(singleTodo.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Something went wrong";
      })

      .addCase(updateTodo.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateTodo.fulfilled, (state, action) => {
        state.isLoading = false;
        state.error = null;
        state.isSuccess = action.payload.success;
      })
      .addCase(updateTodo.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Something went wrong";
        state.isSuccess = action.payload.success;
      });
  },
});

export const { resetState } = todoSlice.actions;

export default todoSlice.reducer;
