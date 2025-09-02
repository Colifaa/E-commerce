import headphonesImg from '@/assets/product-headphones.jpg';
import smartwatchImg from '@/assets/product-smartwatch.jpg';
import laptopImg from '@/assets/product-laptop.jpg';
import smartphoneImg from '@/assets/product-smartphone.jpg';

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  category: string;
  inStock: boolean;
  description?: string;
  features?: string[];
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Auriculares Inalámbricos Premium',
    price: 299.99,
    originalPrice: 399.99,
    image: headphonesImg,
    rating: 4.8,
    reviews: 256,
    category: 'Audio',
    inStock: true,
    description: 'Auriculares de alta calidad con cancelación de ruido activa y hasta 30 horas de batería.',
    features: ['Cancelación de ruido activa', 'Batería de 30 horas', 'Bluetooth 5.0', 'Carga rápida']
  },
  {
    id: '2',
    name: 'Smartwatch Deportivo',
    price: 199.99,
    image: smartwatchImg,
    rating: 4.6,
    reviews: 189,
    category: 'Wearables',
    inStock: true,
    description: 'Reloj inteligente con múltiples funciones de salud y fitness, resistente al agua.',
    features: ['Monitor de frecuencia cardíaca', 'GPS integrado', 'Resistente al agua', '7 días de batería']
  },
  {
    id: '3',
    name: 'Laptop Ultrabook Pro',
    price: 1299.99,
    originalPrice: 1499.99,
    image: laptopImg,
    rating: 4.9,
    reviews: 342,
    category: 'Computadoras',
    inStock: true,
    description: 'Laptop ultraliviana con procesador de última generación y pantalla 4K.',
    features: ['Procesador Intel i7', 'Pantalla 4K', '16GB RAM', 'SSD 512GB']
  },
  {
    id: '4',
    name: 'Smartphone Flagship',
    price: 899.99,
    originalPrice: 999.99,
    image: smartphoneImg,
    rating: 4.7,
    reviews: 428,
    category: 'Smartphones',
    inStock: false,
    description: 'El smartphone más avanzado con cámara triple y batería de larga duración.',
    features: ['Cámara triple 108MP', 'Batería 5000mAh', 'Pantalla OLED', 'Carga inalámbrica']
  },
  {
    id: '5',
    name: 'Auriculares Gaming RGB',
    price: 149.99,
    image: headphonesImg,
    rating: 4.5,
    reviews: 167,
    category: 'Gaming',
    inStock: true,
    description: 'Auriculares gaming con sonido envolvente 7.1 e iluminación RGB personalizable.',
    features: ['Sonido envolvente 7.1', 'Micrófono retráctil', 'Iluminación RGB', 'Compatible con PC y consolas']
  },
  {
    id: '6',
    name: 'Tablet Pro 12"',
    price: 599.99,
    image: laptopImg,
    rating: 4.4,
    reviews: 93,
    category: 'Tablets',
    inStock: true,
    description: 'Tablet profesional con pantalla de 12 pulgadas y soporte para stylus.',
    features: ['Pantalla 12" 2K', 'Soporte para stylus', '8GB RAM', 'Batería todo el día']
  }
];