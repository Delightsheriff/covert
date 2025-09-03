"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/motion";

const Subscribe = () => {
  const [email, setEmail] = useState("");

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: send email to API here
    setEmail("");
  };

  return (
    <section className="py-16 lg:py-24">
      <motion.div
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
        className="container mx-auto px-4 sm:px-6 lg:px-8"
      >
        <motion.div
          variants={fadeInUp}
          className="relative overflow-hidden rounded-xl bg-[var(--sub-blue)] text-white px-6 sm:px-10 lg:px-16 py-12 lg:py-16"
        >
          {/* Decorative corner lines (larger and brighter) */}
          <svg
            className="pointer-events-none absolute left-6 top-6 opacity-60"
            width="60"
            height="60"
            viewBox="0 0 60 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 36V0h36"
              stroke="white"
              strokeOpacity="0.6"
              strokeWidth="1.5"
            />
          </svg>
          <svg
            className="pointer-events-none absolute right-6 top-6 opacity-60"
            width="60"
            height="60"
            viewBox="0 0 60 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M24 0h36v36"
              stroke="white"
              strokeOpacity="0.6"
              strokeWidth="1.5"
            />
          </svg>
          <svg
            className="pointer-events-none absolute left-6 bottom-6 opacity-60"
            width="60"
            height="60"
            viewBox="0 0 60 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 24v36h36"
              stroke="white"
              strokeOpacity="0.6"
              strokeWidth="1.5"
            />
          </svg>
          <svg
            className="pointer-events-none absolute right-6 bottom-6 opacity-60"
            width="60"
            height="60"
            viewBox="0 0 60 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M60 24v36H24"
              stroke="white"
              strokeOpacity="0.6"
              strokeWidth="1.5"
            />
          </svg>

          {/* Interior network lines */}
          <svg
            className="pointer-events-none absolute left-[18%] top-1/2 -translate-y-1/2 opacity-40 hidden sm:block"
            width="260"
            height="120"
            viewBox="0 0 260 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M0 60h120v60" stroke="white" strokeOpacity="0.45" />
            <path d="M80 0v40h180" stroke="white" strokeOpacity="0.25" />
          </svg>
          <svg
            className="pointer-events-none absolute right-[18%] top-1/2 -translate-y-1/2 opacity-40 hidden sm:block"
            width="260"
            height="120"
            viewBox="0 0 260 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M260 60H140V0" stroke="white" strokeOpacity="0.45" />
            <path d="M180 120V80H0" stroke="white" strokeOpacity="0.25" />
          </svg>

          <div className="mx-auto max-w-3xl text-center space-y-6">
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
              Sign up for a free demo to
              <br /> see covert in action
            </h3>

            <form
              onSubmit={onSubmit}
              className="mx-auto flex flex-col sm:flex-row max-w-xl items-stretch sm:items-center justify-center"
            >
              <input
                type="email"
                placeholder="Your email address"
                className="w-full h-11 bg-none text-main placeholder:text-white px-4 border border-white/60 focus:outline-none focus:ring-2 focus:ring-white/70 focus:border-white"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button
                type="submit"
                className="w-auto sm:w-[50%] inline-flex items-center justify-center px-4 h-11 bg-white text-main border border-transparent hover:bg-main hover:text-primary-foreground hover:border-white transition-colors cursor-pointer text-sm leading-none"
              >
                See Covert
              </button>
            </form>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Subscribe;
