import {
  Box,
  Button,
  Typography,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import {
  createTodo,
  updateTodo,
  singleTodo,
  resetState,
} from "../Redux/todoSlice";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";

function CreateTodos({ open, onClose,id }) {
  const dispatch = useDispatch();
  const { todo, isSuccess } = useSelector((state) => state.todo);

  const validationSchema = Yup.object({
    title: Yup.string().required("Title is required"),
    description: Yup.string().required("Description is required"),
  });

  useEffect(() => {
    if (isSuccess) {
      onClose(); // modal close kar do
      dispatch(resetState());
    }
  }, [isSuccess, dispatch, onClose]);

  useEffect(() => {
    if (id) dispatch(singleTodo(id));
  }, [id, dispatch]);

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{id ? "Update" : "Create"} Todo</DialogTitle>
      <DialogContent>
        <Formik
          enableReinitialize
          initialValues={{
            title: id && todo ? todo.title : "",
            description: id && todo ? todo.description : "",
          }}
          validationSchema={validationSchema}
          onSubmit={(values) => {
            const { title, description } = values;
            if (id) dispatch(updateTodo({ title, description, id }));
            else dispatch(createTodo({ title, description }));
          }}
        >
          {({ errors, touched }) => (
            <Form>
              <Field
                as={TextField}
                name="title"
                fullWidth
                label="Title"
                margin="normal"
                error={touched.title && Boolean(errors.title)}
                helperText={touched.title && errors.title}
              />
              <Field
                as={TextField}
                name="description"
                fullWidth
                label="Description"
                variant="outlined"
                margin="normal"
                multiline
                rows={3}
                error={touched.description && Boolean(errors.description)}
                helperText={touched.description && errors.description}
              />
              <DialogActions>
                <Button onClick={onClose}>Cancel</Button>
                <Button type="submit" variant="contained" color="primary">
                  {id ? "Update" : "Create"}
                </Button>
              </DialogActions>
            </Form>
          )}
        </Formik>
      </DialogContent>
    </Dialog>
  );
}

export default CreateTodos;
