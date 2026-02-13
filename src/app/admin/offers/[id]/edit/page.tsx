import { updateOffer } from '../../../actions';
import { mockOffers } from '@/data/mockData';
import OfferForm from '../../form';
import { notFound } from 'next/navigation';

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function EditOfferPage({ params }: PageProps) {
    const { id } = await params;
    const offer = mockOffers.find(o => o.id === id);

    if (!offer) {
        notFound();
    }

    // Bind the ID to the server action
    const updateAction = updateOffer.bind(null, offer.id);

    return (
        <div className="container section" style={{ maxWidth: '600px' }}>
            <h1>Edit Offer</h1>
            <OfferForm initialData={offer} action={updateAction} />
        </div>
    );
}
