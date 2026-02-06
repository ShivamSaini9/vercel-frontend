import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, Zap, Shield, Rocket, Gem } from "lucide-react";

import {
  pageVariants,
  containerVariants,
  cardVariants,
  buttonMotion,
} from "../utils/motion";

const Button = ({ children, className = "", ...props }) => (
  <motion.button
    {...buttonMotion}
    className={`relative overflow-hidden rounded-2xl px-6 py-3 font-medium 
    bg-gradient-to-r from-violet-600 to-cyan-500 
    shadow-lg shadow-violet-500/30 hover:opacity-90 transition ${className}`}
    {...props}
  >
    {children}
  </motion.button>
);

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen bg-[#020617] text-white">
      {/* Header */}
      <header
        className="sticky top-0 z-50 h-16
        bg-[#020617]/80 backdrop-blur-xl
        border-b border-white/10
        flex items-center justify-between px-4 sm:px-6"
      >
        <div className="flex items-center gap-2 text-xl sm:text-2xl font-bold">
          <Sparkles className="h-6 w-6 text-violet-400" />
          <span>SwiftAI</span>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <button
            onClick={() => navigate("/app/pricing")}
            className="flex items-center gap-2 
            rounded-full px-3 py-2 sm:px-4
            bg-white/5 backdrop-blur
            border border-white/10
            text-xs sm:text-sm text-slate-300
            hover:text-white hover:border-violet-500/40 transition"
          >
            <Gem size={14} />
            Pricing
          </button>

          <button
            onClick={() => navigate("/home")}
            className="flex items-center gap-2 
            rounded-full px-3 py-2 sm:px-4
            bg-white/5 backdrop-blur
            border border-white/10
            text-xs sm:text-sm text-slate-300
            hover:text-white hover:border-violet-500/40 transition"
          >
            Get Started
          </button>
        </div>
      </header>

      {/* Hero */}

      <main className="relative z-10 flex flex-col items-center">
        {/* Background */}
        <div className="absolute inset-0 bg-[url('/gradient.jpg')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#020617] via-cyan-700/10 to-[#020617]" />
        {/* ===== Fixed Background (NO RE-RENDER) ===== */}
        {/* <div className="">
          <div
            className="absolute inset-0 bg-[url('/gradient.jpg')] bg-cover bg-center"
            style={{
              willChange: "transform",
              transform: "translateZ(0)",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#020617] via-cyan-700/10 to-[#020617]" />
        </div> */}
        <motion.div
          variants={pageVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 flex flex-col items-center pt-16 sm:pt-24 text-center"
        >
          <h1 className="z-10 text-3xl sm:text-5xl md:text-6xl font-extrabold max-w-4xl leading-tight px-4">
            Create Amazing Content{" "}
            <span className="block sm:inline">With AI Tools</span>
          </h1>

          <p className="z-10 mt-6 text-base sm:text-lg text-slate-300 max-w-2xl px-4">
            Generate blogs, ads, social posts, images, voice & marketing content
            in seconds using powerful AI.
          </p>

          <button
            onClick={() => navigate("/home")}
            className="mt-10 z-20 rounded-full px-10 py-4
          bg-black/5 backdrop-blur
          border border-white/20
          text-sm sm:text-base
          hover:border-white/40 hover:bg-black/10 transition"
          >
            Start Creating Now
          </button>

          {/* Preview Image */}
          <div className="my-14 w-full max-w-5xl px-4">
            <div
              className="p-4 sm:p-6 rounded-[28px]
            bg-white/10 backdrop-blur-xl
            border border-white/20 shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
            >
              <div className="rounded-2xl overflow-hidden bg-black">
                <img
                  src="home.png"
                  alt="Preview"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </main>

      {/* Social Proof */}
      <section className="relative z-10 py-24 px-6 sm:px-6 text-center">
        {/* Social Proof */}
        <div className="mt-10 flex flex-col items-center gap-3 z-10">
          {/* Avatars */}
          <div className="flex -space-x-3 ">
            {[1, 2, 3, 4, 5].map((i) => (
              <img
                key={i}
                src={`/image-${i}.png`}
                alt="User avatar"
                loading="lazy"
                className="h-10 w-10 sm:h-14 sm:w-14 rounded-full
        border border-white/20 bg-black object-cover"
              />
            ))}
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold mb-4">
            Trusted by{" "}
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              100,000+ Creators
            </span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto mb-12 text-sm sm:text-base">
            Marketers, founders, influencers & teams worldwide use SwiftAI to
            create faster and smarter.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { value: "100K+", label: "Active Creators" },
            { value: "5M+", label: "Contents Generated" },
            { value: "120+", label: "Countries Worldwide" },
          ].map((stat, i) => (
            <div
              key={i}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6"
            >
              <h3 className="text-3xl font-extrabold text-cyan-400 mb-2">
                {stat.value}
              </h3>
              <p className="text-slate-400 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-20 grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {[
          {
            icon: Zap,
            title: "Lightning Fast",
            desc: "Instant AI-generated content with blazing speed.",
          },
          {
            icon: Shield,
            title: "Secure & Private",
            desc: "Your data is encrypted and never shared.",
          },
          {
            icon: Rocket,
            title: "Boost Productivity",
            desc: "Create 10x more content in less time.",
          },
        ].map((feature, i) => (
          <motion.div
            key={i}
            variants={cardVariants}
            className="bg-white/5 hover:bg-white/10 transition
            backdrop-blur-xl border border-white/10 rounded-2xl p-6 text-center"
          >
            <feature.icon className="h-10 w-10 mx-auto text-cyan-400 mb-4" />
            <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
            <p className="text-slate-400 text-sm">{feature.desc}</p>
          </motion.div>
        ))}
      </motion.section>

      {/* CTA */}
      <section className="relative z-10 text-center py-20 px-4">
        <h2 className="text-2xl sm:text-4xl font-bold mb-8">
          Create your next artwork, with the power of{" "}
          <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
            Swift AI
          </span>
        </h2>

        <Button onClick={() => navigate("/home")} className="px-10 py-4">
          Get Started Free
        </Button>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 py-6 text-center text-slate-500 text-xs sm:text-sm">
        © {new Date().getFullYear()} SwiftAI. All rights reserved.
      </footer>
    </div>
  );
};

export default Landing;
