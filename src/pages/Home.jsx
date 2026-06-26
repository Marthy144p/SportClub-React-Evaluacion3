import Navbar from "../components/Navbar";

function Home() {
  return (
    <>
      <Navbar />

      <div className="container text-center mt-5">
        <h1 className="display-3 fw-bold">
          Bienvenido a SportClub
        </h1>

        <p className="lead mt-3">
          Sistema SPA desarrollado con React.
        </p>
      </div>
    </>
  );
}

export default Home;