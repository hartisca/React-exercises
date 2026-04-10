import type { Producto } from '../types/Producto';

type ProductItemProps = {
  producto: Producto;
  onBuy: (id: Producto["id"]) => void
};

export const ProductItem = ({ producto, onBuy }: ProductItemProps) => {
  return (
    <>
      <div className="flex justify-between">
        <div className="flex gap-0.5">
          <span>{producto.icono}</span>
          <p className={producto.comprado ? 'text-red-400 line-through' : ''}>{producto.nombre}</p>
        </div>
        <button className="hover: cursor-pointer" onClick={() => onBuy(producto.id)}>
          {producto.comprado ? '❌' : '✅'}
        </button>
      </div>
    </>
  );
};
