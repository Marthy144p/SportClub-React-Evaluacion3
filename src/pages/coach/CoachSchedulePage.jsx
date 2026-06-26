function CoachSchedulePage() {
  const schedule = [
    {
      id: 1,
      day: "Lunes",
      hour: "09:00",
      className: "CrossFit",
    },
    {
      id: 2,
      day: "Miércoles",
      hour: "18:00",
      className: "Spinning",
    },
    {
      id: 3,
      day: "Viernes",
      hour: "11:00",
      className: "Natación",
    },
  ];

  return (
    <div>

      <div className="p-4 rounded bg-success text-white mb-4">
        <h1>Mi horario</h1>
      </div>

      <div className="card shadow-sm">
        <div className="card-body">

          <table className="table table-bordered">

            <thead>

              <tr>
                <th>Día</th>
                <th>Hora</th>
                <th>Clase</th>
              </tr>

            </thead>

            <tbody>

              {schedule.map(item => (

                <tr key={item.id}>
                  <td>{item.day}</td>
                  <td>{item.hour}</td>
                  <td>{item.className}</td>
                </tr>

              ))}

            </tbody>

          </table>

        </div>
      </div>

    </div>
  );
}

export default CoachSchedulePage;