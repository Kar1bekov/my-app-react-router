import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Suspense, lazy } from 'react';
// import Layout from './papka/Layout.jsx';
// import City from './papka/City.jsx';
// import Cars from './papka/Cars.jsx';
// import Animals from './papka/Animals.jsx';
   
const Layout =lazy(() => import('./papka/Layout.jsx') )
const City =lazy(() => import('./papka/City.jsx') )
const Cars =lazy(() => import('./papka/Cars.jsx') )
const Animals =lazy(() => import('./papka/Animals.jsx') )
const Kino =lazy(() => import('./papka/Kino.jsx'))

function App() {
  return (
    <>
      <Layout />
      <Routes>
        <Route path="/" element={<City />} />
        <Route path="/city" element={<City />} />
        <Route path="/cars" element={<Cars />} />
        <Route path="/animals" element={<Animals />} />
        <Route path='/kino' element={<Kino/>}/>
      </Routes>
    </>
  );
}

export default App;
