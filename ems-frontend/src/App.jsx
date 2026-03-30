import './App.css'
import ListEmployeeComponents from './components/ListEmployeeComponents'
import HeaderComponent from './components/HeaderComponent'
import FooterComponent from './components/FooterComponent'
import EmployeeComponent from './components/EmployeeComponent'
import LoginComponent from './components/LoginComponent' 
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react' // 🌟 Step 1: Hooks import karya

function App() {
  // 🌟 Step 2: Theme State (LocalStorage thi load karse jethi refresh par na badlay)
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(() => {
    // Bootstrap na dark mode attribute ne set karvo
    document.documentElement.setAttribute("data-bs-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  // 🌟 Step 3: Toggle Function
  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === "light" ? "dark" : "light"));
  };

  return (
    <>
      <BrowserRouter>
        {/* 🌟 Step 4: Header ma Theme pass karyu */}
        <HeaderComponent theme={theme} toggleTheme={toggleTheme} />
          <Routes>
            <Route path='/' element = { <ListEmployeeComponents /> }></Route>
            <Route path='/employees' element = { <ListEmployeeComponents /> }></Route>
            <Route path='/add-employee' element = { <EmployeeComponent /> }></Route>
            <Route path='/edit-employee/:id' element = { <EmployeeComponent /> }></Route>
            <Route path='/login' element = { <LoginComponent /> }></Route>
          </Routes>
        <FooterComponent />
      </BrowserRouter>
    </>
  )
}

export default App