import './App.css'
import Header from './Components/Header'
import ListEmployeeComponent from './Components/ListEmployeeComponent'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import EmployeeComponent from './Components/EmployeeComponent'

function App() {

  return (
    <>
      <BrowserRouter>
        <Header></Header>
        <Routes>
          <Route path='/' element={<ListEmployeeComponent />}></Route>
          <Route path='/emplist' element={<ListEmployeeComponent />}></Route>
          <Route path='/add-employee' element={<EmployeeComponent />}></Route>
          <Route path='/update-employee/:id' element={<EmployeeComponent />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App