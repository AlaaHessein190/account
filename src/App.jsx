import React from 'react';
import { createBrowserRouter, RouterProvider, Route, createRoutesFromElements } from 'react-router-dom';

import Home from './Pages/Home';
import Signup from './Pages/Signup';
import Login from './Pages/Login';
import Setting from './Pages/Setting';

const App = () => {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route>

        <Route path='/' element={<Home/>} />
       <Route path='/signup' element={<Signup />} />
       <Route path='/login' element={<Login />} />
       <Route path='/setting' element={<Setting />} />
      </Route>
    )
  );

  return (
    <RouterProvider router={router} />
  );
}

export default App;
