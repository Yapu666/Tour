import Link from 'next/link';

async function Destination() {
  // Fetch destinations from OpenTripMap using a valid key
  const response = await fetch(
    'https://api.opentripmap.com/0.1/en/places/radius?radius=5000&lon=85.324&lat=27.7172&limit=9&apikey=YOUR_KEY_HERE',
    { cache: 'no-store' }
  );
  const data = await response.json();
  const destinations = data.features || [];

  return (
    <div className=" bg-gray-100 min-h-screen">
      <div
        className="relative bg-cover bg-center h-[80vh]"
        style={{
          backgroundImage:
            "url('https://images.travelandleisureasia.com/wp-content/uploads/sites/3/2024/07/22175004/boudhanath-stupa.jpeg')",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="relative z-10 text-center text-white flex flex-col justify-center items-center h-full">
          <h1 className="text-5xl font-bold mb-4">Top destinations</h1>
          <p className="text-lg mb-6">
            Your journey begins here. Explore the world's most breathtaking
            destinations with us.
          </p>
        </div>
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {destinations.map((destination) => {
          const id = destination.properties.xid;
          const name = destination.properties.name || 'Unnamed Destination';
          const desc = destination.properties.kinds || 'No description available.';
          const [lon, lat] = destination.geometry.coordinates;

          if (!id) return null;

          return (
            <li
              key={id}
              className="container bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition-shadow border border-gray-200"
            >
              <Link href={`/country/${id}`} className="block">
                <img
                  src={`https://picsum.photos/400/250?random=${id}`}
                  alt={name}
                  className="w-full h-48 object-cover rounded-t-lg mb-4 hover:scale-110 transition-transform duration-300"
                />
                <h2 className="text-xl font-semibold text-blue-600 hover:underline mb-2">
                  {name}
                </h2>
              </Link>
              <p className="text-gray-600 text-sm">
                {desc.substring(0, 150)}...
              </p>
              <p className="text-xs text-gray-500 mt-2">
                📍 {lat.toFixed(4)}, {lon.toFixed(4)}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default Destination;
