'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';


export default function ShopFilters({ categories }: { categories: string[] }) {
    const router = useRouter();
    const searchParams = useSearchParams();

    const [query, setQuery] = useState(searchParams.get('q') || '');
    const [minPrice, setMinPrice] = useState(searchParams.get('min') || '');
    const [maxPrice, setMaxPrice] = useState(searchParams.get('max') || '');
    const [category, setCategory] = useState(searchParams.get('cat') || 'All');

    // Debounce search update
    const [debouncedQuery] = useDebounceHelper(query, 500);

    useEffect(() => {
        // Construct URL
        const params = new URLSearchParams();
        if (debouncedQuery) params.set('q', debouncedQuery);
        if (minPrice) params.set('min', minPrice);
        if (maxPrice) params.set('max', maxPrice);
        if (category && category !== 'All') params.set('cat', category);

        router.push(`/shop?${params.toString()}`);
    }, [debouncedQuery, minPrice, maxPrice, category, router]);

    // Used passed prop
    // const categories = ['All', 'Chargers', ...];

    return (
        <div className="card" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
            <div className="flex flex-col gap-4">
                {/* Search */}
                <div style={{ position: 'relative' }}>
                    <Search style={{ position: 'absolute', left: '12px', top: '12px', color: '#888' }} size={20} />
                    <input
                        className="input"
                        style={{ paddingLeft: '2.5rem' }}
                        placeholder="Search products..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                </div>

                <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                    {/* Category */}
                    <div>
                        <label style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.25rem', display: 'block' }}>Category</label>
                        <select
                            className="input"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        >
                            {categories.map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    </div>

                    {/* Price Range */}
                    <div>
                        <label style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.25rem', display: 'block' }}>Price Range (LKR)</label>
                        <div className="flex gap-2 items-center">
                            <input
                                type="number"
                                className="input"
                                placeholder="Min"
                                value={minPrice}
                                onChange={(e) => setMinPrice(e.target.value)}
                            />
                            <span>-</span>
                            <input
                                type="number"
                                className="input"
                                placeholder="Max"
                                value={maxPrice}
                                onChange={(e) => setMaxPrice(e.target.value)}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Simple debounce hook implementation inside the file to save a dependency
function useDebounceHelper(value: string, delay: number) {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        return () => {
            clearTimeout(handler);
        };
    }, [value, delay]);

    return [debouncedValue];
}
