import React from 'react';
import Gallery from './Gallery';

const Animals = () => {
  const animalImages = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREDPp1-pC4zFRX8GlRdQBv2dJhbsohFlHMgA&s",
    "https://www.aaha.org/wp-content/uploads/2024/03/b5e516f1655346558958c939e85de37a.jpg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_RbrckvdPqCeXq4VgzYgS7qD_kE2XuGErIw&s",
    "https://cdn.britannica.com/94/494-050-A674AD3A/Fallow-deer-dama-dama.jpg",
    "https://www.animalsasia.org/wp-content/uploads/2025/09/princess-1440x630-ra.webp"
  ];

  return (
    <Gallery
      title="🐾 Wild Animals"
      bg="linear-gradient(135deg, #4b0082, #000000)"
      images={animalImages}
    />
  );
};

export default Animals;
