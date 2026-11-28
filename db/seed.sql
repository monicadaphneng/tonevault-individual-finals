
INSERT INTO public.products
    (sku, name, category, price, stock, image_url)
VALUES
    (
        'TV-001',
        '1965 Fender Stratocaster - Olympic White',
        'Electric Guitar',
        485000,
        1,
        'https://raw.githubusercontent.com/monicadaphneng/tonevault-individual-finals/main/images/stratocaster.png'
    ),
    (
        'TV-002',
        '1959 Gibson Les Paul Standard - Cherry Sunburst',
        'Electric Guitar',
        2850000,
        1,
        'https://raw.githubusercontent.com/perez234910/tonevault/g2/m3-challenge-2-evidence/public/guitars/les-paul.png'
    ),
    (
        'TV-003',
        '1972 Fender Telecaster - Olympic White',
        'Electric Guitar',
        265000,
        1,
        'https://raw.githubusercontent.com/perez234910/tonevault/g2/m3-challenge-2-evidence/public/guitars/telecaster.png'
    ),
    (
        'TV-004',
        '1964 Gibson ES-335 - Cherry',
        'Semi-Hollow Guitar',
        195000,
        1,
        'https://raw.githubusercontent.com/monicadaphneng/tonevault-individual-finals/main/images/es-335.png'
    ),
    (
        'TV-005',
        '2016 PRS Custom 24 - Cobalt Blue',
        'Electric Guitar',
        168000,
        1,
        'https://raw.githubusercontent.com/monicadaphneng/tonevault-individual-finals/main/images/prs-custom24.png'
    ),
    (
        'TV-006',
        '1968 Fender Jazzmaster - Aquamarine Blue',
        'Electric Guitar',
        325000,
        1,
        'https://raw.githubusercontent.com/perez234910/tonevault/g2/m3-challenge-2-evidence/public/guitars/jazzmaster.png'
    ),
    (
        'TV-007',
        '1954 Fender Stratocaster - Sunburst',
        'Electric Guitar',
        3450000,
        1,
        'https://backend.cartervintage.com/sized-images/2BA6HRjgtWtExGwfsgBD6nYtxhV/34O3bzY15WHRi8hhH8qEwHjzHgf/product.jpeg'
    ),
    (
        'TV-008',
        '1961 Gibson SG Standard - Cherry',
        'Electric Guitar',
        420000,
        1,
        'https://www.gibson.com/cdn/shop/files/SG6100VENH1_3_Front.png?v=1767731504&width=880'
    )
ON CONFLICT (sku) DO UPDATE SET
    name = EXCLUDED.name,
    category = EXCLUDED.category,
    price = EXCLUDED.price,
    stock = EXCLUDED.stock,
    image_url = EXCLUDED.image_url;
