import { useContext, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosClient.js';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import ProductTable from '../components/ProductTable.jsx';
import { ToastContext } from '../context/ToastContext.jsx';
import useCategories from '../hooks/useCategories.js';
import useProductFilters from '../hooks/useProductFilters.js';
import useProductSearch, { PAGE_SIZE } from '../hooks/useProductSearch.js';
import { statusOptions } from '../utils/productForm.js';

export default function ProductsPage() {
  const navigate = useNavigate();
  const showToast = useContext(ToastContext);
  const { q, category, status, page, searchText, setSearchText, setFilter, setPage } = useProductFilters();
  const { data: products, total, loading, error, reload } = useProductSearch({ q, category, status, page });
  const categoryList = useCategories();
  const categoryNames = Object.fromEntries(categoryList.categories.map(({ id, name }) => [id, name]));
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteError, setDeleteError] = useState('');
  const [deleting, setDeleting] = useState(false);
  const deleteLock = useRef(false);
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const outOfRange = !loading && !error && page > pageCount;

  useEffect(() => {
    if (outOfRange) setPage(pageCount, { replace: true });
  }, [outOfRange, pageCount, setPage]);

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

      <div className="product-filters" role="group" aria-label="Tìm và lọc sản phẩm">
        <div className="form-field">
          <label htmlFor="product-search">Tìm kiếm</label>
          <input
            id="product-search"
            type="search"
            placeholder="Tên sản phẩm hoặc SKU"
            data-testid="search-input"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
          />
        </div>
        <div className="form-field">
          <label htmlFor="category-filter">Danh mục</label>
          <select
            id="category-filter"
            data-testid="category-filter"
            value={category}
            onChange={(event) => setFilter('category', event.target.value)}
            disabled={categoryList.loading || Boolean(categoryList.error)}
          >
            <option value="">Tất cả</option>
            {categoryList.categories.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
          </select>
          {categoryList.error && (
            <div className="field-retry">
              <p className="error-text" role="alert">{categoryList.error}</p>
              <button className="button" type="button" onClick={categoryList.retry}>Thử tải lại danh mục</button>
            </div>
          )}
        </div>
        <div className="form-field">
          <label htmlFor="status-filter">Trạng thái</label>
          <select id="status-filter" data-testid="status-filter" value={status} onChange={(event) => setFilter('status', event.target.value)}>
            <option value="">Tất cả</option>
            {statusOptions.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
          </select>
        </div>
      </div>

      {(loading || outOfRange) && <p className="notice" role="status" data-testid="loading">Đang tải sản phẩm…</p>}
      {error && (
        <div className="notice">
          <p className="error-text" role="alert" data-testid="error-message">{error}</p>
          <button className="button" type="button" data-testid="retry-button" onClick={reload}>Thử lại</button>
        </div>
      )}
      {!loading && !error && !outOfRange && (
        <>
          {products.length ? (
            <ProductTable
              products={products}
              categoryNames={categoryNames}
              onEdit={({ id }) => navigate(`/products/${id}/edit`)}
              onDelete={openConfirm}
            />
          ) : <p className="notice" data-testid="empty-state">Không có sản phẩm.</p>}
          <nav className="pagination" aria-label="Phân trang sản phẩm" data-testid="pagination">
            <button className="button" type="button" data-testid="page-prev" disabled={page === 1} onClick={() => setPage(page - 1)}>
              Trước
            </button>
            <span data-testid="page-current" aria-current="page">{page} / {pageCount}</span>
            <button className="button" type="button" data-testid="page-next" disabled={page === pageCount} onClick={() => setPage(page + 1)}>
              Sau
            </button>
          </nav>
        </>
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
