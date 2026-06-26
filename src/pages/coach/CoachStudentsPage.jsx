function CoachStudentsPage() {
  const students = [
    {
      id: 1,
      name: "Juan Pérez",
      sport: "CrossFit",
      attendance: "95%",
    },
    {
      id: 2,
      name: "María González",
      sport: "Spinning",
      attendance: "88%",
    },
    {
      id: 3,
      name: "Carlos Díaz",
      sport: "Natación",
      attendance: "100%",
    },
  ];

  return (
    <div>
      <div className="p-4 rounded bg-success text-white mb-4">
        <h1>Mis alumnos</h1>
        <p className="mb-0">
          Alumnos asignados al entrenador.
        </p>
      </div>

      <div className="card shadow-sm">
        <div className="card-body">
          <table className="table table-hover">
            <thead>
              <tr>
                <th>Alumno</th>
                <th>Clase</th>
                <th>Asistencia</th>
              </tr>
            </thead>

            <tbody>
              {students.map(student => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.sport}</td>
                  <td>{student.attendance}</td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </div>
    </div>
  );
}

export default CoachStudentsPage;