import React from "react";
import Lottie from "lottie-react";
import { motion } from "framer-motion";
import treeLoader from "../public/Plants.json"; // your downloaded Lottie file

const Loader = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black"
    >
      <div className="w-20 h-20">
        <Lottie animationData={treeLoader} loop={true} />
      </div>

      <motion.p
        className="text-green-400 mt-15 font-semibold tracking-wide"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        Growing your green space...
      </motion.p>
    </motion.div>
  );
};

export default Loader;
