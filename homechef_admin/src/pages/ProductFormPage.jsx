import { useContext, useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../api/axiosClient.js';
import { ToastContext } from '../context/ToastContext.jsx';
import useCategories from '../hooks/useCategories.js';
import { emptyProduct, statusOptions, validateProduct } from '../utils/productForm.js';

export default function ProductFormPage() {
  const { id } = useParams();

  return <ProductEditor key={id ?? 'new'} id={id} />;
}

function ProductEditor({ id }) {
  const navigate = useNavigate();
  const showToast = useContext(ToastContext);
  const categories = useCategories();
  const [form, setForm] = useState(emptyProduct);
  const [fieldErrors, setFieldErrors] = useState({});
  const [loadError, setLoadError] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [loading, setLoading] = useState(Boolean(id));
  const [saving, setSaving] = useState(false);
  const saveLock = useRef(false);
  const title = id ? 'Sửa sản phẩm' : 'Thêm sản phẩm';

  useEffect(() => {
    if (!id) return;
    const controller = new AbortController();

    api.get(`/products/${id}`, { signal: controller.signal })
      .then(({ data }) => {
        if (controller.signal.aborted) return;
        const { name, sku, category, price, stock, status } = data;
        setForm({ name, sku, category, price: String(price), stock: String(stock), status });
        setLoading(false);
      })
      .catch((error) => {
        if (controller.signal.aborted) return;
        setLoadError(error.response?.status === 404
          ? 'Không tìm thấy sản phẩm'
          : error.response?.data?.message ?? error.message);
        setLoading(false);
      });

    return () => controller.abort();
  }, [id]);

  const fields = [
    { name: 'name', label: 'Tên sản phẩm' },
    { name: 'sku', label: 'SKU' },
    {
      name: 'category',
      label: 'Danh mục',
      options: [{ id: '', name: 'Chọn danh mục' }, ...categories.categories],
      disabled: categories.loading || Boolean(categories.error),
    },
    { name: 'price', label: 'Giá (₫)', type: 'number' },
    { name: 'stock', label: 'Tồn kho', type: 'number' },
    { name: 'status', label: 'Trạng thái', options: statusOptions },
  ];

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setFieldErrors((current) => ({ ...current, [name]: '' }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (saveLock.current) return;

    const errors = validateProduct(form);
    setFieldErrors(errors);
    setSubmitError('');
    if (Object.keys(errors).length) return;

    saveLock.current = true;
    setSaving(true);
    const body = { ...form, name: form.name.trim(), price: Number(form.price), stock: Number(form.stock) };

    try {
      if (id) {
        await api.put(`/products/${id}`, body);
      } else {
        await api.post('/products', body);
      }
      showToast(id ? 'Đã cập nhật sản phẩm' : 'Đã thêm sản phẩm');
      navigate('/products');
    } catch (error) {
      const status = error.response?.status;
      const { field, message = error.message } = error.response?.data ?? {};
      if (status === 404) {
        setLoadError('Không tìm thấy sản phẩm');
      } else if ((status === 400 || status === 409) && Object.hasOwn(emptyProduct, field)) {
        setFieldErrors({ [field]: message });
      } else {
        setSubmitError(message);
      }
      saveLock.current = false;
      setSaving(false);
    }
  }

  return (
    <main className="products-page form-page">
      <div className="products-heading form-heading">
        <h1>{title}</h1>
        <Link className="button" to="/products">Về danh sách</Link>
      </div>
      {loading && <p className="notice" role="status" data-testid="loading">Đang tải sản phẩm…</p>}
      {loadError && <p className="notice error-text" role="alert" data-testid="error-message">{loadError}</p>}
      {!loading && !loadError && (
        <form className="product-form" data-testid="product-form" onSubmit={handleSubmit} noValidate>
          {fields.map(({ name, label, type = 'text', options, disabled }) => {
            const errorId = `${name}-error`;
            const error = fieldErrors[name];
            const props = {
              id: name,
              name,
              value: form[name],
              onChange: handleChange,
              disabled: saving || disabled,
              'aria-invalid': Boolean(error),
              'aria-describedby': error ? errorId : undefined,
            };

            return (
              <div className="form-field" key={name}>
                <label htmlFor={name}>{label}</label>
                {options ? (
                  <select {...props}>
                    {options.map((option) => <option key={option.id} value={option.id}>{option.name}</option>)}
                  </select>
                ) : <input {...props} type={type} step={type === 'number' ? 'any' : undefined} />}
                {error && <p className="error-text" id={errorId} data-testid={`field-error-${name}`}>{error}</p>}
                {name === 'category' && categories.error && (
                  <div className="field-retry">
                    <p className="error-text" role="alert">{categories.error}</p>
                    <button className="button" type="button" onClick={categories.retry}>Thử tải lại danh mục</button>
                  </div>
                )}
              </div>
            );
          })}
          {submitError && <p className="error-text" role="alert" data-testid="error-message">{submitError}</p>}
          <div className="form-actions">
            <button className="button button-primary" type="submit" data-testid="submit-button" disabled={saving}>
              {saving ? 'Đang lưu…' : 'Lưu'}
            </button>
          </div>
        </form>
      )}
    </main>
  );
}
