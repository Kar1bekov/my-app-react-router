import React from 'react';
import Gallery from './Gallery';

const City = () => {
  const cityImages = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdWibsKq0APDcVZMzY-kHuM30_Bsgz7vINVg&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnlI4X2Lx44HXLL44tDhnLxKyNJhOo0hod6g&s",
    "https://img.freepik.com/free-photo/new-york-city_649448-1679.jpg?semt=ais_hybrid&w=740&q=80",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR13yeF2JgXOFr433EylkdtuK6Gh3ZBZHkNGQ&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMMKoX6nAl6xicqVX4sa_q9tv2C4iExQozbQ&s"
  ];

  return (
    <Gallery
      title="🌆 World Cities"
      bg="linear-gradient(135deg, #4f4f87, #1c1c3c)"
      images={cityImages}
    />
  );
};

export default City;
