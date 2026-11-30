import React from 'react'
import { categoryNames } from '../data/sample';
const priceFormatter = new Intl.NumberFormat('vi-VN');

function ProductRow({product}) {
    const {name, sku, category, price, stock, status} = product
  return (
    <tr >
        <td>{name}</td>
        <td>{sku}</td>
        <td>{categoryNames[category] ?? category}</td>
        <td>{priceFormatter.format(price)} ₫</td>
        <td>{stock === 0 ? <span className="out-of-stock">Cháy hàng</span> : stock}</td>
      <td>
        <span className={`status status--${status}`} >
          {status === 'active' ? 'Đang bày bán' : 'Tạm ngừng bán'}
        </span>
      </td>
      <td>
        <div className="row-actions">
          <button type="button" className='edit' >Sửa</button>
          <button type="button" className='delete' >Xoá</button>
        </div>
      </td>
    </tr>
  )
}

export default ProductRow
