import { Paper, Box, Button, Typography, TextField } from "@mui/material";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  createTodo,
  updateTodo,
  singleTodo,
  resetState,
} from "../Redux/todoSlice";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";

function CreateTodos() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { todo, isSuccess } = useSelector((state) => state.todo);

  const validationSchema = Yup.object({
    title: Yup.string().required("Title is required"),
    description: Yup.string().required("Description is required"),
  });

  useEffect(() => {
    if (isSuccess) {
      navigate("/");
      dispatch(resetState());
    }
  }, [isSuccess]);

  useEffect(() => {
    if (id) dispatch(singleTodo(id));
  }, [id, dispatch]);

  return (
    <Paper
      elevation={3}
      sx={{ padding: 4, maxWidth: 500, margin: "auto", mt: 5 }}
    >
      <Typography variant="h6">{id ? "Update" : "Create"} Todo</Typography>
      <Box mt={2}>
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
            dispatch(resetState());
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
                label="Description (optional)"
                variant="outlined"
                margin="normal"
                multiline
                rows={3}
                error={touched.description && Boolean(errors.description)}
                helperText={touched.description && errors.description}
              />
              <Button
                type="submit"
                variant="contained"
                color="primary"
                sx={{ mt: 2 }}
              >
                {id ? "Update" : "Create"}
              </Button>
            </Form>
          )}
        </Formik>
      </Box>
    </Paper>
  );
}

export default CreateTodos;
