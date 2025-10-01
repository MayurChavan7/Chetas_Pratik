import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, animate } from "framer-motion";
import { Users, Building2, Droplet } from "lucide-react";

const stats = [
  { id: 1, icon: <Droplet size={70} className="text-cyan-500" />, number: 400000, label: "Meters Installed" },
  { id: 2, icon: <Users size={70} className="text-blue-500" />, number: 150, label: "Happy Clients" },
  { id: 3, icon: <Building2 size={70} className="text-teal-500" />, number: 100, label: "Projects Completed" },
];

const CountUpNumber = ({ target, duration = 2.5 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const count = useMotionValue(0);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const unsubscribe = count.on("change", (v) => setDisplay(Math.floor(v)));
    return unsubscribe;
  }, [count]);

  useEffect(() => {
    if (isInView) {
      const animation = animate(count, target, { duration, ease: "easeOut" });
      return () => animation.stop();
    }
  }, [isInView, target, count, duration]);

  return <span ref={ref}>{display.toLocaleString()}+</span>;
};

const StatsSection = () => {
  return (
    <section className="relative w-full py-32 px-6 sm:px-10 overflow-hidden bg-sky-100">
      {/* Heading */}
      <div className="relative text-center z-10 mb-32">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-5xl sm:text-6xl md:text-7xl text-gray-800 font-normal"
        >
          Our Reach & Trust
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-4 text-xl sm:text-2xl md:text-3xl text-gray-600 font-normal max-w-3xl mx-auto"
        >
          Delivering cutting-edge automation solutions across industries worldwide.
        </motion.p>
      </div>

      {/* Diagonal Stats Cards */}
      <div className="relative z-10 flex flex-col sm:flex-row justify-center items-start gap-28 sm:gap-36">
        {stats.map((item, idx) => {
          let offsetClasses = "";
          if (idx === 0) offsetClasses = "-mt-16";
          if (idx === 1) offsetClasses = "mt-0";
          if (idx === 2) offsetClasses = "mt-16";

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: idx * 0.2 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className={`relative flex flex-col items-center justify-center text-center w-72 sm:w-80 py-12 px-6 rounded-3xl bg-white/90 shadow-lg cursor-pointer ${offsetClasses}`}
            >
              {/* Floating Icon */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="mb-4 z-10"
              >
                {item.icon}
              </motion.div>

              {/* Number */}
              <h3 className="text-5xl sm:text-6xl text-gray-800 font-normal z-10">
                <CountUpNumber target={item.number} />
              </h3>

              {/* Label */}
              <p className="mt-2 text-xl sm:text-2xl text-gray-700 font-normal z-10">{item.label}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default StatsSection;
