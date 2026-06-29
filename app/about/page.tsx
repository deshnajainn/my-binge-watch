import Image from "next/image";
export default function about() {
  const techs = [
    { title: "React", img: "/react.jpg" },
    { title: "Next.js", img: "/next.png" },
    { title: "Tailwind CSS", img: "/css.jpg" },
    { title: "TypeScript", img: "/type.png" },
  ];
  return (
    <main className="flex min-h-screen flex-col items-center p-20">
      <h3 className="text-4xl font-bold">👋 Meet the Creator</h3>
      <p className="text-lg">Hi, I'm Deshna Jain!</p>
      <p>Welcome to My Binge Watch!🍿</p>
      <p>
        I'm a Software Developer intern. Along with coding, I love watching TV
        shows, stand-up comedy, movies, and discovering memorable stories and
        characters.This website is a small collection of some of my favorite
        shows and entertainment recommendations. I built this project to
        practice:
      </p>
      <div className="mt-4 flex gap-5">
        {techs.map((tech) => (
          <div
            key={tech.img}
            className="border p-4 rounded bg-olive-300 flex flex-col items-center"
          >
            <Image src={tech.img} alt={tech.title} width={40} height={50} />
            <h3 className="mt-2 font-semibold">{tech.title}</h3>
          </div>
        ))}
      </div>
      <div className="w-full h-px bg-gray-300 my-10"></div>
      <div className="mt-10 w-150 rounded-2xl border-2 border-red-900 bg-olive-300 p-6 shadow-xl flex flex-col items-center">
        <h2 className="mb-6 text-center text-2xl font-bold text-red-900">
          📬 Connect With Me
        </h2>

        <div className="flex flex-col gap-4">
          <a
            href="https://www.linkedin.com/in/deshnajain2222"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border bg-white p-3 text-center font-medium text-red-900 transition-all duration-300 hover:scale-105 hover:bg-red-900 hover:text-white visited:text-purple-700"
          >
            💼 Connect on LinkedIn
          </a>

          <a
            href="https://github.com/deshnajainn"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border bg-white p-3 text-center font-medium text-red-900 transition-all duration-300 hover:scale-105 hover:bg-red-900 hover:text-white visited:text-purple-700"
          >
            💻 View GitHub Projects
          </a>

          <a
            href="mailto:deshnapple@gmail.com"
            className="rounded-lg border bg-white p-3 text-center font-medium text-red-900 transition-all duration-300 hover:scale-105 hover:bg-red-900 hover:text-white visited:text-purple-700"
          >
            📧 Send me an Email
          </a>
        </div>
        <p className="mt-6 text-center text-sm italic text-red-900">
          Thanks for stopping by! 🍿
        </p>
      </div>
    </main>
  );
}
