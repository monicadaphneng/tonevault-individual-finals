INSERT INTO public.products
    (sku, name, category, price, stock, image_url)
VALUES
    (
        'TV-001',
        '1965 Fender Stratocaster - Olympic White',
        'Electric Guitar',
        485000,
        1,
        'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=1600&q=80'
    ),
    (
        'TV-002',
        '1959 Gibson Les Paul Standard - Cherry Sunburst',
        'Electric Guitar',
        2850000,
        1,
        'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=1600&q=80'
    ),
    (
        'TV-003',
        '1972 Fender Telecaster - Olympic White',
        'Electric Guitar',
        265000,
        1,
        'https://images.unsplash.com/photo-1508183578693-95d001c0c289?auto=format&fit=crop&w=1600&q=80'
    ),
    (
        'TV-004',
        '1964 Gibson ES-335 - Cherry',
        'Semi-Hollow Guitar',
        195000,
        1,
        'https://images.unsplash.com/photo-1556449895-a33c9dba33dd?auto=format&fit=crop&w=1600&q=80'
    ),
    (
        'TV-005',
        '2016 PRS Custom 24 - Cobalt Blue',
        'Electric Guitar',
        168000,
        1,
        'https://images.unsplash.com/photo-1550291659-44e8d0e8a4b5?auto=format&fit=crop&w=1600&q=80'
    ),
    (
        'TV-006',
        '1968 Fender Jazzmaster - Aquamarine Blue',
        'Electric Guitar',
        325000,
        1,
        'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1600&q=80'
    ),
    (
        'TV-007',
        '1954 Fender Stratocaster - Sunburst',
        'Electric Guitar',
        3450000,
        1,
        'https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?auto=format&fit=crop&w=1600&q=80'
    ),
    (
        'TV-008',
        '1961 Gibson SG Standard - Cherry',
        'Electric Guitar',
        420000,
        1,
        'https://images.unsplash.com/photo-1516925043377-52c8fb5c4c1e?auto=format&fit=crop&w=1600&q=80'
    )
ON CONFLICT (sku) DO UPDATE SET
    name = EXCLUDED.name,
    category = EXCLUDED.category,
    price = EXCLUDED.price,
    stock = EXCLUDED.stock,
    image_url = EXCLUDED.image_url;