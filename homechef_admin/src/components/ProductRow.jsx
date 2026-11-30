const priceFormatter = new Intl.NumberFormat('vi-VN');

export default function ProductRow({ product, categoryName, onEdit, onDelete }) {
  const { name, sku, category, price, stock, status } = product;

  return (
    <tr data-testid="product-row">
      <td className="product-name" data-label="Tên">{name}</td>
      <td data-label="SKU">{sku}</td>
      <td data-label="Danh mục">{categoryName ?? category}</td>
      <td data-label="Giá">{priceFormatter.format(price)} ₫</td>
      <td data-label="Tồn kho">
        {stock === 0 ? <span className="out-of-stock">Cháy hàng</span> : stock}
      </td>
      <td data-label="Trạng thái">
        <span className={`status status--${status}`} data-testid="product-status">
          {status === 'active' ? 'Đang bày bán' : 'Tạm ngưng bán'}
        </span>
      </td>
      <td data-label="Thao tác">
        <div className="row-actions">
          <button className="button button-small" type="button" data-testid="edit-button" onClick={() => onEdit?.(product)}>
            Sửa
          </button>
          <button className="button button-small button-danger-outline" type="button" data-testid="delete-button" onClick={() => onDelete?.(product)}>
            Xoá
          </button>
        </div>
      </td>
    </tr>
  );
}
