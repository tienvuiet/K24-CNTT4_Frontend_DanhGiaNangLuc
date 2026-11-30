import React from "react";
import ProductRow from "./ProductRow";
function ProductTable({ products }) {
  return (
    <div>
      <table className="product-table" >
        <thead>
          <tr>
            <th scope="col">Tên</th>
            <th scope="col">SKU</th>
            <th scope="col">Danh Mục</th>
            <th scope="col">Giá</th>
            <th scope="col">Tồn Kho</th>
            <th scope="col">Trạng Thái</th>
            <th scope="col">Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <ProductRow key={product.id} product={product}></ProductRow>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductTable;
