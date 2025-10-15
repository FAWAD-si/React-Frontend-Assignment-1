import { useEffect, useState } from "react";
import homebg from "../assets/home-bg.jpeg";

export default function Home() {
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const storedEmail = localStorage.getItem("userEmail");
    if (storedEmail) {
      const namePart = storedEmail.split("@")[0];
      const capitalizedName = namePart.charAt(0).toUpperCase() + namePart.slice(1);
      setUserName(capitalizedName);
    }
  }, []);

  return (
    <section className="relative min-h-[100vh] flex flex-col justify-center items-center text-center px-6 overflow-hidden">
      <img
        src={homebg}
        alt="Students preparing for exams"
        className="absolute inset-0 w-full h-full object-cover opacity-15"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-blue-950/80 via-blue-950/70 to-blue-950/90"></div>

      <div className="relative z-10 max-w-3xl text-white">
        <h2 className="text-5xl md:text-6xl font-extrabold mb-4 drop-shadow-lg">
          {userName ? (
            <>
              Welcome, <span className="text-blue-300">{userName}</span> 👋
            </>
          ) : (
            <>
              Welcome to <span className="text-blue-300">AceIT</span>
            </>
          )}
        </h2>
        <p className="text-lg md:text-xl text-blue-100 leading-relaxed">
          Your ultimate platform for online MCQ-based test preparation.
          Whether you’re a student aiming to boost performance or an admin
          managing exams, AceIT delivers a seamless, real-time testing
          experience with modern analytics and interactive learning.
        </p>

        <button className="mt-8 px-8 py-3 bg-blue-900 text-white font-semibold rounded-full hover:bg-blue-800 transition-all duration-300 shadow-lg hover:scale-105">
          Get Started
        </button>
      </div>
    </section>
  );
}
