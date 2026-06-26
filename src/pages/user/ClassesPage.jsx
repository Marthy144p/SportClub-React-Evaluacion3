function ClassesPage() {
  return (
    <div>
      <div className="p-4 rounded bg-primary text-white mb-4">
        <h1>Clases disponibles</h1>
        <p className="mb-0">Revisa las clases deportivas disponibles.</p>
      </div>

      <div className="row g-4">
        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5>CrossFit</h5>
              <p>Duración: 60 minutos</p>
              <p>Objetivo: Mejorar fuerza y resistencia.</p>
              <button className="btn btn-primary">
                Reservar
              </button>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5>Spinning</h5>
              <p>Duración: 50 minutos</p>
              <p>Objetivo: Mejorar resistencia cardiovascular.</p>
              <button className="btn btn-primary">
                Reservar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ClassesPage;