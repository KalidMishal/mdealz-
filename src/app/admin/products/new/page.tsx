import { createProduct } from '../../actions';
import { mockCategories } from '@/data/mockData';
import NewProductForm from './form';

export default async function NewProductPage() {
  const categories = mockCategories;

  return (
    <div className="container section" style={{ maxWidth: '600px' }}>
      <h1>Add New Product</h1>
      <NewProductForm categories={categories} action={createProduct} />
    </div>
  );
}
