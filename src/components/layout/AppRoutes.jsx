import { Routes, Route } from "react-router-dom";
import HomePage from "../../pages/home-page";
import SignupPage from "../../pages/signup-page";
import SigninPage from "../../pages/signin-page";
import MovieDetailsPage from "../../pages/movie-details-page";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/signin" element={<SigninPage />} />
      <Route path="/movies/:movieId" element={<MovieDetailsPage />} />
    </Routes>
  );
};

export default AppRoutes;
