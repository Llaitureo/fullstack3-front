import { useState, useEffect } from 'react';

function App() {
  const [datos, setDatos] = useState({ nombre: '', descripcion: '', cantidad: 0, precio: 0 });
  const [productos, setProductos] = useState([]); // <--- Estado para la lista

  // Función para obtener los productos del backend
  const obtenerProductos = async () => {
    try {
      const resp = await fetch('http://localhost:8080/api/inventario');
      const data = await resp.json();
      setProductos(data);
    } catch (err) {
      console.error("Error al obtener productos:", err);
    }
  };

  // Cargar productos al iniciar
  useEffect(() => {
    obtenerProductos();
  }, []);

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setDatos({ ...datos, [name]: type === 'number' ? Number(value) : value });
  };

  const enviar = async (e) => {
    e.preventDefault();
    try {
      const resp = await fetch('http://localhost:8080/api/inventario', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
      });
      if(resp.ok) {
        alert("¡Guardado!");
        obtenerProductos(); // <--- Refrescamos la lista automáticamente
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '600px', margin: 'auto' }}>
      <h1>Gestión de Inventario</h1>
      
      {/* SECCIÓN FORMULARIO */}
      <form onSubmit={enviar} style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px' }}>
        <h3>Nuevo Producto</h3>
        <input name="nombre" placeholder="Nombre" onChange={handleChange} style={{width: '100%', marginBottom: '10px'}} />
        <textarea name="descripcion" placeholder="Descripción" onChange={handleChange} style={{width: '100%', marginBottom: '10px'}} />
        <input name="cantidad" type="number" placeholder="Cantidad" onChange={handleChange} style={{width: '45%', marginRight: '10%'}} />
        <input name="precio" type="number" placeholder="Precio" onChange={handleChange} style={{width: '45%'}} />
        <button type="submit" style={{marginTop: '15px', width: '100%', cursor: 'pointer'}}>Guardar</button>
      </form>

      <hr style={{ margin: '30px 0' }} />

      {/* SECCIÓN LISTA */}
      <h3>Productos en Stock</h3>
      {productos.length === 0 ? <p>No hay productos registrados.</p> : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {productos.map((p, index) => (
            <li key={index} style={{ borderBottom: '1px solid #eee', padding: '10px 0' }}>
              <strong>{p.nombre}</strong> - ${p.precio} <br/>
              <small style={{ color: '#666' }}>{p.descripcion}</small> <br/>
              <span style={{ fontSize: '0.8rem' }}>Stock: {p.cantidad} unidades</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;