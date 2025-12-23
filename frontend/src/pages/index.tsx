import Head from 'next/head';
import ProductList from '@/components/ProductList';

export default function Home() {
  return (
    <>
      <Head>
        <title>Product Lab</title>
        <meta name="description" content="Product Lab" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main className="min-h-screen bg-gray-50 dark:bg-zinc-900 p-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-8 text-center dark:text-white">Product Lab</h1>
          <ProductList />
        </div>
      </main>
    </>
  );
}
