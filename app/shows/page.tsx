import Image from "next/image";

export default function ShowsPage() {
  const series = [
    {
      img: "/friends.jpg",
      title: "FRIENDS",
      Genre: "blah blah",
      Description: "blah blah",
    },
    { img: "/you.jpg", title: "YOU", Genre: "", Description: "" },
    { img: "/bbt.jpg", title: "Big Bang Theory", Genre: "", Description: "" },
    { img: "/young s.jpg", title: "Young Sheldon", Genre: "", Description: "" },
    { img: "/off campus.jpg", title: "Off Campus", Genre: "", Description: "" },
    { img: "/mismatched.jpg", title: "Mismatched", Genre: "", Description: "" },
    { img: "/little things.jpg", title: "Little Things", Genre: "", Description: "" },
    { img: "/adulting.jpg", title: "Dice Midea Adulting", Genre: "", Description: "" },
    { img: "/bads.jpg", title: "Ba....ds Of Bollywood", Genre: "", Description: "" },
  ];

  const movies = [
    { img: "/placeholder.jpg", title: "", Genre: "", Description: "" },
    { img: "/placeholder.jpg", title: "", Genre: "", Description: "" },
    { img: "/placeholder.jpg", title: "", Genre: "", Description: "" },
    { img: "/placeholder.jpg", title: "", Genre: "", Description: "" },
    { img: "/placeholder.jpg", title: "", Genre: "", Description: "" },
    { img: "/placeholder.jpg", title: "", Genre: "", Description: "" },
    { img: "/placeholder.jpg", title: "", Genre: "", Description: "" },
    { img: "/placeholder.jpg", title: "", Genre: "", Description: "" },
    { img: "/placeholder.jpg", title: "", Genre: "", Description: "" },
  ];

  const cartoons = [
    { img: "/shinchan.jpg", title: "Shinchan", Genre: "", Description: "" },
    { img: "/perman.jpg", title: "Perman", Genre: "", Description: "" },
    { img: "/hatori.jpg", title: "Ninja Hatori", Genre: "", Description: "" },
    { img: "/krish trish.jpg", title: "Krish Trish Baltiboy", Genre: "", Description: "" },
    { img: "/hanry.jpg", title: "Bss Karo Henry", Genre: "", Description: "" },
    { img: "/doremon.jpg", title: "Doremon", Genre: "", Description: "" },
  ];

  return (
    <main className="min-h-screen px-10 py-12">
      <section className="text-center">
        <h1 className="text-5xl font-bold text-red-900">
          🍿 My Entertainment Shelf
        </h1>
        <p className="mt-3 text-gray-700">
          TV shows, movies, and cartoons worth watching.
        </p>
      </section>

      <div className="mt-8 flex justify-center gap-4">
        <a
          href="#series"
          className="rounded border border-red-900 px-4 py-2 text-red-900 hover:bg-red-900 hover:text-white"
        >
          📺 Series
        </a>
        <a
          href="#movies"
          className="rounded border border-red-900 px-4 py-2 text-red-900 hover:bg-red-900 hover:text-white"
        >
          🎬 Movies
        </a>
        <a
          href="#cartoons"
          className="rounded border border-red-900 px-4 py-2 text-red-900 hover:bg-red-900 hover:text-white"
        >
          🎨 Cartoons
        </a>
      </div>

      <section id="series" className="mt-14">
        <h2 className="border-l-4 border-red-900 pl-3 text-3xl font-semibold">
          📺 TV Shows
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
          {series.map((serie, index) => (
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
                src={serie.img}
                alt={serie.title || "Series poster"}
                width={120}
                height={160}
                className="mx-auto rounded-md"
              />

              <h3 className="mt-3 text-center text-lg font-bold text-red-900">
                {serie.title || "Series Title"}
              </h3>

              <p className="mt-1 text-center text-sm font-medium text-red-900">
                {serie.Genre || "Genre"}
              </p>

              <p className="mt-2 text-center text-sm text-gray-700">
                {serie.Description || "Short description will come here."}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="movies" className="mt-14">
        <h2 className="border-l-4 border-red-900 pl-3 text-3xl font-semibold">
          🎬 Movies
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
          {movies.map((movie, index) => (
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
                src={movie.img}
                alt={movie.title || "Movie poster"}
                width={120}
                height={160}
                className="mx-auto rounded-md"
              />

              <h3 className="mt-3 text-center text-lg font-bold text-red-900">
                {movie.title || "Movie Title"}
              </h3>

              <p className="mt-1 text-center text-sm font-medium text-red-900">
                {movie.Genre || "Genre"}
              </p>

              <p className="mt-2 text-center text-sm text-gray-700">
                {movie.Description || "Short description will come here."}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="cartoons" className="mt-14 mb-10">
        <h2 className="border-l-4 border-red-900 pl-3 text-3xl font-semibold">
          🎨 Cartoons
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
          {cartoons.map((cartoon, index) => (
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
                src={cartoon.img}
                alt={cartoon.title || "Cartoon poster"}
                width={120}
                height={160}
                className="mx-auto rounded-md"
              />

              <h3 className="mt-3 text-center text-lg font-bold text-red-900">
                {cartoon.title || "Cartoon Title"}
              </h3>

              <p className="mt-1 text-center text-sm font-medium text-red-900">
                {cartoon.Genre || "Genre"}
              </p>

              <p className="mt-2 text-center text-sm text-gray-700">
                {cartoon.Description || "Short description will come here."}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
