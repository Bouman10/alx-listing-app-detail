import Head from 'next/head';
import { PROPERTYLISTINGSAMPLE } from '@/constants';
import { PropertyProps } from '@/interfaces';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Pill from '../components/common/Pill';

const FILTERS = ['Beachfront', 'Mountain', 'City', 'Luxury', 'Budget'];

const PropertyCard = ({ property }: { property: PropertyProps }) => (
  <div className="border rounded-md overflow-hidden shadow-md">
    <img src={property.image} alt={property.name} className="w-full h-48 object-cover" />
    <div className="p-4">
      <h2 className="text-lg font-semibold">{property.name}</h2>
      <p className="text-sm text-gray-600">{property.address.city}, {property.address.country}</p>
      <p className="mt-1 text-md font-bold">${property.price}/night</p>
      <p className="text-yellow-500 text-sm">⭐ {property.rating}</p>
    </div>
  </div>
);

export default function Home() {
  return (
    <>
      <Head>
        <title>ALX Listing App</title>
      </Head>

      <main className="min-h-screen bg-gray-100 py-10">
        {/* Hero Section */}
        <section className="text-center py-12 px-4 bg-cover bg-center bg-[url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=60')] text-white">
          <h1 className="text-4xl font-bold mb-4">Find Your Dream Getaway</h1>
          <p className="text-lg">Explore the finest properties across Nigeria and beyond</p>
        </section>

        {/* Filter Section */}
        <section className="mt-8 px-4 text-center space-x-2">
          {FILTERS.map((filter) => (
            <Pill key={filter} label={filter} />
          ))}
        </section>

        {/* Property Listing Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8 px-4">
          {PROPERTYLISTINGSAMPLE.map((property) => (
            <PropertyCard key={property.name} property={property} />
          ))}
        </section>
      </main>
    </>
  );
}
