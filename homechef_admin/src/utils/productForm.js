export const emptyProduct = {
  name: '',
  sku: '',
  category: '',
  price: '',
  stock: '',
  status: 'active',
};

export const statusOptions = [
  { id: 'active', name: 'Đang bày bán' },
  { id: 'inactive', name: 'Tạm ngưng bán' },
];

export function validateProduct(form) {
  const errors = {};
  const name = form.name.trim();
  const price = Number(form.price);
  const stock = Number(form.stock);

  if (name.length < 3 || name.length > 100) {
    errors.name = 'Tên sản phẩm phải có từ 3 đến 100 ký tự.';
  }
  if (!/^[A-Z]{3}\d{5}$/.test(form.sku)) {
    errors.sku = 'SKU phải gồm 3 chữ in hoa và 5 chữ số, ví dụ ABC12345.';
  }
  if (!form.category) {
    errors.category = 'Hãy chọn danh mục sản phẩm.';
  }
  if (!Number.isFinite(price) || price <= 0) {
    errors.price = 'Giá phải là số lớn hơn 0.';
  }
  if (form.stock.trim() === '' || !Number.isInteger(stock) || stock < 0) {
    errors.stock = 'Tồn kho phải là số nguyên không âm.';
  }

  return errors;
}
