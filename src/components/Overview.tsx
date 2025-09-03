// "use client";
// import React from "react";
// import Image from "next/image";
// import { motion } from "framer-motion";
// import { fadeInUp, staggerContainer } from "@/lib/motion";
// import { Shield, DollarSign, FolderClosed } from "lucide-react";

// const Overview = () => {
//   return (
//     <section className="py-20 lg:py-28">
//       <motion.div
//         variants={staggerContainer}
//         initial="initial"
//         whileInView="animate"
//         viewport={{ once: true, margin: "-100px" }}
//         className="container mx-auto px-4 sm:px-6 lg:px-8"
//       >
//         {/* Row 1 */}
//         <div className="flex justify-between flex-wrap mb-10">
//           <div className="space-y-5">
//             <motion.p variants={fadeInUp} className="text-sm text-sub">
//               {"// overview"}
//             </motion.p>
//             <motion.h3
//               variants={fadeInUp}
//               className="text-3xl sm:text-4xl font-bold text-main"
//             >
//               All your HR. One
//               <br /> global HR platform.
//             </motion.h3>
//             <motion.p variants={fadeInUp} className="text-sub max-w-md">
//               cover lets you manage and automate all of your people operations
//               around the world in one place more —from onboarding to
//               offboarding.
//             </motion.p>
//             <motion.ul variants={fadeInUp} className="space-y-3 text-sub">
//               <li className="flex items-center gap-2">
//                 <FolderClosed className="mt-1 h-5 w-5 text-main" />
//                 Generate offer letter & handbook
//               </li>
//               <li className="flex items-center gap-2">
//                 <Shield className="mt-1 h-5 w-5 text-main" />
//                 Run background check & E-Verify
//               </li>
//               <li className="flex items-center gap-2">
//                 <span className="mt-1 inline-flex items-center justify-center h-5 w-5 rounded-full bg-main">
//                   <DollarSign className="h-3.5 w-3.5 text-white" />
//                 </span>
//                 Add to payroll & prorate first check
//               </li>
//             </motion.ul>
//           </div>
//           <motion.div variants={fadeInUp} className="relative">
//             <Image
//               src="/onboarding.svg"
//               alt="Onboarding illustration"
//               width={620}
//               height={460}
//               className="w-full h-auto"
//             />
//           </motion.div>
//         </div>

//         {/* Row 2 */}
//         <div className="mt-20 flex justify-between flex-wrap">
//           <motion.div
//             variants={fadeInUp}
//             className="relative order-2 lg:order-1"
//           >
//             <Image
//               src="/can-view.svg"
//               alt="Permissions illustration"
//               width={620}
//               height={460}
//               className="w-full h-auto"
//             />
//           </motion.div>
//           <div className="space-y-5 order-1 lg:order-2">
//             <motion.p variants={fadeInUp} className="text-sm text-sub">
//               {"// policies & permissions"}
//             </motion.p>
//             <motion.h3
//               variants={fadeInUp}
//               className="text-3xl sm:text-4xl font-bold text-main"
//             >
//               Customize access,
//               <br /> approvals, and more role.
//             </motion.h3>
//             <motion.p variants={fadeInUp} className="text-sub max-w-md">
//               Defining which employees can do what has never been this easy—or
//               precise. Only Rippling lets you build permission profiles and
//               hyper-custom policies based on role. That gives your business an
//               unparalleled degree of control, even as your organization changes.
//             </motion.p>
//             <motion.ul variants={fadeInUp} className="space-y-3 text-sub">
//               <li className="flex items-center gap-2">
//                 <FolderClosed className="mt-1 h-5 w-5 text-main" />
//                 Generate offer letter & handbook
//               </li>
//               <li className="flex items-center gap-2">
//                 <Shield className="mt-1 h-5 w-5 text-main" />
//                 Run background check & E-Verify
//               </li>
//             </motion.ul>
//           </div>
//         </div>
//       </motion.div>
//     </section>
//   );
// };

// export default Overview;

"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/motion";
import { Shield, DollarSign, FolderClosed } from "lucide-react";

const Overview = () => {
  return (
    <section className="py-20 lg:py-28">
      <motion.div
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
        className="container mx-auto px-4 sm:px-6 lg:px-8"
      >
        {/* Row 1 */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-8 mb-8">
          <div className="space-y-5 md:flex-1 md:max-w-lg">
            <motion.p variants={fadeInUp} className="text-sm text-sub">
              {"// overview"}
            </motion.p>
            <motion.h3
              variants={fadeInUp}
              className="text-3xl sm:text-4xl font-bold text-main"
            >
              All your HR. One
              <br /> global HR platform.
            </motion.h3>
            <motion.p variants={fadeInUp} className="text-sub max-w-md">
              cover lets you manage and automate all of your people operations
              around the world in one place more —from onboarding to
              offboarding.
            </motion.p>
            <motion.ul variants={fadeInUp} className="space-y-3 text-sub">
              <li className="flex items-center gap-2">
                <FolderClosed className="mt-1 h-5 w-5 text-main" />
                Generate offer letter & handbook
              </li>
              <li className="flex items-center gap-2">
                <Shield className="mt-1 h-5 w-5 text-main" />
                Run background check & E-Verify
              </li>
              <li className="flex items-center gap-2">
                <span className="mt-1 inline-flex items-center justify-center h-5 w-5 rounded-full bg-main">
                  <DollarSign className="h-3.5 w-3.5 text-white" />
                </span>
                Add to payroll & prorate first check
              </li>
            </motion.ul>
          </div>
          <motion.div variants={fadeInUp} className="relative md:flex-1">
            <Image
              src="/onboarding.svg"
              alt="Onboarding illustration"
              width={720}
              height={540}
              className="w-full h-auto max-w-2xl"
            />
          </motion.div>
        </div>

        {/* Row 2 */}
        <div className="mt-8 flex flex-col lg:flex-row lg:justify-between lg:items-center gap-8">
          <motion.div
            variants={fadeInUp}
            className="relative lg:order-1 lg:flex-1"
          >
            <Image
              src="/can-view.svg"
              alt="Permissions illustration"
              width={720}
              height={540}
              className="w-full h-auto max-w-2xl"
            />
          </motion.div>
          <div className="space-y-5 lg:order-2 lg:flex-1 lg:max-w-lg">
            <motion.p variants={fadeInUp} className="text-sm text-sub">
              {"// policies & permissions"}
            </motion.p>
            <motion.h3
              variants={fadeInUp}
              className="text-3xl sm:text-4xl font-bold text-main"
            >
              Customize access,
              <br /> approvals, and more role.
            </motion.h3>
            <motion.p variants={fadeInUp} className="text-sub max-w-md">
              Defining which employees can do what has never been this easy—or
              precise. Only Rippling lets you build permission profiles and
              hyper-custom policies based on role. That gives your business an
              unparalleled degree of control, even as your organization changes.
            </motion.p>
            <motion.ul variants={fadeInUp} className="space-y-3 text-sub">
              <li className="flex items-center gap-2">
                <FolderClosed className="mt-1 h-5 w-5 text-main" />
                Generate offer letter & handbook
              </li>
              <li className="flex items-center gap-2">
                <Shield className="mt-1 h-5 w-5 text-main" />
                Run background check & E-Verify
              </li>
            </motion.ul>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Overview;
