import { Link } from "@tanstack/react-router";

const Navbar = ({ isLoggedIn, userName }) => {
  return (
    <nav className="bg-white border border-b-black sticky top-0">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Left side - Logo/Name */}
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <span className="text-xl font-bold text-blue-600">
                URL Shortener
              </span>
            </Link>
          </div>


          <div className="flex items-center">
            {isLoggedIn ? (
                <div className="flex items-center space-x-4">
                    <span className="text-gray-700">Welcome, {userName || 'User'}</span>
                    <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium">
                        Logout
                    </button>
                </div>
            ) : (
                <Link
                    to="/auth"
                  className="ml-4 px-4 py-2 rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                  Login
                </Link>
            )}
            
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
