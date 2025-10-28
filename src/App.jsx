import { createBrowserRouter, Route, RouterProvider, createRoutesFromElements } from 'react-router-dom';
import './App.css';
import LayoutOne from './Layout/LayoutOne';
import Home from './Pages/Home/Home';
import About from './Pages/About/About';
import Contact from './Pages/Contact/Contact';
import Blog from './Pages/Blog/Blog';
import Details from './Pages/Details/Details';
import Notfound from './Pages/Notfound/Notfound';
import Signin from './Pages/SignIn/Signin';
import Signup from './Pages/signup/Signup';

function App() {
  const myroute = createBrowserRouter(
    createRoutesFromElements(
      <>
      <Route path='/' element={<LayoutOne />}>
        <Route index element={<Home />} />
        <Route path='about' element={<About/>}/>
        <Route path='contact' element={<Contact/>}/>
        <Route path='blog' element={<Blog/>}/>
        <Route path='details' element={<Details/>}/>
        <Route path='*' element={<Notfound/>}/>
      </Route>
      <Route path='/signin' element={<Signin/>}/>
      <Route path='/signup' element={<Signup/>}/>
      </>
    )
  );

  return (
    <>
      <RouterProvider router={myroute} />
    </>
  );
}

export default App;
