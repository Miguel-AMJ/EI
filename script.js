const cars = [
  {
    brand: 'Tesla',
    model: 'Model S',
    type: 'esportivo',
    price: 'R$ 520.000',
    description: 'Sedan elétrico de alto desempenho com autonomia de até 650 km.',
    image: 'https://images.unsplash.com/photo-1511919884226-f0f6a6cda8ed?auto=format&fit=crop&w=900&q=80'
  },
  {
    brand: 'BMW',
    model: 'X5',
    type: 'suv',
    price: 'R$ 410.000',
    description: 'SUV premium com tecnologia avançada e espaço para a família.',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80'
  },
  {
    brand: 'Audi',
    model: 'A3',
    type: 'sedan',
    price: 'R$ 185.000',
    description: 'Sedan compacto com acabamento refinado e direção esportiva.',
    image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=900&q=80'
  },
  {
    brand: 'Ford',
    model: 'Mustang',
    type: 'esportivo',
    price: 'R$ 445.000',
    description: 'Clássico americano com motor potente e design icônico.',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=80'
  },
  {
    brand: 'Jeep',
    model: 'Renegade',
    type: 'suv',
    price: 'R$ 165.000',
    description: 'Compacto robusto para cidade e trilhas leves.',
    image: 'https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=900&q=80'
  },
  {
    brand: 'Volkswagen',
    model: 'Golf',
    type: 'hatch',
    price: 'R$ 145.000',
    description: 'Hatch versátil com bom desempenho e economia diária.',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80'
  }
];

const carGrid = document.getElementById('carGrid');
const searchInput = document.getElementById('searchInput');
const categorySelect = document.getElementById('categorySelect');

function renderCars(list) {
  carGrid.innerHTML = list
    .map(
      (car) => `
      <article class="car-card">
        <figure style="background-image: url('${car.image}'); background-size: cover; background-position: center;"></figure>
        <div class="card-body">
          <div class="meta">
            <span class="tag">${car.type}</span>
            <span>${car.price}</span>
          </div>
          <h3>${car.brand} ${car.model}</h3>
          <p>${car.description}</p>
        </div>
      </article>
    `
    )
    .join('');
}

function filterCars() {
  const query = searchInput.value.toLowerCase().trim();
  const category = categorySelect.value;

  const filtered = cars.filter((car) => {
    const matchesQuery = `${car.brand} ${car.model}`.toLowerCase().includes(query) ||
      car.description.toLowerCase().includes(query);

    const matchesCategory = category === 'all' || car.type === category;

    return matchesQuery && matchesCategory;
  });

  renderCars(filtered);
}

searchInput.addEventListener('input', filterCars);
categorySelect.addEventListener('change', filterCars);
renderCars(cars);
