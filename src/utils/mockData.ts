export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  customizable: boolean;
  model?: string; // URL to 3D model
  weight?: number; // in grams
}
export const products: Product[] = [
{
  id: '1',
  name: 'Custom Keychain',
  description:
  'Personalized keychain with your name or design. Perfect gift for loved ones.',
  price: 299,
  category: 'Keychains',
  image:
  'https://images.unsplash.com/photo-1631173716529-fd1696a807b0?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
  customizable: true,
  weight: 25
},
{
  id: '2',
  name: '3D Lithoframe',
  description:
  'Turn your favorite photo into a stunning 3D lithoframe that glows in the dark.',
  price: 799,
  category: 'Lithoframes',
  image:
  'https://images.unsplash.com/photo-1518998053901-5348d3961a04?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
  customizable: true,
  weight: 150
},
{
  id: '3',
  name: 'Modern Lightbox',
  description:
  'Elegant lightbox with customizable designs. Creates a warm ambient light for any room.',
  price: 1499,
  category: 'Lightboxes',
  image:
  'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
  customizable: true,
  weight: 300
},
{
  id: '4',
  name: 'Table Lamp',
  description:
  'Modern 3D printed table lamp with geometric patterns. Available in multiple colors.',
  price: 1299,
  category: 'Lamps',
  image:
  'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
  customizable: false,
  weight: 450
},
{
  id: '5',
  name: 'Showcase Side-Table Lamp',
  description:
  'Elegant side-table lamp with built-in showcase for your collectibles.',
  price: 2499,
  category: 'Lamps',
  image:
  'https://images.unsplash.com/photo-1540932239986-30128078f3c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
  customizable: false,
  weight: 750
},
{
  id: '6',
  name: 'Geometric Keychain',
  description:
  'Modern geometric keychain with abstract design. Available in multiple colors.',
  price: 249,
  category: 'Keychains',
  image:
  'https://images.unsplash.com/photo-1631125915902-d8eda1c02c39?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
  customizable: false,
  weight: 20
},
{
  id: '7',
  name: 'Photo Lithoframe',
  description:
  'Custom lithoframe with your photo. Perfect gift for anniversaries and special occasions.',
  price: 899,
  category: 'Lithoframes',
  image:
  'https://images.unsplash.com/photo-1515405295579-ba7b45403062?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
  customizable: true,
  weight: 180
},
{
  id: '8',
  name: 'Decorative Lightbox',
  description:
  'Beautiful decorative lightbox with intricate patterns. Creates stunning light effects.',
  price: 1699,
  category: 'Lightboxes',
  image:
  'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
  customizable: true,
  weight: 350
}];

export const categories = [
'All',
'Keychains',
'Lithoframes',
'Lightboxes',
'Lamps'];