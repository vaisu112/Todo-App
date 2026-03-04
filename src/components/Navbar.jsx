import React, {useEffect, useState} from "react";

import { AppBar, Toolbar, Typography, Button, IconButton } from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { resetState } from "../Redux/todoSlice";
import CreateIcon from '@mui/icons-material/Create';
import CreateTodoPopup from './CreateTodoPopup'

function Navbar() {
  const navigate = useNavigate();
  const [open,setOpen]=useState(false)



 
  return (
    <AppBar sx={{bgcolor:"#dcdcdc", color:"black"}} position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          {" "}
          Todo
        </Typography>
        <Button onClick={()=>setOpen(true)}>
          Create
        </Button>
        
      </Toolbar>
      <CreateTodoPopup open={open} onClose={()=>setOpen(false)}/>
    </AppBar>
  );
}

export default Navbar;
