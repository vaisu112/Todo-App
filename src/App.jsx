import React from 'react';
import { BrowserRouter,Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import AllTodos from './Pages/AllTodos'
import CreateTodo from './Pages/CreateTodo'
import Example from './Pages/Example';
function App() {
  
  return (
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path="/" element={<AllTodos />} />
      <Route path="/example" element={<Example />} />
      <Route path="/createTodo" element={<CreateTodo/>}/>
      <Route path="/updateTodo/:id" element={<CreateTodo/>}/>
    </Routes>
    <Footer/>
    </BrowserRouter>
  );
}
export default App
