import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ChessQueen, Gem, LogIn, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const Navbar = ({ onMenuClick = () => {} }) => {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <header
      className="
      sticky top-0 z-50 h-16
      bg-[#020617]/80 backdrop-blur-xl
      border-b border-white/10
      flex items-center justify-between
      px-4 sm:px-6
    "
    >
      {/* LEFT */}
      <div className="flex items-center gap-3">
        {/* MOBILE MENU */}
        <button
          onClick={onMenuClick}
          className="lg:hidden text-white/80 hover:text-white transition"
        >
          ☰
        </button>

        {/* LOGO */}
        <motion.div
          whileHover={{ rotate: 8, scale: 1.05 }}
          onClick={() => navigate("/")}
          className="cursor-pointer flex items-center"
        >
          <Sparkles className="w-8 h-8 text-violet-400 drop-shadow-[0_0_10px_rgba(139,92,246,0.6)]" />
        </motion.div>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-4">
        {user ? (
          <span className="hidden lg:inline text-sm text-slate-300">
            Welcome, <span className="text-white">{user.fullName}</span>
          </span>
        ) : (
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate("/app/pricing")}
              className="
              flex items-center gap-2
              rounded-full px-4 py-2
              bg-white/5 backdrop-blur
              border border-white/10
              text-sm text-slate-300
              hover:text-white hover:border-violet-500/40 transition
            "
            >
              <Gem size={16} />
              <span className="hidden sm:inline">Pricing</span>
            </button>

            <button
              onClick={() => navigate("/login")}
              className="
              flex items-center gap-2
              rounded-full px-4 py-2
              bg-white/5 backdrop-blur
              border border-white/10
              text-sm text-slate-300
              hover:text-white hover:border-violet-500/40 transition
            "
            >
              <LogIn size={16} />
              <span className="hidden sm:inline">Sign In</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
