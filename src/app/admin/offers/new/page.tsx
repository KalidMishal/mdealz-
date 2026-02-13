import { createOffer } from '../../actions';
import OfferForm from '../form';

export default function NewOfferPage() {
    return (
        <div className="container section" style={{ maxWidth: '600px' }}>
            <h1>Add New Offer</h1>
            <OfferForm action={createOffer} />
        </div>
    );
}
