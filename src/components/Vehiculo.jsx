import { useEffect, useState } from "react";
import { api, setAuthToken } from "../config/api";

// 🔑 Pega tu token del login aquí (el que obtienes en Postman)
setAuthToken("TU_TOKEN_AQUI");

export default function Vehiculo() {
  const [vehiculos, setVehiculos] = useState([]);
  const [form, setForm] = useState({
    marca: "",
    modelo: "",
    color: "",
    año: "",
    idVehicleType: "",
    idUser: "",
  });

  const load = async () => {
    try {
      const { data } = await api.get("/vehiculo");
      setVehiculos(data);
    } catch (err) {
      console.error("Error cargando vehículos:", err);
    }
  };

  const createItem = async (e) => {
    e.preventDefault();
    try {
      await api.post("/vehiculo", form);
      setForm({
        marca: "",
        modelo: "",
        color: "",
        año: "",
        idVehicleType: "",
        idUser: "",
      });
      load();
    } catch (err) {
      console.error("Error creando vehículo:", err);
    }
  };

  const removeItem = async (id) => {
    try {
      await api.delete(`/vehiculo/${id}`);
      load();
    } catch (err) {
      console.error("Error eliminando vehículo:", err);
    }
  };

  useEffect(() => { load(); }, []);

  return (
    <section style={{ marginTop: 24 }}>
      <h2>Vehículos</h2>
      <form onSubmit={createItem} style={{ margin: "12px 0", display: "flex", gap: 8 }}>
        <input placeholder="Marca" value={form.marca} onChange={(e) => setForm({ ...form, marca: e.target.value })} />
        <input placeholder="Modelo" value={form.modelo} onChange={(e) => setForm({ ...form, modelo: e.target.value })} />
        <input placeholder="Color" value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value })} />
        <input placeholder="Año" value={form.año} onChange={(e) => setForm({ ...form, año: e.target.value })} />
        <input placeholder="idVehicleType" value={form.idVehicleType} onChange={(e) => setForm({ ...form, idVehicleType: e.target.value })} />
        <input placeholder="idUser" value={form.idUser} onChange={(e) => setForm({ ...form, idUser: e.target.value })} />
        <button type="submit">Agregar</button>
      </form>

      <ul>
        {vehiculos.map((v) => (
          <li key={v.idVehiculo} style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <span>{v.marca} - {v.modelo} - {v.color} - {v.año}</span>
            <button onClick={() => removeItem(v.idVehiculo)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </section>
  );
}