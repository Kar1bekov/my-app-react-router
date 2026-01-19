import React from 'react';
import Gallery from './Gallery';

const Kino = () => {
  const cityImages = [
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS54pAw0BuQ17RMbI4TODt3_xSrCLyyzDwkHA&s",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-XgDEy-GT4tC8YlnOFi1HxUua2p2wCC5kWA&s",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSt44mJCm91d_6CtYAE8pO84i4EZScK5Cj2oA&s",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvPB96I441S9YITypp4B8ry1h3pYssxZ_0AA&s",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQetWLJt7lIGaK5EZfHSnOQpVDiX7PiF2CLpw&s"
  ];

  return (
    <Gallery
      title="Kino"
      bg="linear-gradient(135deg, #4f4f87, #1c1c3c)"
      images={cityImages}
    />
  );
};

export default Kino;
