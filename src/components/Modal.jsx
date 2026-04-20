import { createPortal } from 'react-dom';
import { motion } from 'motion/react';




export default function Modal({ title, children, onClose }) {



  return createPortal(
    <>
      <div className="backdrop" onClick={onClose} />
      <motion.dialog
        variants={{
          visible: { opacity: 1, y: 0 },
          hidden: { opacity: 0, y: 30 },
          exit: { opacity: 0, y: 30 },
        }}
        initial="hidden"
        animate="visible"
        exit="exit"
        open className="modal">
        <h2>{title}</h2>
        {children}
      </motion.dialog >
    </>,
    document.getElementById('modal')
  );
}
