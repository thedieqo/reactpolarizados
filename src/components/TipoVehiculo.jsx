import { useEffect, useState } from "react";
import { api } from "../config/api";

export default function TipoServicio() {
  const [servicios, setServicios] = useState([]);
  const [form, setForm] = useState({
    idServicio: "",
    nombreTipoServicio: "",
    precio: "",
  });

  const load = async () => {
    try {
      const { data } = await api.get("/tiposervicio");
      setServicios(data);
    } catch (err) {
      console.error("Error cargando tipos de servicio:", err);
    }
  };

  const createItem = async (e) => {
    e.preventDefault();
    try {
      await api.post("/tiposervicio", form);
      setForm({ idServicio: "", nombreTipoServicio: "", precio: "" });
      load();
    } catch (err) {
      console.error("Error creando tipo de servicio:", err);
    }
  };

  const removeItem = async (id) => {
    try {
      await api.delete(`/tiposervicio/${id}`);
      load();
    } catch (err) {
      console.error("Error eliminando tipo de servicio:", err);
    }
  };

  useEffect(() => { load(); }, []);

  return (
    <section style={{ marginTop: 24 }}>
      <h2>Tipos de servicio</h2>
      <form onSubmit={createItem} style={{ margin: "12px 0", display: "flex", gap: 8 }}>
        <input placeholder="ID Servicio" value={form.idServicio} onChange={(e) => setForm({ ...form, idServicio: e.target.value })} />
        <input placeholder="Nombre del servicio" value={form.nombreTipoServicio} onChange={(e) => setForm({ ...form, nombreTipoServicio: e.target.value })} />
        <input placeholder="Precio" value={form.precio} onChange={(e) => setForm({ ...form, precio: e.target.value })} />
        <button type="submit">Agregar</button>
      </form>

      <ul>
        {servicios.map((s) => (
          <li key={s.idTipoServicio} style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <span>{s.nombreTipoServicio} - ${s.precio}</span>
            <button onClick={() => removeItem(s.idTipoServicio)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </section>
  );
}