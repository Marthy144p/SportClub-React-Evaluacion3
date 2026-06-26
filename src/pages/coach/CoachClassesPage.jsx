function CoachClassesPage() {

  const classes = [
    {
      id: 1,
      name: "CrossFit",
      students: 18,
      duration: 60,
    },
    {
      id: 2,
      name: "Spinning",
      students: 14,
      duration: 50,
    },
  ];

  return (
    <div>

      <div className="p-4 rounded bg-success text-white mb-4">
        <h1>Clases asignadas</h1>
      </div>

      <div className="row">

        {classes.map(item => (

          <div className="col-md-6 mb-4" key={item.id}>

            <div className="card shadow-sm">

              <div className="card-body">

                <h4>{item.name}</h4>

                <p>Alumnos: {item.students}</p>

                <p>Duración: {item.duration} minutos</p>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default CoachClassesPage;