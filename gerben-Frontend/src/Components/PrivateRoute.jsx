// src/components/PrivateRoute.jsx
import { Navigate, Outlet, useLocation } from 'react-router-dom'; // 👈 3 en 4
import { useAuth } from '../contexts/auth'; // 👈 2

// 👇 1
export default function PrivateRoute() {
  const { ready, isAuthed, isSeller, isAdmin } = useAuth(); // 👈 2
  const { pathname } = useLocation(); // 👈 4
  console.log('isSeller', isSeller, 'isAdmin', isAdmin);

  // 👇 2
  if (!ready) {
    return (
      <div className='container'>
        <div className='row'>
          <div className='col-12'>
            <h1>Loading...</h1>
            <p>
              Please wait while we are checking your credentials and loading the
              application.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 👇 3
  if (isAuthed) {
    return <Outlet />;
  }

  return <Navigate replace to={`/login?redirect=${pathname}`} />; // 👈 4
}

export function RequireSeller() {
  const { ready, isAuthed, isSeller, isAdmin } = useAuth();
  const { pathname } = useLocation();
  //wait a half a second

  if (!ready) {
    return (
      <div className='container'>
        <div className='row'>
          <div className='col-12'>
            <h1>Loading...</h1>
            <p>
              Please wait while we are checking your credentials and loading the
              application.
            </p>
          </div>
        </div>
      </div>
    );
  }
  console.log('eklfjseklmfjeskljfkl')
  console.log('isSeleeeeeeeeeler', isSeller, 'isAdmin', isAdmin);

  if (isAuthed && (isSeller || isAdmin)) {
    return <Outlet />;
  }
  alert('You are not authorized to access this page');
  return <Navigate replace to={`/home`} />;
}

export function requireAdmin() {
  const { ready, isAuthed, isAdmin } = useAuth();
  const { pathname } = useLocation();

  if (!ready) {
    return (
      <div className='container'>
        <div className='row'>
          <div className='col-12'>
            <h1>Loading...</h1>
            <p>
              Please wait while we are checking your credentials and loading the
              application.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (isAuthed && isAdmin) {
    return <Outlet />;
  }

  return <Navigate replace to={`/login?redirect=${pathname}`} />;
}
