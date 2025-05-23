import Lottie from "lottie-react";
import { Typewriter } from 'react-simple-typewriter';
import WhyChooseUs from "../components/WhyChooseUs";
import Bannar from "./Bannar";
import Belal from "./Belal";
import Feature from "./Feauture";

const Home = () => {
  return (
    <div className="min-h-screen -mt-4 bg-gray-50 dark:bg-gray-900 dark:text-white">
      {/* Banner Section */}
      <section className="w-full flex flex-col-reverse md:flex-row items-center justify-between px-4 gap-6">
  {/* Text Section */}
  <div className="w-full md:w-1/2 text-center mt-10 md:mt-0">
    <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-blue-600">
      <Typewriter
        words={[
          'Welcome to HobbyHub Group',
          'Find Your Passion',
          'Join Local Hobby Groups',
          'Make New Friends'
        ]}
        loop={true}
        cursor
        cursorStyle="_"
        typeSpeed={70}
        deleteSpeed={80}
        delaySpeed={1000}
      />
    </h1>
  </div>

  {/* Banner Section */}
  <div className="w-full md:w-1/2">
    <Bannar />
  </div>
</section>


      {/* Extra Sections */}
      <div className="px-4">
        <Belal />
        <Feature />
        <WhyChooseUs />
      </div>

      {/* Static Section 1 */}
      <section className="bg-gradient-to-r from-blue-100 text-black to-white py-12 text-center px-4">
        <h1 className="text-3xl md:text-4xl font-bold text-blue-600 mb-4">
          Welcome to HobbyHub
        </h1>
        <p className="text-base md:text-lg text-gray-600">
          Find your people. Fuel your passion.
        </p>
      </section>

      {/* Static Section 2 */}
      <section className="bg-blue-100 text-black py-10 px-4 text-center">
        <h2 className="text-xl md:text-2xl font-semibold mb-2">
          Build Real Friendships
        </h2>
        <p className="text-gray-700 max-w-xl mx-auto text-sm md:text-base">
          Connect with people who truly share your interests, in your local area.
        </p>
      </section>

      {/* Static Section 3 */}
      <section className="bg-white py-10 text-black px-4 text-center">
        <h2 className="text-xl md:text-2xl font-semibold mb-2">
          Organize Regular Meetups
        </h2>
        <p className="text-gray-700 max-w-xl mx-auto text-sm md:text-base">
          Create or join groups that meet online or in person, regularly or occasionally.
        </p>
      </section>
    </div>
  );
};

export default Home;
