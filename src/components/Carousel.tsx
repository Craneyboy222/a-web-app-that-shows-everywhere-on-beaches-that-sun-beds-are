import React, { useState } from 'react';

interface CarouselProps {
  images: string[];
}

const Carousel: React.FC<CarouselProps> = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = () => {
    setCurrentIndex((currentIndex + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((currentIndex - 1 + images.length) % images.length);
  };

  return (
    <div className="relative w-full">
      <img src={images[currentIndex]} alt={`Carousel image ${currentIndex + 1}`} className="w-full" />
      <button onClick={prevImage} className="absolute left-0">Prev</button>
      <button onClick={nextImage} className="absolute right-0">Next</button>
    </div>
  );
};

export default Carousel;