import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import Login from './Components/Login';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './Components/Home';


function App() {
  return (
    <>
    {/* <Modals/> */}
    {/* <Signup/> */}
    {/* <Login/> */}
    {/* <BrowserRouter> */}
    <Routes>
      <Route path='/' element={<Home/>} />
    </Routes>
    {/* </BrowserRouter> */}
    </>
  )
}

export default App
