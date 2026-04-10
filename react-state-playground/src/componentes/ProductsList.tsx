import { ProductItem } from './ProductItem';
import type { Producto } from '../types/Producto';

type ProductListProps = {
  productos: Producto[];
  onBuy: (id: Producto["id"]) => void
};

export const ProductsList = ({ productos, onBuy }: ProductListProps) => {
  return (
    <ul className="min-w-[300px]">
      {productos.length > 0 ? (
        productos.map(product => (
          <ProductItem
            key={product.id}
            producto={product}
            onBuy={onBuy}
          />
        ))
      ) : (
        <li>No hay productos que mostrar</li>
      )}
    </ul>
  );
};
