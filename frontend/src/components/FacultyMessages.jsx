
import React from "react";
import { motion } from "framer-motion";

// =========================================================
// FACULTY DATA
// =========================================================

const facultyMessages = [
  {
    name: "Prof. Anupama Kaushik Sharma",
    designation: "Vice-chancellor, MMMUT",
    image:
      "https://res.cloudinary.com/yh0rqnnu/image/upload/v1791629908/Professional_Portrait_of_Indian_Woman_at_Desk.png",
    message:
      "Culture is the silent agreement a community makes to remember who they are, no matter how fast the world changes.",
  },
  {
    name: "Dr. Rajan Mishra",
    designation: "Chairman, Council of Student Activities",
    image:
      "https://i.postimg.cc/3RnC9XWn/Whats-App-Image-2026-10-25-at-11-05-09-PM.jpg",
    message:
      "Culture is not just an expression of talent, but a reflection of values, creativity and the collective spirit of our community.",
  },
  {
    name: "Dr. Awadhesh Kumar",
    designation: "Vice Chairman, Council of Student Activities",
    image:
      "https://res.cloudinary.com/yh0rqnnu/image/upload/v1791016590/VCSA.jpg",
    message:
      "The cultural spirit of an institution is shaped by the enthusiasm and participation of its students. Continue to create, collaborate and contribute.",
  },
  {
    name: "Dr. Meenakshi Choudhary",
    designation: "Faculty Advisor, Cultural Sub-Council",
    image:
      "https://res.cloudinary.com/yh0rqnnu/image/upload/v1791037649/WhatsApp_Image_2026-10-03_at_2.04.49_PM.jpg",
    message:
      "Every student carries a unique creative voice. The Cultural Sub Council provides a platform where that voice can be discovered, nurtured and celebrated.",
  },
];

// =========================================================
// REUSABLE CARD DECORATIONS
// =========================================================

