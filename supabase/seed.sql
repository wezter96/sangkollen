-- Starter catalog. Not exhaustive or price-verified — replace/expand with
-- real current prices before launch. Run after schema.sql.

insert into
  beds (
    brand,
    model,
    category,
    sizes,
    price_min_sek,
    price_max_sek,
    image_url
  )
values
  (
    'Hästens',
    '2000T',
    'continental',
    array['160x200', '180x200'],
    150000,
    250000,
    null
  ),
  (
    'Dux',
    'Dux 1001',
    'continental',
    array['160x200', '180x200'],
    60000,
    120000,
    null
  ),
  (
    'Carpe Diem',
    'Regal',
    'continental',
    array['160x200', '180x200'],
    40000,
    90000,
    null
  ),
  (
    'IKEA',
    'Hövåg',
    'spring',
    array['90x200', '140x200', '160x200'],
    3000,
    5000,
    null
  ),
  (
    'IKEA',
    'Malfors',
    'foam',
    array['90x200', '140x200', '160x200'],
    1500,
    2500,
    null
  ),
  (
    'Jensen',
    'Jensen Compact Line',
    'continental',
    array['160x200', '180x200'],
    25000,
    45000,
    null
  ),
  (
    'Tempur',
    'Tempur Original',
    'foam',
    array['90x200', '140x200', '160x200'],
    15000,
    30000,
    null
  ),
  (
    'Sealy',
    'Posturepedic Hybrid',
    'hybrid',
    array['140x200', '160x200'],
    8000,
    18000,
    null
  ),
  (
    'Ekens Sängar',
    'Ekens Kontinentalsäng',
    'continental',
    array['160x200', '180x200'],
    20000,
    50000,
    null
  ),
  (
    'Auping',
    'Auronde',
    'hybrid',
    array['140x200', '160x200'],
    18000,
    35000,
    null
  );
