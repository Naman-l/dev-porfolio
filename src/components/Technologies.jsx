import { RiReactjsLine } from "react-icons/ri";
import { FaAngular } from "react-icons/fa";
import { FaNodeJs } from "react-icons/fa";
import { FaSass } from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";
import { SiTypescript } from "react-icons/si";
import { motion } from "framer-motion";

const iconVariants = (duration) => ({
  initial: { y: -10 },
  animate: {
    y: [10, -10],
    transition: {
      duration: duration,
      ease: "linear",
      repeat: Infinity,
      repeatType: "reverse",
    },
  },
});

const Technologies = ({ isDarkMode }) => {
  return (
    <div id="technologies" className="border-b border-neutral-800 pb-16">
      <motion.h1
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -100 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
        className={`my-10 text-center text-4xl ${
          isDarkMode ? "text-neutral-600" : ""
        }`}
      >
        Technologies
      </motion.h1>
      <motion.div
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: 100 }}
        transition={{ duration: 1.5 }}
        viewport={{ once: true }}
        className="flex flex-wrap items-center justify-center gap-4"
      >
        <motion.div
          variants={iconVariants(2.5)}
          initial="initial"
          animate="animate"
          className="group relative rounded-2xl border-4 border-neutral-800 p-4"
        >
          <span className="pointer-events-none absolute left-1/2 top-0 z-10 mb-2 w-max -translate-x-1/2 -translate-y-full rounded bg-neutral-800 px-2 py-1 text-lg text-white opacity-0 transition-opacity group-hover:opacity-100">
            React
          </span>
          <RiReactjsLine className="text-7xl text-cyan-400" />
        </motion.div>
        <motion.div
          variants={iconVariants(3)}
          initial="initial"
          animate="animate"
          className="group relative rounded-2xl border-4 border-neutral-800 p-4"
        >
           <span className="pointer-events-none absolute left-1/2 top-0 z-10 mb-2 w-max -translate-x-1/2 -translate-y-full rounded bg-neutral-800 px-2 py-1 text-lg text-white opacity-0 transition-opacity group-hover:opacity-100">
            Angular
          </span>
          <FaAngular className="text-7xl text-red-700" />
        </motion.div>
        <motion.div
          variants={iconVariants(5)}
          initial="initial"
          animate="animate"
          className="group relative rounded-2xl border-4 border-neutral-800 p-4"
        >
           <span className="pointer-events-none absolute left-1/2 top-0 z-10 mb-2 w-max -translate-x-1/2 -translate-y-full rounded bg-neutral-800 px-2 py-1 text-lg text-white opacity-0 transition-opacity group-hover:opacity-100">
            Node JS
          </span>
          <FaNodeJs className="text-7xl text-green-500" />
        </motion.div>
        <motion.div
          variants={iconVariants(2)}
          initial="initial"
          animate="animate"
          className="group relative rounded-2xl border-4 border-neutral-800 p-4"
        >
           <span className="pointer-events-none absolute left-1/2 top-0 z-10 mb-2 w-max -translate-x-1/2 -translate-y-full rounded bg-neutral-800 px-2 py-1 text-lg text-white opacity-0 transition-opacity group-hover:opacity-100">
            SaSS
          </span>
          <FaSass className="text-7xl text-pink-400" />
        </motion.div>
        <motion.div
          variants={iconVariants(4)}
          initial="initial"
          animate="animate"
          className="group relative rounded-2xl border-4 border-neutral-800 p-4"
        >
           <span className="pointer-events-none absolute left-1/2 top-0 z-10 mb-2 w-max -translate-x-1/2 -translate-y-full rounded bg-neutral-800 px-2 py-1 text-lg text-white opacity-0 transition-opacity group-hover:opacity-100">
            Tailwind CSS
          </span>
          <SiTailwindcss className="text-7xl text-cyan-400" />
        </motion.div>
        <motion.div
          variants={iconVariants(4)}
          initial="initial"
          animate="animate"
          className="group relative rounded-2xl border-4 border-neutral-800 p-4"
        >
           <span className="pointer-events-none absolute left-1/2 top-0 z-10 mb-2 w-max -translate-x-1/2 -translate-y-full rounded bg-neutral-800 px-2 py-1 text-lg text-white opacity-0 transition-opacity group-hover:opacity-100">
            TypeScript
          </span>
          <SiTypescript className="text-7xl text-blue-500" />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Technologies;
