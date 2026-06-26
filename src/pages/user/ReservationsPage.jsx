function ReservationsPage() {
  return (
    <div>
      <div className="p-4 rounded bg-primary text-white mb-4">
        <h1>Mis reservas</h1>
        <p className="mb-0">Consulta tus clases reservadas.</p>
      </div>

      <div className="card shadow-sm">
        <div className="card-body">
          <table className="table table-bordered">
            <thead>
              <tr>
                <th>Clase</th>
                <th>Fecha</th>
                <th>Hora</th>
                <th>Estado</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>CrossFit</td>
                <td>15 de Julio de 2026</td>
                <td>10:00</td>
                <td>Confirmada</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ReservationsPage;