import React, { useState } from 'react';

interface CarouselProps {
  images: string[];
}

const Carousel: React.FC<CarouselProps> = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const goToPrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  return (
    <div className="relative">
      <button
        onClick={goToPrev}
        className="absolute left-0 bg-white text-black p-2"
        aria-label="Previous Image"
      >
        &lt;
      </button>
      <img src={images[currentIndex]} alt="Carousel" className="w-full h-auto" />
      <button
        onClick={goToNext}
        className="absolute right-0 bg-white text-black p-2"
        aria-label="Next Image"
      >
        &gt;
      </button>
    </div>
  );
};

export default Carousel;
