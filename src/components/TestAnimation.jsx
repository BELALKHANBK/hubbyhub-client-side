// ✅ এটা ১০০% কাজ করে এমন React Awesome Reveal + Tailwind কোড
import { Slide, Fade, Zoom } from "react-awesome-reveal";

const TestAnimation = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-black text-center py-10 px-4">
      <Slide direction="left" delay={100} duration={800} triggerOnce={false}>
        <h1 className="text-4xl font-bold text-blue-600 mb-4">
          Slide Animation চলছে ✅
        </h1>
      </Slide>

      <Fade delay={300} duration={1200} triggerOnce={false}>
        <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 max-w-xl mx-auto">
          এই লেখা Fade effect দিয়ে এসেছে।
        </p>
      </Fade>

      <Zoom delay={600} duration={800} triggerOnce={false}>
        <img
          src="https://i.ibb.co/tpDSffqW/download-1.jpg"
          alt="Zoom Image"
          className="mx-auto w-60 rounded-lg shadow-lg"
        />
      </Zoom>
    </div>
  );
};

export default TestAnimation;
