import React from 'react';
import ProductCard from './components/Productcard.jsx';

export default function App() {
  const Title = "XYZ";

  return (
    <div>
      <h1>Function Understanding</h1>
      <ProductCard heading={Title} />
    </div>
  );
}