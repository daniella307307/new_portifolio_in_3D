import { motion } from "framer-motion";
import { Input } from "../components/Input";
import { Button } from "../components/Button";

interface RegisterProps {
  showRegister: boolean; // true = reveal Register, false = reveal registration
}

export default function Registe({ showRegister }: RegisterProps) {
  return (
    <div className="min-h-screen  bg-[#561C24] flex items-center justify-center relative overflow-hidden">
      {/* Background decorative elements */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-[#6D2932]/30 to-[#561C24] opacity-50"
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

      <div className="container mx-auto px-4 flex items-center justify-between max-w-6xl relative z-10">
        {/* Welcome Text Section */}
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hidden lg:block flex-1 pr-12"
        >
          <motion.h1
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-6xl font-bold mb-4 text-[#E8D8C4]"
          >
            Welcome
            <br />
            Back
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-xl text-[#C7B7A3] leading-relaxed"
          >
            Sign in to continue your journey with us. We're glad to see you again.
          </motion.p>
        </motion.div>

        {/* Register Card */}
        <motion.div
          initial={{ rotateY: showRegister ? -15 : 15, opacity: 0, scale: 0.9 }}
          animate={{ rotateY: 0, opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 160, damping: 20 }}
          className="w-full max-w-md bg-[#E8D8C4] rounded-2xl shadow-2xl p-6 lg:p-8"
          style={{ transformStyle: "preserve-3d" }}
        >
          <motion.h2
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-3xl font-bold mb-2 text-center text-[#561C24]"
          >
            Register
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-center text-[#6D2932] mb-6"
          >
            Create a new account to start your journey with us. We're excited to have you on board!
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-col gap-4"
          >
            {/* Social Register Buttons */}
            <div className="space-y-3">
              <motion.button
                whileHover={{ scale: 1.02, boxShadow: "0 4px 20px rgba(86, 28, 36, 0.2)" }}
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center justify-center gap-3 bg-white border-2 border-[#C7B7A3] text-[#561C24] font-semibold py-3 px-4 rounded-lg transition-all hover:border-[#6D2932]"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                Continue with Google
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02, boxShadow: "0 4px 20px rgba(86, 28, 36, 0.2)" }}
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center justify-center gap-3 bg-black text-white font-semibold py-3 px-4 rounded-lg transition-all hover:bg-gray-900"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                </svg>
                Continue with Apple
              </motion.button>
            </div>

            {/* Divider */}
            <div className="flex items-center gap-4 my-2">
              <div className="flex-1 h-px bg-[#C7B7A3]"></div>
              <span className="text-sm text-[#6D2932] font-medium">OR</span>
              <div className="flex-1 h-px bg-[#C7B7A3]"></div>
            </div>

            {/* Email and Password Inputs */}
            <Input 
            label="Username"
            placeholder="Enter your username"
            type="text"
            className="bg-white border-[#C7B7A3] focus:border-[#6D2932] focus:ring-[#6D2932] text-[#561C24] placeholder:text-[#C7B7A3]"
            />
            <Input
              label="Email "
              placeholder="Enter your email"
              type="email"
              className="bg-white border-[#C7B7A3] focus:border-[#6D2932] focus:ring-[#6D2932] text-[#561C24] placeholder:text-[#C7B7A3]"
            />
            <Input
              label="Confirm Password"
              placeholder="Confirm your password"
              type="password"
              className="bg-white border-[#C7B7A3] focus:border-[#6D2932] focus:ring-[#6D2932] text-[#561C24] placeholder:text-[#C7B7A3]"
            />
            <Input
              label="Password"
              placeholder="Enter your password"
              type="password"
              className="bg-white border-[#C7B7A3] focus:border-[#6D2932] focus:ring-[#6D2932] text-[#561C24] placeholder:text-[#C7B7A3]"
            />

            {/* Forgot Password Link */}
            <div className="text-right">
              <a href="/forgot-password" className="text-sm text-[#6D2932] hover:text-[#561C24] font-medium transition-colors">
                Forgot password?
              </a>
            </div>

            {/* Register Button */}
            <motion.div
              whileHover={{ scale: 1.02, boxShadow: "0 6px 25px rgba(86, 28, 36, 0.3)" }}
              whileTap={{ scale: 0.98 }}
            >
              <Button className="w-full bg-[#561C24] hover:bg-[#6D2932] text-[#E8D8C4] font-bold py-3 rounded-lg transition-all">
                Register
              </Button>
            </motion.div>

            {/* Sign Up Link */}
            <p className="text-center text-sm text-[#6D2932] mt-4">
              Already have an account?{" "}
              <a href="/login" className="font-bold text-[#561C24] hover:underline transition-all">
                Sign in
              </a>
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Mobile Welcome Text - Shows at top on small screens */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className=" lg:hidden  absolute top-8 left-0 right-0 text-center px-6"
      >
        <h1 className="text-4xl font-bold text-[#E8D8C4] mb-2">Welcome Back</h1>
        <p className="text-[#C7B7A3]">Sign in to continue</p>
      </motion.div>
    </div>
  );
}