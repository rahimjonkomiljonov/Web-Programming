import { MemoryRouter, Routes, Route, Link, useParams } from 'react-router-dom';
import Browser from './Browser.jsx';

// Exercise 2: read both parameters of /products/:productId/reviews/:reviewId
function ReviewDetail() {
  const { productId, reviewId } = useParams(); // both are strings
  return (
    <>
      <h3>Review {reviewId} for product {productId}</h3>
      <p>
        typeof productId is <strong>{typeof productId}</strong>; Number(productId) + 1 = {Number(productId) + 1}
      </p>
    </>
  );
}

function ReviewParams() {
  return (
    <MemoryRouter initialEntries={['/products/42/reviews/7']}>
      <Browser>
        <nav>
          <Link to="/products/42/reviews/7">Product 42, review 7</Link>
          <Link to="/products/5/reviews/118">Product 5, review 118</Link>
        </nav>
        <Routes>
          <Route path="/products/:productId/reviews/:reviewId" element={<ReviewDetail />} />
        </Routes>
      </Browser>
    </MemoryRouter>
  );
}

export default ReviewParams;
