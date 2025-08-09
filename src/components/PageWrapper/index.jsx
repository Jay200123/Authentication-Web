import { motion } from "motion/react";
import { pageVariants, pageTransition } from "@utils";

export default function PageWrapper({ children }) {
  return (
    <>
      <motion.div
        initial="initial"
        animate="in"
        exit="out"
        variants={pageVariants}
        transition={pageTransition}
      >
        {children}
      </motion.div>
    </>
  );
}
