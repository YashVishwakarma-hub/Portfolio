import React from "react";
import { assets, workData } from "@/assests/assets";
import Image from "next/image";
import { motion } from "motion/react"
const Work = ({isDarkMode}) => {
  return (
    <motion.div 
    initial={{opacity: 0}}
    whileInView={{opacity: 1}}
    transition={{duration: 1}}
    id="Work" className="w-full px-[12%] py-10 scroll-mt-20">
      <motion.h4 
      initial={{y: -20, opacity: 0}}
      whileInView={{y: 0 , opacity: 1}}
      transition={{duration: 0.5, delay: 0.3}}
      className="text-center mb-2 text-lg font-Ovo">My Portfolio</motion.h4>

      <motion.h2 
      initial={{y: -20, opacity: 0}}
      whileInView={{y: 0 , opacity: 1}}
      transition={{duration: 0.5, delay: 0.5}}
      className="text-center text-5xl font-Ovo">My Latest work</motion.h2>

      <motion.p 
      initial={{ opacity: 0}}
      whileInView={{ opacity: 1}}
      transition={{duration: 0.5, delay: 0.7}}
      
      className="text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo">
        Welcome to my web development portfolio! Explore a collection of
        projects showcasing my expertise in front-end development
      </motion.p>

      <motion.div 
      initial={{ opacity: 0}}
      whileInView={{ opacity: 1}}
      transition={{duration: 0.6, delay: 0.9}}
      
      className="grid grid-flow-col auto-cols-max gap-4 justify-center w-fit mx-auto my-10 dark:text-black">
        {workData.map((project, index) => (
          <motion.div
           whilehover={{scale: 1.05}}
           transition={{duration: 0.3}}
            className="w-48 h-48 bg-no-repeat bg-cover bg-center rounded-lg 
      relative cursor-pointer group"
            key={index}
            style={{ backgroundImage: `url(${project.bgImage})` }}
          >
            <div
              className="bg-white rounded-md w-10/12 absolute bottom-4 left-1/2 
              -translate-x-1/2 px-3 py-2 flex items-center justify-between 
              group-hover:bottom-5 shadow-md">
            
              <div className="flex flex-col text-center">
                <h2 className="text-sm font-semibold text-gray-800">
                  {project.title}
                </h2>
                <p className="text-sm text-gray-600">
                  {project.description}
                </p>
              </div>

              <div className="border rounded-full w-6 flex items-center aspect-square justify-center border-black shadow-[2px_2px_0_#000] group-hover:bg-lime-300 transition">
                <Image src={assets.send_icon} alt="send icon" className="w-4" />
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.a
      initial={{ opacity: 0}}
      whileInView={{ opacity: 1}}
      transition={{duration: 0.5, delay: 1.1}}
      
      href="" className="w-max flex items-center justify-center gap-2 text-gray-700 border-[0.5px] border-gray-700 rounded-full py-3 px-10 mx-auto my-20 hover:bg-lightHover duration-500 dark:text-white dark:border-white dark:hover:bg-darkHover">
        Show more <Image src={isDarkMode ? assets.right_arrow_bold_dark : assets.right_arrow_bold} alt='Right arrow' className='w-4'/>
      </motion.a>
    </motion.div>
  );
};

export default Work;
