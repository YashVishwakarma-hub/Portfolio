import React from "react";
import { assets, serviceData } from "@/assests/assets";
import Image from "next/image";
import { motion } from "motion/react"
const Services = () => {
  return (
    <motion.div 
    initial={{opacity: 0}}
    whileInView={{opacity: 1}}
    transition={{duration: 1}}
    
    id="services" className="w-full px-[12%] py-10 scroll-mt-20">

      <motion.h4 
      initial={{opacity: 0, y: -20}}
      whileInView={{opacity: 1, y: 0}}
      transition={{duration: 0.5, delay: 0.3}}
      className="text-center mb-2 text-lg font-Ovo">What I offer</motion.h4>

      <motion.h2 
      initial={{opacity: 0, y: -20}}
      whileInView={{opacity: 1, y: 0}}
      transition={{duration: 0.5, delay: 0.5}}
      className="text-center text-5xl font-Ovo">My Services</motion.h2>

      <motion.p 
      initial={{opacity: 0}}
      whileInView={{opacity: 1}}
      transition={{duration: 0.5, delay: 0.7}}
      className="text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo">
        I am a frontend develope from Calfornia, USA with 10 years of experience
        in multiple companies like Microsoft, Tesla, and Apple.
      </motion.p>

      <motion.div 
      initial={{opacity: 0}}
      whileInView={{opacity: 1}}
      transition={{duration: 0.6, delay: 0.9}}
      className="container mx-auto px-4 my-10">

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {serviceData.map(({ icon, title, description, link }, index) => (
            <div
            whilehover={{scale: 1.05}}
              key={index}
              className="border border-gray-400 rounded-lg p-4 flex flex-col items-center text-center hover:shadow-black cursor-pointer hover:bg-lightHover hover:-translate-y-1 transition-all duration-500 dark:hover:bg-darkTheme dark:hover:shadow-white"
            >
              <Image src={icon} alt={title} className="w-10 h-10 mb-2" />
              <h3 className="text-sm text-gray-700 font-medium dark:text-white">{title}</h3>
              <p className="text-xs text-gray-600 leading-4 mt-1 flex-grow dark:text-white/80">
                {description}
              </p>
              <a
                href={link}
                className="flex items-center gap-1 text-xs mt-3 hover:text-blue-600"
              >
                Read more
                <Image
                  src={assets.right_arrow}
                  alt="arrow"
                  className="w-3 h-3"
                />
              </a>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Services;
