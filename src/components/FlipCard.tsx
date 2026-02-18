import React, { useState } from "react";
import { motion } from "framer-motion";

interface FlipCardProps {
  front: React.ReactNode; // e.g., Login
  back: React.ReactNode;  // e.g., Registration
}

export const FlipCard: React.FC<FlipCardProps> = ({ front, back }) => {
  const [flipped, setFlipped] = useState(false);

  const handleFlip = () => setFlipped(!flipped);

  return (
    <div className="relative w-full max-w-md perspective-1000 mx-auto">
      <motion.div
        className="relative w-full"
        animate={{ rotateY: flipped ? -85 : 85 }} // rotate according to state
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Front side */}
        <motion.div
          className="absolute w-full backface-hidden"
          style={{ rotateY: 0 }}
        >
          {front}
        </motion.div>

        {/* Back side */}
        <motion.div
          className="absolute w-full backface-hidden"
          style={{ rotateY: 180 }}
        >
          {back}
        </motion.div>
      </motion.div>

      {/* Button to flip */}
      <button
        onClick={handleFlip}
        className="mt-6 px-4 py-2 bg-blue-500 text-white rounded-md"
      >
        {flipped ? "Go to Login" : "Go to Register"}
      </button>
    </div>
  );
};
