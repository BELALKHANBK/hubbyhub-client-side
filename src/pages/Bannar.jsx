import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from "react-responsive-carousel";

const Bannar = () => {
  return (
    <div className="mt-4 p-4 sm:p-6 md:p-8 max-w-7xl mx-auto overflow-hidden">
      <Carousel
        autoPlay
        infiniteLoop
        interval={4000}
        showStatus={false}
        showThumbs={false}
        showArrows={true}
        className="rounded-xl shadow-lg"
      >
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1557682250-33bd709cbe85"
            alt="Drawing & Painting"
            className="w-full h-[180px] sm:h-[250px] md:h-[350px] lg:h-[450px] object-cover rounded-xl"
          />
          <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white px-4 py-2 rounded text-xs sm:text-sm md:text-base">
             Express your creativity with local artists!
          </div>
        </div>
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d"
            alt="Hiking"
            className="w-full h-[180px] sm:h-[250px] md:h-[350px] lg:h-[450px] object-cover rounded-xl"
          />
          <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white px-4 py-2 rounded text-xs sm:text-sm md:text-base">
             Explore nature with weekend hiking groups!
          </div>
        </div>
        <div className="relative">
          <img
            src="https://i.ibb.co/Q3L3WCBR/download.jpg"
            alt="Gaming"
            className="w-full h-[180px] sm:h-[250px] md:h-[350px] lg:h-[450px] object-cover rounded-xl"
          />
          <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white px-4 py-2 rounded text-xs sm:text-sm md:text-base">
             Meet fellow gamers and play together!
          </div>
        </div>
      </Carousel>
    </div>
  );
};

export default Bannar;
