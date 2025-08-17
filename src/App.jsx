import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ListEmployeeComponent from './components/ListEmployeeComponent'
import HeaderComponent from './components/HeaderComponent'
import FooterComponent from './components/FooterComponent'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import EmployeeComponent from './components/EmployeeComponent'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <HeaderComponent/>
          <Routes>
            {/* //http://localhost:3001 */}
            <Route path='/' element = {<ListEmployeeComponent/>}></Route>
            {/* //http://localhost:3001/employees */}
            <Route path='/employees' element = {<ListEmployeeComponent/>}></Route>
            {/* //http://localhost:3001/add-employee */}
            <Route path='/add-employee' element = {<EmployeeComponent/>}></Route>
            {/* //http://localhost:3001/edit-employee/1 */}
            <Route path='/edit-employee/:id' element = {<EmployeeComponent/>}></Route>
          </Routes>
        
        <FooterComponent/>
      </BrowserRouter>
    </>
  )
}

export default App
