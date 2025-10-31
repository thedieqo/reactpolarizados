import { useEffect, useState } from "react";
import { api } from "../config/api";

export default function TipoServicio() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ idServicio:"", nombreTipoServicio:"", precio:"" });

  const load = async () => {
    const { data } = await api.get("/tiposervicio");
    setItems(data);
  };

  const createItem = async (e) => {
    e.preventDefault();
    const payload = { ...form, idServicio: Number(form.idServicio), precio: Number(form.precio) };
    await api.post("/tiposervicio", payload);
    setForm({ idServicio:"", nombreTipoServicio:"", precio:"" });
    load();
  };

  const removeItem = async (id) => {
    await api.delete(`/tiposervicio/${id}`);
    load();
  };

  useEffect(()=>{ load(); },[]);

  return (
    <section style={{ marginTop: 24 }}>
      <h2>Tipos de servicio</h2>

      <form onSubmit={createItem} style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
        <input placeholder="idServicio" value={form.idServicio} onChange={(e)=>setForm(f=>({...f, idServicio:e.target.value}))}/>
        <input placeholder="Nombre" value={form.nombreTipoServicio} onChange={(e)=>setForm(f=>({...f, nombreTipoServicio:e.target.value}))}/>
        <input placeholder="Precio" value={form.precio} onChange={(e)=>setForm(f=>({...f, precio:e.target.value}))}/>
        <button type="submit">Agregar</button>
      </form>

      <ul style={{ marginTop: 12 }}>
        {items.map(s=>(
          <li key={s.idTipoServicio} style={{ display:"flex", gap:8, alignItems:"center" }}>
            <span>#{s.idServicio} · {s.nombreTipoServicio} · ${s.precio}</span>
            <button onClick={()=>removeItem(s.idTipoServicio)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </section>
  );
}