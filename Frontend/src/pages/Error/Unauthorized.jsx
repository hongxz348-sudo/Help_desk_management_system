import { useNavigate } from 'react-router-dom';
import { FaLock } from 'react-icons/fa';

const Unauthorized = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6 font-sans">
      <div className="text-center max-w-sm">

        <div className="flex justify-center text-gray-600 mb-4">
          <FaLock className="text-6xl font-extralight animate-pulse" />
        </div>

        <h1 className="text-6xl font-extrabold text-gray-400 tracking-wide select-none">
          401
        </h1>

        <h2 className="text-xl font-medium text-gray-800 mt-4 mb-2">
          Access Denied
        </h2>
        <p className="text-sm text-gray-500 mb-8 leading-relaxed">
          You don't have permission to access this page. Please log in with an authorized account.
        </p>
        <button
          onClick={() => navigate('/')}
          className="inline-flex items-center justify-center px-5 py-2.5 bg-gray-900 hover:bg-gray-800 text-white rounded-lg text-sm font-medium transition-all duration-200 shadow-sm cursor-pointer"
        >
          Go to Login
        </button>
      </div>
    </div>
  );
};

export default Unauthorized;