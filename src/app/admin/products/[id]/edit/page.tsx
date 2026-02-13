import { updateProduct } from '../../../actions';
import { mockProducts, mockCategories } from '@/data/mockData';
import ProductForm from '../../new/form';
import { notFound } from 'next/navigation';

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function EditProductPage({ params }: PageProps) {
    const { id } = await params;
    const product = mockProducts.find(p => p.id === id);
    const categories = mockCategories;

    if (!product) {
        notFound();
    }

    // Bind the ID to the server action
    const updateAction = updateProduct.bind(null, product.id);

    return (
        <div className="container section" style={{ maxWidth: '600px' }}>
            <h1>Edit Product</h1>
            <ProductForm
                categories={categories}
                initialData={product}
                action={updateAction}
            />
        </div>
    );
}