function CardDecorations() {
  return (
    <>
      {/* TOP ACCENT */}
      <div
        className="
          pointer-events-none absolute
          left-6 right-6 top-0 h-[2px]
          bg-gradient-to-r
          from-transparent
          via-[#7A1B2F]/70
          to-transparent
          opacity-70
          transition-opacity duration-500
          group-hover:opacity-100
          sm:left-8 sm:right-8
        "
      />

      {/* MAROON GLOW */}
      <div
        className="
          pointer-events-none absolute
          -left-20 -top-20
          h-48 w-48
          rounded-full
          bg-[#7A1B2F]/[0.07]
          blur-3xl
          transition-all duration-700
          group-hover:bg-[#7A1B2F]/[0.12]
        "
      />

      {/* GOLD GLOW */}
      <div
        className="
          pointer-events-none absolute
          -bottom-20 -right-20
          h-48 w-48
          rounded-full
          bg-[#C6A15B]/[0.08]
          opacity-0
          blur-3xl
          transition-opacity duration-700
          group-hover:opacity-100
        "
      />
    </>
  );
}

// =========================================================
// REUSABLE FACULTY IMAGE
// =========================================================

function FacultyImage({ faculty, featured = false }) {
  return (
    <div
      className={`
        relative w-full shrink-0
        overflow-hidden
        rounded-[14px]
        border border-[#7A1B2F]/20
        bg-[#DCD3A4] p-1
        ${
          featured
            ? "aspect-[4/5] max-w-[180px] sm:max-w-[200px] md:max-w-[190px] lg:max-w-[210px] xl:max-w-[250px]"
            : "aspect-[4/5] max-w-[110px] sm:max-w-[125px] md:max-w-[135px] lg:max-w-[150px]"
        }
      `}
    >
      <img
        src={faculty.image}
        alt={faculty.name}
        loading="lazy"
        className="
          h-full w-full
          rounded-[10px]
          object-cover
          transition-transform duration-700
          group-hover:scale-[1.04]
        "
      />

      <div
        className="
          pointer-events-none
          absolute inset-2
          rounded-[9px]
          border border-[#C6A15B]/30
        "
      />
    </div>
  );
}

// =========================================================
// FACULTY INFORMATION
// =========================================================

function FacultyInformation({
  faculty,
  featured = false,
}) {
  return (
    <div className="min-w-0 flex-1">

      {/* MESSAGE LABEL */}
     
      {/* MESSAGE */}
      <blockquote
        className={`
          font-serif italic
          tracking-[-0.02em]
          text-[#241018]
          ${
            featured
              ? "text-[clamp(1.25rem,3vw,2.7rem)] leading-[1.3] md:leading-[1.25]"
              : "text-[clamp(0.9rem,1.3vw,1.3rem)] leading-[1.45]"
          }
        `}
      >
        “{faculty.message}”
      </blockquote>

      {/* NAME AND DESIGNATION */}
      <div
        className={`
          border-t border-[#7A1B2F]/15
          ${
            featured
              ? "mt-6 pt-4 sm:mt-8 sm:pt-5"
              : "mt-4 pt-3 sm:mt-5 sm:pt-4"
          }
        `}
      >
        <h3
          className={`
            font-semibold uppercase
            leading-5 tracking-[0.13em]
            text-[#241018]
            ${
              featured
                ? "text-[10px] sm:text-[11px] md:text-xs"
                : "text-[9px] sm:text-[10px] lg:text-[11px]"
            }
          `}
        >
          {faculty.name}
        </h3>

        <p
          className={`
            mt-1.5
            font-semibold uppercase
            leading-4 tracking-[0.14em]
            text-[#7A1B2F]
            ${
              featured
                ? "text-[8px] sm:text-[10px]"
                : "text-[7px] sm:text-[8px] lg:text-[9px]"
            }
          `}
        >
          {faculty.designation}
        </p>
      </div>
    </div>
  );
}

// =========================================================
// VICE-CHANCELLOR FEATURED CARD
// =========================================================

function ViceChancellorCard({ faculty }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -4 }}
      className="
        group relative overflow-hidden
        rounded-[20px]
        border border-[#7A1B2F]/15
        bg-[#F2E9BD]/85
        p-5
        transition-all duration-500
        hover:border-[#7A1B2F]/30
        hover:bg-[#F4EBC2]
        sm:rounded-[24px]
        sm:p-7
        md:p-8
        xl:p-10
      "
    >
      <CardDecorations />

      <div
        className="
          relative z-10
          grid items-center
          gap-6
          md:grid-cols-[190px_1fr]
          md:gap-8
          lg:grid-cols-[210px_1fr]
          lg:gap-10
          xl:grid-cols-[250px_1fr]
          xl:gap-12
        "
      >
        <div className="mx-auto w-full max-w-[180px] sm:max-w-[200px] md:max-w-none">
          <FacultyImage faculty={faculty} featured />
        </div>

        <FacultyInformation
          faculty={faculty}
          featured
        />
      </div>
    </motion.article>
  );
}

// =========================================================
// OTHER FACULTY CARD
// =========================================================

function FacultyCard({ faculty, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.7,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -4 }}
      className="
        group relative overflow-hidden
        rounded-[20px]
        border border-[#7A1B2F]/15
        bg-[#F2E9BD]/85
        p-4
        transition-all duration-500
        hover:border-[#7A1B2F]/30
        hover:bg-[#F4EBC2]
        sm:p-5
        lg:p-6
        xl:p-7
      "
    >
      <CardDecorations />

      {/* HORIZONTAL CONTENT */}
      <div
        className="
          relative z-10
          grid grid-cols-[90px_1fr]
          items-center gap-4
          sm:grid-cols-[100px_1fr]
          sm:gap-4
          md:grid-cols-[115px_1fr]
          md:gap-5
          lg:grid-cols-[130px_1fr]
          lg:gap-6
        "
      >
        <FacultyImage faculty={faculty} />

        <FacultyInformation faculty={faculty} />
      </div>
    </motion.article>
  );
}

// =========================================================
// MAIN COMPONENT
// =========================================================

export default function FacultyMessages() {
  const viceChancellor = facultyMessages[0];
  const otherFaculty = facultyMessages.slice(1);

  return (
    <section
      id="faculty-messages"
      className="
        relative w-full overflow-hidden
        bg-[#DCD3A4]
        px-4 py-20
        sm:px-6 sm:py-24
        md:px-8 md:py-28
        lg:px-12 lg:py-30
        xl:px-16 xl:py-32
      "
    >

      {/* =====================================================
          BACKGROUND GLOWS
      ===================================================== */}

      {/* PRIMARY MAROON GLOW */}
      <div
        className="
          pointer-events-none absolute
          -left-[18%] -top-[8%]
          h-[320px] w-[320px]
          rounded-full
          bg-[#7A1B2F]/[0.10]
          blur-[90px]
          sm:h-[420px] sm:w-[420px]
          sm:blur-[110px]
          xl:h-[520px] xl:w-[520px]
        "
      />

      {/* SECONDARY MAROON GLOW */}
      <div
        className="
          pointer-events-none absolute
          -right-[18%] top-[25%]
          h-[300px] w-[300px]
          rounded-full
          bg-[#8B1E3F]/[0.07]
          blur-[90px]
          sm:h-[380px] sm:w-[380px]
          sm:blur-[110px]
          xl:h-[460px] xl:w-[460px]
        "
      />

      {/* GOLD GLOW */}
      <div
        className="
          pointer-events-none absolute
          -bottom-[15%] -right-[10%]
          h-[320px] w-[320px]
          rounded-full
          bg-[#C6A15B]/[0.14]
          blur-[90px]
          sm:h-[400px] sm:w-[400px]
          sm:blur-[110px]
          xl:h-[500px] xl:w-[500px]
        "
      />

      {/* CENTER LIGHT */}
      <div
        className="
          pointer-events-none absolute
          left-1/2 top-1/2
          h-[400px] w-[650px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[#F5EFD0]/[0.35]
          blur-[100px]
          sm:h-[500px] sm:w-[750px]
          sm:blur-[115px]
          xl:h-[600px] xl:w-[900px]
        "
      />

      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <div
        className="
          relative z-10
          mx-auto w-full
          max-w-[1500px]
        "
      >

        {/* ===================================================
            HEADER
        =================================================== */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            mb-10
            sm:mb-12
            xl:mb-16
          "
        >
          {/* LABEL */}
          <div
            className="
              mb-4 flex items-center gap-3
              sm:mb-5 sm:gap-4
            "
          >
            <span
              className="
                text-[9px]
                font-semibold uppercase
                tracking-[0.25em]
                text-[#7A1B2F]
                sm:text-[10px]
                sm:tracking-[0.3em]
              "
            >
              Faculty Messages
            </span>

            <span
              className="
                h-px w-8
                bg-[#7A1B2F]/40
                sm:w-12
              "
            />
          </div>

          {/* HEADING */}
          <h2
            className="
              max-w-[800px]
              text-[clamp(2.8rem,8vw,4rem)]
              font-medium
              leading-[0.95]
              tracking-[-0.05em]
              text-[#241018]
              sm:text-6xl
              md:text-[4.5rem]
              xl:text-7xl
            "
          >
            Voices Behind
            <br />
            <span className="text-[#7A1B2F]">
              The Vision.
            </span>
          </h2>
        </motion.div>

        {/* ===================================================
            VICE-CHANCELLOR FEATURED CARD
        =================================================== */}

        <ViceChancellorCard faculty={viceChancellor} />

        {/* ===================================================
            OTHER FACULTY
        =================================================== */}

        <div
          className="
            mt-5
            grid grid-cols-1
            gap-5
            sm:mt-6
            sm:grid-cols-2
            sm:gap-5
            lg:gap-6
            xl:gap-7
          "
        >
          {otherFaculty.map((faculty, index) => (
            <div
              key={faculty.name}
              className={
                index === 2
                  ? "sm:col-span-2 sm:mx-auto sm:w-1/2"
                  : "w-full"
              }
            >
              <FacultyCard
                faculty={faculty}
                index={index}
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
