import { useEffect, useState } from "react";
import { api } from "../config/api";

export default function Cita() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ fecha:"", hora:"", idUsuario:"", idVehiculo:"" });

  const load = async () => {
    const { data } = await api.get("/cita");
    setItems(data);
  };

  const createItem = async (e) => {
    e.preventDefault();
    const payload = { ...form, idUsuario:Number(form.idUsuario), idVehiculo:Number(form.idVehiculo) };
    await api.post("/cita", payload);
    setForm({ fecha:"", hora:"", idUsuario:"", idVehiculo:"" });
    load();
  };

  const removeItem = async (id) => {
    await api.delete(`/cita/${id}`);
    load();
  };

  useEffect(()=>{ load(); }, []);

  return (
    <section style={{ marginTop: 24 }}>
      <h2>Citas</h2>

      <form onSubmit={createItem} style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
        <input type="date" value={form.fecha} onChange={(e)=>setForm(f=>({...f, fecha:e.target.value}))}/>
        <input type="time" value={form.hora} onChange={(e)=>setForm(f=>({...f, hora:e.target.value}))}/>
        <input placeholder="idUsuario" value={form.idUsuario} onChange={(e)=>setForm(f=>({...f, idUsuario:e.target.value}))}/>
        <input placeholder="idVehiculo" value={form.idVehiculo} onChange={(e)=>setForm(f=>({...f, idVehiculo:e.target.value}))}/>
        <button type="submit">Agregar</button>
      </form>

      <ul style={{ marginTop: 12 }}>
        {items.map(c=>(
          <li key={c.idCita} style={{ display:"flex", gap:8, alignItems:"center" }}>
            <span>{c.fecha} {c.hora} · u:{c.idUsuario} · v:{c.idVehiculo}</span>
            <button onClick={()=>removeItem(c.idCita)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </section>
  );
}