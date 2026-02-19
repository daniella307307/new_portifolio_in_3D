import { motion } from "framer-motion";
import { Input } from "../components/Input";
function ForgotPassword() {
  return (
    <div className="min-h-screen w-full bg-[#561C24] flex items-center justify-center relative overflow-hidden">
      {/* Background decorative elements */}
      <motion.div
        className="absolute  bg-gradient-to-br from-[#6D2932]/30 to-[#561C24] opacity-50"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: "100vh", opacity: 0 }}
            animate={{ y: "-10vh", opacity: [0, 1, 0] }}
            transition={{
              duration: 5 + i,
              repeat: Infinity,
              delay: i * 2,
              ease: "linear",
            }}
            className="absolute text-pink-300/40"
            style={{ left: `${i * 20}%`, fontSize: `${i + 1}rem` }}
          >
              {/** circular svg */}
            <div className="w-6 h-6 rounded-full bg-pink-300/40"></div>
            
          </motion.div>
        ))}
      </div>
        <div className="w-[42em] mx-auto px-6 flex items-center justify-between max-w-6xl relative z-10">
            {/* forgot password card */}
            <motion.div
                initial={{ rotateY: 15, opacity: 0, scale: 0.9 }}
                animate={{ rotateY: 0, opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 160, damping: 20 }}
                className="w-full max-w-md bg-[#E8D8C4] rounded-2xl shadow-2xl p-8 lg:p-10"
                style={{ transformStyle: "preserve-3d" }}
            >
                <motion.h2
                    initial={{ y: -30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="text-3xl font-bold mb-2 text-center text-[#561C24]"
                >
                    Forgot Password
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="text-center text-[#6D2932] mb-6"
                >
                    Enter your email to reset your password.
                </motion.p>
                <Input
                    label="Email"
                    placeholder="Enter your email"
                    type="email"
                        className="bg-white border-[#C7B7A3] focus:border-[#6D2932] focus:ring-[#6D2932] text-[#561C24] placeholder:text-[#C7B7A3]"
                />
                <button
                    className="w-full mt-4 py-3 bg-[#561C24] text-white rounded-md hover:bg-[#6D2932] transition-colors"
                >
                    Reset Password
                </button>
            </motion.div>
        </div>
    </div>

  );
}

export default ForgotPassword;
