import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from "react-responsive-carousel";


const Bannar = () => {

  
  return (


  
    <div className="mt-4 p-8 max-w-6xl mx-auto px-4">
          {/* Theme Toggle Button */}
    
    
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
            className="h-[400px] w-60 object-cover rounded-5xl"
          />
          <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white px-4 py-2 rounded">
             Express your creativity with local artists!
          </div>
        </div>
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d"
            alt="Hiking"
            className="h-[400px] w-full object-cover rounded-xl"
          />
          <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white px-4 py-2 rounded">
             Explore nature with weekend hiking groups!
          </div>
        </div>
        <div className="relative">
          <img
            src="https://i.ibb.co/Q3L3WCBR/download.jpg"
            alt="Gaming"
            className="h-[400px] w-full object-cover rounded-xl"
          />
          <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white px-4 py-2 rounded">
             Meet fellow gamers and play together!
          </div>
        </div>
      </Carousel>
    </div>
  );
};

export default Bannar;
