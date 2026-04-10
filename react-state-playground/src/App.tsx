import { useState } from 'react';
import './App.css';
import { ProductsList } from './componentes/ProductsList';
import { InputFilter } from './componentes/InputFilter';
import { productosIniciales } from './data/productos';
import type { Producto } from './types/Producto';
import { ChangeColorButton } from './componentes/ChangeColorButton';

function App() {
  const [query, setQuery] = useState('');
  const [productos, setProductos] = useState(productosIniciales);

  //Función para filtrar productos.
  const filtered = productos.filter(p =>
    p.nombre.toLowerCase().startsWith(query.toLowerCase())
  );

  //Función para gestionar items comprados.
  const handleBuy = (id: Producto["id"]) => { //Recibimos solo el id para filtrar producto
    setProductos(prev =>
      prev.map(p =>
        p.id === id ? { ...p, comprado: !p.comprado } : p //Comparamos id del producto que recorremos con el recibido como arg. Si lo es lo actualizamos sino se queda igual.
      )
    );
  };

  return (
    <>
      <div className='fixed top-5 right-8 z-50'>
        <ChangeColorButton />
      </div>
      <section className="flex gap-15">
        <ProductsList productos={filtered} onBuy={handleBuy} />
        <InputFilter query={query} setQuery={setQuery} />                      
      </section>
    </>
  );
}

export default App;
