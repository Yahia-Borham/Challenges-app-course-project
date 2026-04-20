


import { motion } from "motion/react";

export default function Badge({ caption }) {
  return <motion.span
    initial={{ scale: 0, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}

    className="badge">
    {caption}</motion.span>;
}
