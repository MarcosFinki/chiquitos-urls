import Navbar from '../components/Navbar';
import UrlForm from '../components/UrlForm';

export default function Home() {
  return (
    <div className="bg-[#E2E2E2] min-h-screen">
      <Navbar />

      <main className="w-full px-4 py-12 text-center">
        <h1 className="text-[64px] text-[#ABABAB] font-bold mb-4 whitespace-nowrap overflow-hidden text-ellipsis">
          Welcome to Chiquito's Urls
        </h1>

        <h2 className="text-[36px] text-[#46494C] font-medium mb-10">
          Create short links instantly
        </h2>

        <div className="flex justify-center">
          <UrlForm />
        </div>
      </main>
    </div>
  );
}
