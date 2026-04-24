import { Link } from "react-router-dom";
import useAuth from "../api/useAuth";

export default function Home() {
  const { user, loading } = useAuth();

  if (loading)
    return (
      <div className="flex items-center justify-center h-screen bg-red-50">
        <p className="text-lg font-semibold animate-pulse text-red-500">
          Loading...
        </p>
      </div>
    );

  return (
    <div className="min-h-screen bg-linear-to-br from-red-100 via-rose-200 to-pink-100 flex items-center justify-center">
      {/* Square Card */}
      <div className="bg-white shadow-2xl rounded-3xl  w-87 aspect-square flex flex-col justify-around text-center">
        {user ? (
          <>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">
              Welcome 👋
            </h1>

            <p className="text-gray-500 mb-6 wrap-break-words">{user.email}</p>

            <div className="flex flex-col gap-3">
              <Link
                to="/create-post"
                className="bg-red-500 text-white h-10 rounded-xl hover:bg-red-600 transition font-medium shadow-md"
              >
                Create Post
              </Link>

              <Link
                to="/feed"
                className="bg-pink-100 text-red-600 h-10 rounded-xl hover:bg-pink-200 transition font-medium"
              >
                View Feed
              </Link>
            </div>
          </>
        ) : (
          <>
            <div>
              <h1 className="text-2xl font-bold text-gray-800 mb-2">
                Welcome Back
              </h1>

              <p className="text-gray-500 mb-6">Login or create an account</p>
            </div>
            <div className="flex flex-col w-full h-22 items-center gap-3 ">
              <Link
                to="/login"
                className="w-3/4 h-3/4 text-center bg-red-500 text-white rounded-2xl hover:bg-red-600 transition font-medium shadow-md"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="w-3/4 h-3/4 text-center bg-pink-100 text-red-600  rounded-2xl hover:bg-pink-200 transition font-medium"
              >
                Register
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
