import { useContext, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosClient.js';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import ProductTable from '../components/ProductTable.jsx';
import { ToastContext } from '../context/ToastContext.jsx';
import useCategories from '../hooks/useCategories.js';
import useProducts from '../hooks/useProducts.js';

export default function ProductsPage() {
  const navigate = useNavigate();
  const showToast = useContext(ToastContext);
  const { products, loading, error, reload } = useProducts();
  const { categories } = useCategories();
  const categoryNames = Object.fromEntries(categories.map(({ id, name }) => [id, name]));
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteError, setDeleteError] = useState('');
  const [deleting, setDeleting] = useState(false);
  const deleteLock = useRef(false);

  function openConfirm(product) {
    setDeleteError('');
    setDeleteTarget(product);
  }

  function cancelDelete() {
    if (!deleteLock.current) setDeleteTarget(null);
  }

  async function confirmDelete() {
    if (deleteLock.current || !deleteTarget) return;
    deleteLock.current = true;
    setDeleting(true);
    setDeleteError('');

    try {
      await api.delete(`/products/${deleteTarget.id}`);
      setDeleteTarget(null);
      reload();
      showToast('Đã xoá sản phẩm');
    } catch (error) {
      setDeleteError(error.response?.data?.message ?? 'Không xoá được sản phẩm.');
    } finally {
      deleteLock.current = false;
      setDeleting(false);
    }
  }

  return (
    <main className="products-page">
      <div className="products-heading">
        <h1>Sản phẩm</h1>
        <button className="button button-primary" type="button" data-testid="add-button" onClick={() => navigate('/products/new')}>
          Thêm sản phẩm
        </button>
      </div>

      {loading && <p className="notice" role="status" data-testid="loading">Đang tải sản phẩm…</p>}
      {error && (
        <div className="notice">
          <p className="error-text" role="alert" data-testid="error-message">{error}</p>
          <button className="button" type="button" data-testid="retry-button" onClick={reload}>Thử lại</button>
        </div>
      )}
      {!loading && !error && (
        products.length ? (
          <ProductTable
            products={products}
            categoryNames={categoryNames}
            onEdit={({ id }) => navigate(`/products/${id}/edit`)}
            onDelete={openConfirm}
          />
        ) : <p className="notice" data-testid="empty-state">Không có sản phẩm.</p>
      )}

      {deleteTarget && (
        <ConfirmDialog
          product={deleteTarget}
          deleting={deleting}
          error={deleteError}
          onCancel={cancelDelete}
          onConfirm={confirmDelete}
        />
      )}
    </main>
  );
}
