import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-400/20 blur-3xl rounded-full" />

      <div className="max-w-6xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 items-center">
        
        {/* LEFT */}
        <div className="z-10">
          <p className="text-cyan-300 uppercase tracking-[0.3em] mb-4 text-sm">
            Creative Developer
          </p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold leading-tight"
          >
            Nandita
            <br />
            Meddina
          </motion.h1>

          <p className="text-slate-300 mt-6 max-w-lg leading-relaxed">
            Building cozy interactive experiences through
            front-end development, game design, and visual storytelling.
          </p>

          <div className="flex gap-4 mt-8">
            <button className="bg-cyan-400 text-black px-6 py-3 rounded-full font-medium hover:scale-105 transition">
              View Projects
            </button>

            <button className="border border-white/20 px-6 py-3 rounded-full hover:bg-white/10 transition">
              Contact Me
            </button>
          </div>
        </div>

        {/* RIGHT */}
        <div className="relative h-[500px] hidden md:flex items-center justify-center">

          {/* Main Card */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              repeat: Infinity,
              duration: 4,
            }}
            className="w-[320px] h-[400px] rounded-[2rem]
            bg-white/10 backdrop-blur-xl border border-white/10
            shadow-2xl p-6 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-cyan-300" />

            <p className="text-cyan-300 text-sm tracking-widest">
              STATUS
            </p>

            <h2 className="text-3xl font-bold mt-4">
              Open for
              <br />
              Opportunities
            </h2>

            <div className="mt-8 space-y-4">
              <div className="bg-white/5 rounded-xl p-4">
                Front-End Development
              </div>

              <div className="bg-white/5 rounded-xl p-4">
                UI / UX Design
              </div>

              <div className="bg-white/5 rounded-xl p-4">
                Game Development
              </div>
            </div>
          </motion.div>

          {/* Floating Circle */}
          <div className="absolute w-32 h-32 border border-cyan-300/30 rounded-full top-10 right-10" />

          <div className="absolute w-20 h-20 bg-cyan-300/20 blur-2xl rounded-full bottom-10 left-10" />
        </div>
      </div>
    </section>
  );
}