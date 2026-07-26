function MachineTable({ data }) {
  return (
    <table border="1" cellPadding="10">
      <thead>
        <tr>
          <th>ID</th>
          <th>Machine ID</th>
          <th>Vibration</th>
          <th>Temperature</th>
          <th>Alert</th>
          <th>Recorded At</th>
        </tr>
      </thead>

      <tbody>
        {data.map((item) => (
          <tr key={item.reading_id}>
            <td>{item.reading_id}</td>
            <td>{item.machine_id}</td>
            <td>{item.vibration ?? "N/A"}</td>
            <td>{item.temperature}°C</td>
            <td>{item.alert_flag}</td>
            <td>{item.recorded_at}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default MachineTable;