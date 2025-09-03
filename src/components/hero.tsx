"use client";
import React from "react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/motion";
import { Button } from "./ui/button";
import Image from "next/image";

const Hero = () => {
  return (
    <>
      <section className="relative overflow-hidden py-16 lg:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12 lg:gap-20">
            <div className="max-w-xl">
              <motion.div
                variants={staggerContainer}
                initial="initial"
                animate="animate"
                className="space-y-8"
              >
                <motion.h1
                  variants={fadeInUp}
                  className="text-5xl lg:text-7xl font-bold tracking-tight text-main leading-tight text-balance"
                >
                  Magically Simplify HR, IT, and Finance
                </motion.h1>

                <motion.p
                  variants={fadeInUp}
                  className="text-lg lg:text-xl text-sub leading-relaxed text-pretty"
                >
                  covert lets you easily manage your employees payroll,
                  benefits, expenses, devices, apps & more—in one place.
                </motion.p>

                <motion.div variants={fadeInUp}>
                  <Button
                    size="lg"
                    className="px-8 h-12 rounded-md font-semibold text-white bg-[var(--sub-blue)] hover:bg-main hover:text-primary-foreground cursor-pointer"
                  >
                    Get started
                  </Button>
                </motion.div>
              </motion.div>
            </div>

            <div className="w-full lg:max-w-xl">
              <motion.div
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <div className="relative">
                  <Image
                    src="/hero.svg"
                    alt="Covert Dashboard"
                    width={960}
                    height={600}
                    className="w-full h-auto"
                    priority
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <motion.div
          className="container mx-auto px-4 sm:px-6 lg:px-8"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h2
            variants={fadeInUp}
            className="text-center text-3xl sm:text-4xl font-bold text-main mb-14"
          >
            Why run your IT on HR
            <span className="block">Coverts</span>
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            <motion.div
              variants={fadeInUp}
              className="flex flex-col  gap-4 py-8 md:px-10"
            >
              <div className="">
                <Image
                  src="/monitor.svg"
                  alt="Devices Management"
                  width={66}
                  height={66}
                />
              </div>
              <div>
                <h3 className="font-semibold text-main mb-2 text-lg">
                  Devices Management
                </h3>
                <p className="text-sub text-sm leading-relaxed">
                  Effortlessly manage employee&apos;s apps, devices, data, and
                  security—no matter where they are—in one unified system
                </p>
              </div>
            </motion.div>
            <motion.div
              variants={fadeInUp}
              className="flex flex-col  gap-4 py-8 md:px-10"
            >
              <div className="">
                <Image
                  src="/graph.svg"
                  alt="Time & Attendance"
                  width={66}
                  height={66}
                />
              </div>
              <div>
                <h3 className="font-semibold text-main mb-2 text-lg">
                  Time & Attendance
                </h3>
                <p className="text-sub text-sm leading-relaxed">
                  Effortlessly manage employee&apos;s apps, devices, data, and
                  security—no matter where they are—in one unified system
                </p>
              </div>
            </motion.div>
            <motion.div
              variants={fadeInUp}
              className="flex flex-col gap-4 py-8 md:px-10"
            >
              <div className="">
                <Image
                  src="/clock.svg"
                  alt="Management"
                  width={66}
                  height={66}
                />
              </div>
              <div>
                <h3 className="font-semibold text-main mb-2 text-lg">
                  Talent Management
                </h3>
                <p className="text-sub text-sm leading-relaxed">
                  Effortlessly manage employee&apos;s apps, devices, data, and
                  security—no matter where they are—in one unified system
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </>
  );
};

export default Hero;
