import Image from 'next/image';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4">
      <Image src="/images/logo.png" alt="Next.js logo" width={200} height={40} priority />
      <p className="cursor-default text-white">Drop the needle. Mark the place.</p>
    </div>
  );
}
