import TipoVehiculo from "./components/TipoVehiculo";
import Vehiculo from "./components/Vehiculo";
import TipoServicio from "./components/TipoServicio";
import Cita from "./components/Cita";

export default function App() {
  return (
    <div style={{ padding: 24 }}>
      <h1>Panel de polarizados</h1>
      <TipoVehiculo />
      <Vehiculo />
      <TipoServicio />
      <Cita />
    </div>
  );
}