import { Outlet , ScrollRestoration} from 'react-router-dom';
import Navbar from '../components/Navbar';
import { createContext } from 'react';

export const ThemeContext = createContext();

export default function Layout() {
  return (
    <ThemeContext.Provider value={{ theme: 'dark' }}>

    <div className='container-xl bg-dark' >
      <Navbar />
      <Outlet />
      <ScrollRestoration /> 
    </div>
    </ThemeContext.Provider>


  );
}
