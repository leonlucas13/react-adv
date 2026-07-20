import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom'
import logo from '../logo.svg'
import { LazyPage1, LazyPage2, LazyPage3 } from '../01-lazyload/pages'
import { routes } from './routes'
import { Suspense } from 'react'


export const Navigation = () => {
  return (
    <Suspense fallback={ <span>...LOADING</span>}>

  
    <Router>
      <div className="main-layout">
        <nav>
          <img src={logo} alt="React Logo" />
          <ul>

            {
              routes.map ( (route) => (
            <li key={route.path}>
              <NavLink 
              to={route.path}
              className={({ isActive }) => isActive ? 'nav-active' : ''}>
                {route.name}
                </NavLink>
            </li>

              ))
            }


  
          </ul>
        </nav>

        <Routes>

          {
            routes.map ( ({path, Component}) =>(

              <Route 
              key={path}
              path={path} 
              element={ <Component/> } />
              
            ))
          }

        </Routes>
      </div>
    </Router>
      </Suspense>
  )
}
