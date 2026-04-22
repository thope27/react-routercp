import NavBar from "./NavBar";
import AppRoutes from "./AppRoutes";

const Layout = () => {
  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50">
        <NavBar />
      </header>
      <main>
        <AppRoutes />
      </main>
      <footer></footer>
    </>
  );
};

export default Layout;
