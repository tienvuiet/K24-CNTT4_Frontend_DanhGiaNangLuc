import { Navigate, Route, Routes } from 'react-router-dom';
import ProductTable from './components/ProductTable.jsx';
import sampleProducts, { categoryNames } from './data/sample.js';

const products = [...sampleProducts].reverse();

export default function App() {
  return (
    <>
      <header className="app-header">HomeChef Admin</header>
      <Routes>
        <Route path="/" element={<Navigate to="/products" replace />} />
        <Route
          path="/products"
          element={
            <main className="products-page">
              <div className="products-heading">
                <h1>Sản phẩm</h1>
                <button className="button button-primary" type="button" data-testid="add-button">
                  Thêm sản phẩm
                </button>
              </div>
              <ProductTable products={products} categoryNames={categoryNames} />
            </main>
          }
        />
      </Routes>
    </>
  );
}
