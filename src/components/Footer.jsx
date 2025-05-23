import { FaFacebook, FaGithub, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-blue-100 to-green-100 dark:from-gray-800 dark:to-gray-900 text-gray-700 dark:text-gray-300 mt-10">
      <div className="max-w-6xl mx-auto px-4 py-10 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        {/* Column 1 */}
        <div>
          <h3 className="text-xl font-bold text-blue-600 mb-2">HobbyHub</h3>
          <p className="text-sm">
            Connect with hobbyists. Discover, create and join groups based on your passion.
          </p>
        </div>

        {/* Column 2 */}
        <div>
          <h4 className="text-lg font-semibold mb-2">Quick Links</h4>
          <ul className="space-y-1 text-sm">
            <li><a href="/" className="hover:text-blue-600">Home</a></li>
            <li><a href="/allgroup" className="hover:text-blue-600">AllGroups</a></li>
            <li><a href="/creategroup" className="hover:text-blue-600">Create Group</a></li>
            <li><a href="/mygroup" className="hover:text-blue-600">My Group</a></li>
          </ul>
        </div>

        {/* Column 3 */}
        <div>
          <h4 className="text-lg font-semibold mb-2">Follow Us</h4>
          <div className="flex gap-4 text-2xl">
            <a href="https://www.facebook.com/belal.khan.203198/" target="_blank" rel="noreferrer" className="hover:text-blue-700">
             <FaFacebook />
            </a>
            <a href="https://www.youtube.com/" target="_blank" rel="noreferrer" className="hover:text-sky-500">
             <FaYoutube />
            </a>
            <a href="https://github.com/" target="_blank" rel="noreferrer" className="hover:text-black dark:hover:text-white">
           <FaGithub />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-300 dark:border-gray-700 mt-6 pt-4 text-center text-sm">
        &copy; {new Date().getFullYear()} HobbyHub. All rights reserved.Developer by Belal khan
      </div>
    </footer>
  );
};

export default Footer;
