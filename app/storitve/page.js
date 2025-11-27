export const metadata = {
  title: "Storitve | Koren Law",
  description:
    "Pravne storitve, detektivske storitve, projekti in skladnost podjetij.",
};

export default function StoritvePage() {
  return (
    <div className="min-h-screen bg-gray-50 py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-red-600 mb-12">
          Naše storitve
        </h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Pravna podpora */}
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <h2 className="text-xl font-bold mb-2">Pravna podpora</h2>
            <p className="text-gray-600 mb-4">
              Pravna pomoč, podpora in svetovanje za podjetja.
            </p>
            <a
              href="/storitve/pravna-podpora"
              className="text-red-600 font-semibold hover:underline"
            >
              Preberi več →
            </a>
          </div>

          {/* Detektivske storitve */}
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <h2 className="text-xl font-bold mb-2">Detektivske storitve</h2>
            <p className="text-gray-600 mb-4">
              Diskretno zbiranje informacij in preiskave.
            </p>
            <a
              href="/storitve/detektivske-storitve"
              className="text-red-600 font-semibold hover:underline"
            >
              Preberi več →
            </a>
          </div>

          {/* Vodenje projektov */}
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <h2 className="text-xl font-bold mb-2">Vodenje projektov</h2>
            <p className="text-gray-600 mb-4">
              Izkušeno vodenje projektov za podjetja.
            </p>
            <a
              href="/storitve/vodenje-projektov"
              className="text-red-600 font-semibold hover:underline"
            >
              Preberi več →
            </a>
          </div>

          {/* Storitve skladnosti */}
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <h2 className="text-xl font-bold mb-2">Skladnost podjetij</h2>
            <p className="text-gray-600 mb-4">
              Priprava, nadzor in pregled skladnosti.
            </p>
            <a
              href="/storitve/storitve-skladnosti"
              className="text-red-600 font-semibold hover:underline"
            >
              Preberi več →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
