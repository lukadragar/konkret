export const metadata = {
  title:
    "Konkret | Pravne storitve, detektivske storitve, skladnost in projekti",
  description: "Strokovne pravne storitve in projektno vodenje za podjetja.",
};

export default function Home() {
  return (
    <div className=" bg-gray-50">
      {/* Hero / O nas */}
      <section className="w-full bg-white py-16 px-6 text-center shadow-sm">
        <h1 className="text-4xl font-bold text-red-600 mb-4">O nas</h1>
        <p className="text-lg text-gray-700 max-w-3xl mx-auto">
          Podjetje Konkret nudi pravno podporo podjetjem, detektivske storitve,
          projektno vodenje ter storitve skladnosti. Lastnik podjetja je
          strokovnjak z dolgoletnimi izkušnjami v pravnih postopkih, nadzorih in
          projektnih okoljih.
        </p>
      </section>

      {/* Kartice storitev + ozadje */}

      <section
        className="relative py-24 px-6 min-h-[500px] bg-cover bg-center"
        style={{ backgroundImage: "url('/homepage-background.png')" }}
      >
        {/* Temni overlay */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Naslov sekcije */}
        <h2 className="relative text-3xl font-bold text-white text-center mb-10 fade-in">
          Naše storitve
        </h2>

        {/* Kartice */}
        <div className="relative max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-8 fade-in">
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <h3 className="text-xl font-bold mb-2">Pravna podpora</h3>
            <p className="text-gray-600 mb-4">
              Strokovna pravna pomoč za podjetja.
            </p>
            <a
              href="/storitve/pravna-podpora"
              className="text-red-600 font-semibold hover:underline"
            >
              Preberi več →
            </a>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <h3 className="text-xl font-bold mb-2">Detektivske storitve</h3>
            <p className="text-gray-600 mb-4">
              Zanesljive in diskretne storitve.
            </p>
            <a
              href="/storitve/detektivske-storitve"
              className="text-red-600 font-semibold hover:underline"
            >
              Preberi več →
            </a>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <h3 className="text-xl font-bold mb-2">Vodenje projektov</h3>
            <p className="text-gray-600 mb-4">Projektno vodenje za podjetja.</p>
            <a
              href="/storitve/vodenje-projektov"
              className="text-red-600 font-semibold hover:underline"
            >
              Preberi več →
            </a>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <h3 className="text-xl font-bold mb-2">Skladnost podjetij</h3>
            <p className="text-gray-600 mb-4">
              Podpora pri skladnosti in regulativi.
            </p>
            <a
              href="/storitve/storitve-skladnosti"
              className="text-red-600 font-semibold hover:underline"
            >
              Preberi več →
            </a>
          </div>
        </div>
      </section>

      {/* Kontakt blok */}
      <section className="bg-red-600 text-white py-12 text-center">
        <h2 className="text-3xl font-bold mb-4">Stopite v stik z nami</h2>
        <p className="mb-6">
          Za vprašanja ali ponudbo izpolnite naš kontaktni obrazec.
        </p>
        <a
          href="/kontakt"
          className="inline-block bg-white text-red-600 px-6 py-3 rounded-lg font-semibold shadow hover:bg-gray-200 transition"
        >
          Kontaktni obrazec
        </a>
      </section>
    </div>
  );
}
