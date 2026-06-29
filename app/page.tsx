"use client";
import Navbar from "./Navbar";
import { useState } from "react";
import { useEffect } from "react";
export default function Home() {
  const words = ["TV shows", "movies", "stand-ups", "cartoons", "music videos"];
  const oneliners = [
    "Hello, you!",
    "How you doin'?",
    "See? He’s her lobster!",
    "Friends, flirtation, forever.",
  ];
  const moods = [
    { img: "./laugh.jpg", title: "Laugh" },
    { img: "./love.jpg", title: "Romance" },
    { img: "./thrill.jpg", title: "Thrill" },
    { img: "./action.jpg", title: "Action" },
  ];
  const allGoals = [
    "🍿 Watch 1 episode",
    "😂 Laugh at least once",
    "📵 Don't check your phone",
    "⭐ Rate what you watched",
    "🎬 Try a new genre",
    "🥤 Drink water during the break",
    "🍫 Grab your favorite snack",
    "🎤 Watch 10 minutes of stand-up",
    "📺 Finish without skipping the intro",
    "📝 Recommend today's watch to a friend",
    "🎧 Listen to one soundtrack from a show",
    "❤️ Add one show to your favorites",
    "👩‍❤️‍👨 Cuddles and your comfort episode",
  ];
  const recommendations = [
    "📺 Friends",
    "🔪 YOU",
    "🧠 Sherlock",
    "😂 The Big Bang Theory",
    "👨‍👩‍👦 Young Sheldon",
    "🎤 Samay Raina",
    "🎤 Anshu Mor",
  ];
  const guesses = [
    {
      clue: "How you doin'?",
      answer: "Friends",
    },
    {
      clue: "Bazinga!",
      answer: "The Big Bang Theory",
    },
    {
      clue: "Hello, You.",
      answer: "YOU",
    },
    {
      clue: "I'm not crazy, my mother had me tested.",
      answer: "The Big Bang Theory",
    },
  ];
  const [currentGuess, setCurrentGuess] = useState(guesses[0]);
  const [showAnswer, setShowAnswer] = useState(false);
  const nextGuess = () => {
    const randomIndex = Math.floor(Math.random() * guesses.length);

    setCurrentGuess(guesses[randomIndex]);
    setShowAnswer(false);
  };
  const [recommendation, setRecommendation] = useState("");
  const surpriseMe = () => {
    const randomIndex = Math.floor(Math.random() * recommendations.length);
    setRecommendation(recommendations[randomIndex]);
  };
  const [todayGoals, setTodayGoals] = useState<string[]>([]);

  useEffect(() => {
    const shuffled = [...allGoals].sort(() => Math.random() - 0.5);
    setTodayGoals(shuffled.slice(0, 4));
  }, []);
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % oneliners.length);
    }, 1000);
    return () => clearInterval(interval);
  }, [oneliners.length]);
  return (
    <>
      <main className="flex min-h-screen flex-col items-center p-20">
        <div className="flex justify-between w-full max-w-6xl mx-auto mb-10 gap-3">
          <div>
            <h1 className="text-4xl font-bold text-shadow-orange-300">
              Welcome to My Binge Watch
            </h1>
            <p className="mt-2">A collection of my favourite</p>
            <p className="mt-4 animate-bounce">{words.join(", ")}</p>
          </div>
          <div className="border p-2 shadow-lg rounded-lg w-1/2 h-42 flex flex-col items-center bg-red-900 text-white">
            <p className="mt-4 text-lg">{oneliners[index]}</p>
            <p className="mt-4 text-lg">{oneliners[index]}</p>
            <p className="mt-4 text-lg">{oneliners[index]}</p>
          </div>
        </div>
        <h3 className="">What are you in the mood for today ?</h3>
        <div className="flex gap-22 mt-4 mb-10">
          {moods.map((mood) => (
            <div
              key={mood.img}
              className="border p-4 rounded bg-olive-300 items-center-safe"
            >
              <img
                src={mood.img}
                alt={mood.title}
                className="w-32 h-32 rounded-full"
              />
              <p>{mood.title}</p>
            </div>
          ))}
        </div>
        <h3>Lte's decide today's watch goal</h3>
        <div className="border rounded-lg p-4 shadow-md bg-red-900 text-white mt-2">
          <h2 className="text-2xl font-bold mb-3">🍿 Today's Watch Goals</h2>

          {todayGoals.map((goal, index) => (
            <p key={index} className="mt-2">
              {goal}
            </p>
          ))}
        </div>
        <div className="w-full h-px bg-gray-300 my-10"></div>
        <div className="flex gap-20">
          <div className="border rounded-lg p-5 shadow-lg w-full bg-olive-300">
            <h2 className="text-2xl font-bold">🎲 Surprise Me</h2>

            <button
              onClick={surpriseMe}
              className="mt-4 rounded bg-red-900 text-white px-4 py-2"
            >
              Recommend
            </button>

            <p className="mt-4 text-lg">
              {recommendation || "Click the button for a surprise!"}
            </p>
          </div>
          <div className="border rounded-lg p-5 shadow-lg w-full">
            <h2 className="text-2xl font-bold">🎭 Guess the Show</h2>

            <p className="mt-4 italic">"{currentGuess.clue}"</p>

            <button
              onClick={() => setShowAnswer(true)}
              className="mt-4 rounded bg-red-900 text-white px-4 py-2"
            >
              Reveal Answer
            </button>

            {showAnswer && (
              <p className="mt-4 font-bold">✅ {currentGuess.answer}</p>
            )}

            <button
              onClick={nextGuess}
              className="mt-3 rounded bg-gray-300 px-4 py-2"
            >
              Next Question
            </button>
          </div>
        </div>
      </main>
    </>
  );
}
