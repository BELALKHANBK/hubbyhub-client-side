import WhyChooseUs from "../components/WhyChooseUs";
import Bannar from "./Bannar";
import Belal from "./Belal";
import Feature from "./Feauture";

const Home = () => {
  return (
    
    <div className="min-h-screen -mt-4 bg-gray-50">
      {/* Banner Section */}
      <div>
        <Bannar/>
        <Belal/>
        <Feature/>
        <WhyChooseUs/>
     

      </div>
      <section className="bg-gradient-to-r from-blue-100 to-white py-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-blue-600 mb-4">Welcome to HobbyHub</h1>
        <p className="text-lg text-gray-600">Find your people. Fuel your passion.</p>
      </section>

      {/* Featured Groups Section */}
      <section className="py-10 max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-semibold text-center mb-6"> Featured Groups</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {/* Each card will be dynamic later */}
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-bold text-lg">Book Club</h3>
            <p className="text-gray-600">Explore new books every month.</p>
          </div>
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-bold text-lg">Hiking Crew</h3>
            <p className="text-gray-600">Join weekend hiking adventures.</p>
          </div>
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-bold text-lg">Painting Circle</h3>
            <p className="text-gray-600">Create art with local artists.</p>
          </div>
        </div>
      </section>

      {/* Static Section 1 */}
      <section className="bg-blue-100 py-10 px-4 text-center">
        <h2 className="text-2xl font-semibold mb-2"> Build Real Friendships</h2>
        <p className="text-gray-700 max-w-xl mx-auto">Connect with people who truly share your interests, in your local area.</p>
      </section>

      {/* Static Section 2 */}
      <section className="bg-white py-10 px-4 text-center">
        <h2 className="text-2xl font-semibold mb-2"> Organize Regular Meetups</h2>
        <p className="text-gray-700 max-w-xl mx-auto">Create or join groups that meet online or in person, regularly or occasionally.</p>
      </section>
    </div>
  );
};

export default Home;
