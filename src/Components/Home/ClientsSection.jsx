import React from "react";
import { motion } from "framer-motion";

const clients = [
  { name: "Ahmedabad Municipal Corporation", image: "/Images/Home/client/ahmedabad.png", review: "Chetas provided excellent SCADA and water automation solutions for our city projects." },
  { name: "CIDCO", image: "/Images/Home/client/cidco.png", review: "Reliable and efficient automation systems, delivered on time with great support." },
  { name: "DVC", image: "/Images/Home/client/dvc.png", review: "Professional team and high-quality water management solutions for our industrial projects." },
  { name: "Jal Jivan Mission", image: "/Images/Home/client/jaljivan.png", review: "Innovative and effective automation solutions for rural water supply projects." },
  { name: "MIDC", image: "/Images/Home/client/midc.png", review: "Smart and accurate flow monitoring systems, enhancing operational efficiency." },
  { name: "Maharashtra Jeevan Pradhikaran", image: "/Images/Home/client/mjp.png", review: "Excellent service and modern technology implementation for water infrastructure." },
  { name: "NHP", image: "/Images/Home/client/nhp.png", review: "High-quality solutions with great support and timely project delivery." },
  { name: "Navi Mumbai Mahanagarpalika", image: "/Images/Home/client/navi.png", review: "Trusted partner for advanced water management and monitoring solutions." },
  { name: "Government of Telangana", image: "/Images/Home/client/telangana.png", review: "Chetas provided top-notch dam automation systems for state projects." },
  { name: "UP Jal Nigam", image: "/Images/Home/client/upjal.png", review: "Reliable, efficient, and innovative water management solutions delivered consistently." },
];

const ClientsSection = () => {
  const marqueeClients = [...clients, ...clients]; // duplicate for seamless scroll

  return (
    <section className="relative w-full py-24 overflow-hidden bg-sky-100">
   <div className="text-center mb-16">
  <h2 className="text-5xl sm:text-6xl font-normal text-gray-800">
    Our Clients
  </h2>
<p className="mt-4 text-xl sm:text-2xl text-black/90 max-w-3xl mx-auto tracking-wide drop-shadow-sm">
  Trusted by government and public sector organizations across India.
</p>

</div>

      {/* Marquee */}
      <div className="relative w-full overflow-hidden">
        <motion.div
          className="flex gap-8"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
        >
          {marqueeClients.map((client, idx) => (
            <div
              key={idx}
              className="flex min-w-[400px] sm:min-w-[480px] md:min-w-[500px] bg-white/20 backdrop-blur-md rounded-3xl p-6 items-center shadow-lg hover:scale-105 transition-transform duration-300 border border-gray-300"
            >
              {/* Square Logo */}
              <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 bg-white/10 rounded-lg overflow-hidden flex-shrink-0 mr-6 flex items-center justify-center">
                <img
                  src={client.image}
                  alt={client.name}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Name & Review */}
              <div>
                <h3 className="text-gray-800 text-lg sm:text-xl font-semibold mb-2">
                  {client.name}
                </h3>
                <p className="text-gray-700 text-sm sm:text-base">
                  {client.review}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ClientsSection;
