import Head from 'next/head';
import Card from '../components/common/Card';
import Button from '../components/common/Button';

export default function Home() {
  console.log('✅ Home page rendered');

  return (
    <>
      <Head>
        <title>ALX Listing App</title>
      </Head>

      <main className="min-h-screen bg-gray-100 py-10 px-4">
        <h1 className="text-2xl font-bold text-center mb-6">
          Welcome to the ALX Listing App
        </h1>

        <div className="max-w-md mx-auto">
          <Card
            title="2-Bedroom Apartment in Kano"
            imageUrl="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=60"
            description="A spacious and modern 2-bedroom apartment located in the heart of Kano, Nigeria."
          />

          <div className="mt-6 text-center">
            <Button label="Book Now" onClick={() => alert('Booking...')} />
          </div>
        </div>
      </main>
    </>
  );
}