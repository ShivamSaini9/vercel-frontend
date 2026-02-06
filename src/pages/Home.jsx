import { motion } from "framer-motion";
import Sidebar from "../components/Sidebar";
import Community from "../components/Community";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white flex gap-6 p-4">
      {/* <Sidebar /> */}

      <main className="flex-1">
        {/* Hero */}
        <section className="mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-3">
            Imagine. Generate.{" "}
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Create.
            </span>
          </h1>
          <p className="text-slate-400 max-w-2xl">
            Explore AI-powered tools and discover creations shared by the
            community. Turn ideas into visuals, words, and experiences.
          </p>
        </section>

        {/* Community Creations */}
        <section>
          <h2 className="text-2xl font-bold mb-6">Community Creations</h2>
          <Community />
        </section>
      </main>
    </div>
  );
};

export default Home;
