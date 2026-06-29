import Image from "next/image";

export default function StandupsPage() {
  const standups = [
    {
      img: "/samay.png",
      name: "Samay Raina",
      style: "Dark Humor / Crowd Work",
      description:
        "Known for his sharp timing, chess streams, and unpredictable comedy style.",
    },
    {
      img: "/aakash.jpg",
      name: "Aakash Gupta",
      style: "Observational Comedy",
      description:
        "His storytelling, expressions, and relatable everyday jokes make his comedy super fun.",
    },
    {
      img: "/gaurie.jpg",
      name: "Gaurie_B",
      style: "Relatable Comedy",
      description:
        "Known for relatable sketches, hilarious characters, and everyday situations that instantly connect with the audience.",
    },
    {
      img: "/bassi.jpg",
      name: "Anubhav Singh Bassi",
      style: "Storytelling Comedy",
      description:
        "His college, hostel, and real-life stories feel natural, funny, and full of energy.",
    },
    {
      img: "/anshu.jpg",
      name: "Anshu Mor",
      style: "Corporate / Life Comedy",
      description:
        "His comedy mixes everyday observations, corporate life, and simple relatable humor.",
    },
    {
      img: "/abhishek.jpg",
      name: "Abhishek Upmanyu",
      style: "Fast-paced Comedy",
      description:
        "Known for witty observations, quick delivery, and hilarious takes on everyday situations.",
    },
  ];

  return (
    <main className="min-h-screen px-10 py-12">
      <section className="text-center">
        <h1 className="text-5xl font-bold text-red-900">🎤 Laugh Out Loud</h1>
        <p className="mt-3 text-gray-700">
          A collection of comedians who never fail to make me laugh.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="border-l-4 border-red-900 pl-3 text-3xl font-semibold">
          🎙️ My Favorite Stand-up Comedians
        </h2>

        <div
          className="shows-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: "1.5rem",
            justifyItems: "center",
            maxWidth: "72rem",
            margin: "1.5rem auto 0",
          }}
        >
          {standups.map((comedian, index) => (
            <div
              key={index}
              className="show-card"
              style={{
                width: "100%",
                maxWidth: "13rem",
                border: "1px solid #7f1d1d",
                borderRadius: "0.75rem",
                background: "#f4f1d0",
                padding: "1rem",
                boxShadow: "0 4px 10px rgba(0, 0, 0, 0.08)",
              }}
            >
              <Image
                src={comedian.img}
                alt={comedian.name}
                width={120}
                height={160}
                className="mx-auto rounded-md"
              />

              <h3 className="mt-3 text-center text-lg font-bold text-red-900">
                {comedian.name}
              </h3>

              <p className="mt-1 text-center text-sm font-medium text-red-900">
                {comedian.style}
              </p>

              <p className="mt-2 text-center text-sm text-gray-700">
                {comedian.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
