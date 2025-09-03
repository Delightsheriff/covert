"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/motion";
import { Button } from "./ui/button";

const GrowFast = () => {
  return (
    <section className="relative overflow-hidden bg-black py-20 lg:py-28">
      <motion.div
        className="container mx-auto px-4 sm:px-6 lg:px-8"
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-6">
            <motion.p
              variants={fadeInUp}
              className="text-sm font-medium tracking-wide text-gray-300"
            >
              {"// covert for technology"}
            </motion.p>
            <motion.h2
              variants={fadeInUp}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white"
            >
              Grow faster, without to
              <br /> growing HR & IT work
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-gray-300 text-base leading-relaxed max-w-xl"
            >
              Technology is the sum of many techniques, skills, methods, and
              processes used in the production Easily find, develop, and engage
              top talent for your business. Fully automate time tracking from
              clock-in to paycheck.
            </motion.p>
            <motion.div variants={fadeInUp}>
              <Button
                size="lg"
                className="px-8 h-12 rounded-md font-semibold text-white bg-[var(--sub-blue)] hover:bg-main border border-transparent hover:border hover:border-white  hover:text-primary-foreground cursor-pointer"
              >
                Get started
              </Button>
            </motion.div>
          </div>

          {/* Right image */}
          <motion.div variants={fadeInUp} className="relative">
            <Image
              src="/grow.svg"
              alt="Grow faster preview"
              width={1040}
              height={640}
              className="w-full h-auto"
              priority
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default GrowFast;
