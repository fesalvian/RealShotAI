import { motion } from "framer-motion";

export const MotionDiv = ({ children, delay = 0 }: any) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}          // movimento menor = mais suave
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: "-50px" }}  // inicia antes, sem travar
      transition={{
        duration: 0.6,
        delay,
        ease: [0.17, 0.55, 0.55, 1]            // ease-out mais gostoso
      }}
    >
      {children}
    </motion.div>
  );
};
