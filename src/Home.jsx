import React from "react";
import { Search } from "lucide-react";

const Home = () => {
  return (
    <div className="pl-25 pr-25">
      {/* Header */}
      <div className="bg-red-700  h-50  flex items-center justify-center">
        <div className="text-center text-white">
          <h1 className="text-7xl font-extrabold">
            SARKARI RESULT™
          </h1>
          <h2 className="text-3xl font-bold mt-3">
            SarkariResult.com.cm
          </h2>
        </div>
      </div>

      {/* Navbar */}
      <nav className="bg-blue-950 text-white h-10 flex items-center justify-between px-10">
        <ul className="flex items-center gap-5 font-semibold ">
          <li className="cursor-pointer hover:text-yellow-400">Home</li>
          <li className="cursor-pointer hover:text-yellow-400">Latest Job</li>
          <li className="cursor-pointer hover:text-yellow-400">Admit Card</li>
          <li className="cursor-pointer hover:text-yellow-400">Result</li>
          <li className="cursor-pointer hover:text-yellow-400">Admission</li>
          <li className="cursor-pointer hover:text-yellow-400">Syllabus</li>
          <li className="cursor-pointer hover:text-yellow-400">Answer Key</li>
          <li className="cursor-pointer hover:text-yellow-400">
            More ▼
          </li>
        </ul>

        <Search size={30} className="cursor-pointer size-5" />
      </nav>
      <div className="flex items-center justify-center">
        <div className="text-center mt-5 w-[90%] ">
          <h1 className="text-xl leading-tight">
            <span className="font-bold ">
              Sarkari Result ™ Official website since 2009
            </span>
            {" "}–  Get Online Form, Results, Admit Card, Answer Key, Syllabus, Career News, Sarkari Yojana, Scholarship, Sarkari Notice etc.
          </h1>
        </div>

      </div>

      <div className="flex justify-center items-center mt-4 px-4">
        <div className="flex items-center gap-2 border-2 border-black rounded-full px-3 py-1 bg-white shadow-sm">

          {/* Blinking Dot */}
          <span className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-red-600 animate-pulse"></span>

          {/* Live Text */}
          <span className="font-bold text-sm sm:text-base text-black">
            LIVE
          </span>

        </div>
      </div>

      <div className="flex justify-center items-center mt-6 px-4">
        <div className="w-full max-w-md text-center">

          {/* WhatsApp Button */}
          <a
            href="https://wa.me/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block w-full sm:w-auto bg-green-600 text-white font-bold text-base sm:text-lg px-6 sm:px-10 py-4 rounded-2xl shadow-lg hover:bg-green-700 transition duration-300"
          >
            Join WhatsApp Channel
          </a>

          {/* Heading */}
          <h2 className="mt-5 font-bold text-blue-700 text-lg sm:text-xl">
            <a
              href="https://sarkariresulttools.net/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-black hover:text-red-600 transition duration-300 break-words"
            >
              SarkariResult Tools
            </a>
          </h2>

        </div>
      </div>


      {/* cards------------------------------------------------ */}


      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        <a
          href="https://sarkariresult.com.cm/ssc-cgl-2026/"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-red-600 text-white text-center font-bold text-base md:text-lg lg:text-xl py-4 px-3 rounded-lg hover:scale-105 transition duration-300 flex items-center justify-center min-h-[120px]"
        >
          SSC CGL Form 2026<br />(12,256 Posts)
        </a>

        <a
          href="https://www.youtube.com/watch?v=gwQ7uPPWKx4"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-orange-500 text-white text-center font-bold text-base md:text-lg lg:text-xl py-4 px-3 rounded-lg hover:scale-105 transition duration-300 flex items-center justify-center min-h-[120px]"
        >
          Daily 5 Minutes Meditation & Crack Exams
        </a>

        <a
          href="https://sarkariresult.com.cm/rrb-alp-2026/"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-fuchsia-500 text-white text-center font-bold text-base md:text-lg lg:text-xl py-4 px-3 rounded-lg hover:scale-105 transition duration-300 flex items-center justify-center min-h-[120px]"
        >
          RRB ALP Form 2026<br />(11,127 Posts)
        </a>

        <a
          href="https://sarkariresult.com.cm/upsssc-lower-pcs-2026/"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-blue-900 text-white text-center font-bold text-base md:text-lg lg:text-xl py-4 px-3 rounded-lg hover:scale-105 transition duration-300 flex items-center justify-center min-h-[120px]"
        >
          UPSSSC Lower PCS Form<br />(2516 Posts)
        </a>

        <a
          href="https://sarkariresult.com.cm/ctet-september-2026/"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-yellow-700 text-white text-center font-bold text-base md:text-lg lg:text-xl py-4 px-3 rounded-lg hover:scale-105 transition duration-300 flex items-center justify-center min-h-[120px]"
        >
          CTET September Online Form 2026
        </a>

        <a
          href="https://sarkariresult.com.cm/rrb-technician-2026/"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-blue-500 text-white text-center font-bold text-base md:text-lg lg:text-xl py-4 px-3 rounded-lg hover:scale-105 transition duration-300 flex items-center justify-center min-h-[120px]"
        >
          RRB Technician Form 2026<br />(6565 Posts)
        </a>

        <a
          href="https://sarkariresult.com.cm/upsssc-excise-constable-2026/"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-red-900 text-white text-center font-bold text-base md:text-lg lg:text-xl py-4 px-3 rounded-lg hover:scale-105 transition duration-300 flex items-center justify-center min-h-[120px]"
        >
          UPSSSC Excise Constable Online Form
        </a>

        <a
          href="https://sarkariresult.com.cm/bpsc-school-teacher-tre-4-0-2026/"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-700 text-white text-center font-bold text-base md:text-lg lg:text-xl py-4 px-3 rounded-lg hover:scale-105 transition duration-300 flex items-center justify-center min-h-[120px]"
        >
          BPSC Teacher TRE 4.0 Form<br />(44000+ Posts)
        </a>

      </div>


      {/* Result , Admit Card , Latest Jobs ------------------ */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-5 mb-10">

        {/* Result */}
        <div className="border border-red-900 ">
          <h1 className="bg-red-800 py-3 text-white text-2xl text-center font-bold">
            Result
          </h1>

          <div className="p-4">
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  UKPSC PCS Final Result 2026 – Out
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  IIT JEE Advanced Result 2026 – Out
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  RRB Technician Gr-III CEN 02/2025 Result 2026 – Out
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  HPSC HCS Pre Revised Result 2026 – Out
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  IBPS RRB XIV 14th Reserve Lists 2026 – Out
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  RRB Paramedical Staff CEN 03/2025 Result 2026 – Out
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  Bihar BCECE Senior Resident/ Tutor Provisional List 2026
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  SSC Delhi Police HC (AWO/TPO) Result 2026 – Out
                </a>
              </li>

              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  RRB NTPC 10+2 Inter Level 06/2024 Final Result – Out
                </a>
              </li>

            </ul>

            <div className="relative">
              <button type="button" className="bg-blue-500 absolute right-0  text-white text-center w-25 h-10 rounded-full font-bold">
                <a href="https://sarkariresult.com.cm/result/" target="_blank" rel="noopener noreferrer"
                >
                  View More
                </a>
              </button>
            </div>
          </div>
        </div>

        {/* Admit Card */}
        <div className="border border-red-900">
          <h1 className="bg-red-800 py-3 text-white text-2xl text-center font-bold">
            Admit Cards
          </h1>

          <div className="p-4">
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  UKPSC PCS Final Result 2026 – Out
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  IIT JEE Advanced Result 2026 – Out
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  RRB Technician Gr-III CEN 02/2025 Result 2026 – Out
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  HPSC HCS Pre Revised Result 2026 – Out
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  IBPS RRB XIV 14th Reserve Lists 2026 – Out
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  RRB Paramedical Staff CEN 03/2025 Result 2026 – Out
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  Bihar BCECE Senior Resident/ Tutor Provisional List 2026
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  SSC Delhi Police HC (AWO/TPO) Result 2026 – Out
                </a>
              </li>

              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  RRB NTPC 10+2 Inter Level 06/2024 Final Result – Out
                </a>
              </li>

            </ul>
          </div>

          <div className="relative">
            <button type="button" className="bg-blue-500 absolute right-0  text-white text-center w-25 h-10 rounded-full font-bold">
              <a href="https://sarkariresult.com.cm/result/" target="_blank" rel="noopener noreferrer"
              >
                View More
              </a>
            </button>
          </div>

        </div>

        {/* Latest Jobs */}
        <div className="border border-red-900">
          <h1 className="bg-red-800 py-3 text-white text-2xl text-center font-bold">
            Latest Jobs
          </h1>

          <div className="p-4">
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  UKPSC PCS Final Result 2026 – Out
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  IIT JEE Advanced Result 2026 – Out
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  RRB Technician Gr-III CEN 02/2025 Result 2026 – Out
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  HPSC HCS Pre Revised Result 2026 – Out
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  IBPS RRB XIV 14th Reserve Lists 2026 – Out
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  RRB Paramedical Staff CEN 03/2025 Result 2026 – Out
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  Bihar BCECE Senior Resident/ Tutor Provisional List 2026
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  SSC Delhi Police HC (AWO/TPO) Result 2026 – Out
                </a>
              </li>

              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  RRB NTPC 10+2 Inter Level 06/2024 Final Result – Out
                </a>
              </li>

            </ul>
          </div>

          <div className="relative">
            <button type="button" className="bg-blue-500 absolute right-0  text-white text-center w-25 h-10 rounded-full font-bold">
              <a href="https://sarkariresult.com.cm/result/" target="_blank" rel="noopener noreferrer"
              >
                View More
              </a>
            </button>
          </div>
        </div>

      </div>

      {/* answer key , Document , Admission -------------------------------- */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-5 mb-10">

        {/* Answer Key */}
        <div className="border border-red-900">
          <h1 className="bg-red-800 py-3 text-white text-2xl text-center font-bold">
            Answer Key
          </h1>

          <div className="p-4">
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  UKPSC PCS Final Result 2026 – Out
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  IIT JEE Advanced Result 2026 – Out
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  RRB Technician Gr-III CEN 02/2025 Result 2026 – Out
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  HPSC HCS Pre Revised Result 2026 – Out
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  IBPS RRB XIV 14th Reserve Lists 2026 – Out
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  RRB Paramedical Staff CEN 03/2025 Result 2026 – Out
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  Bihar BCECE Senior Resident/ Tutor Provisional List 2026
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  SSC Delhi Police HC (AWO/TPO) Result 2026 – Out
                </a>
              </li>

              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  RRB NTPC 10+2 Inter Level 06/2024 Final Result – Out
                </a>
              </li>

            </ul>
          </div>

          <div className="relative">
            <button type="button" className="bg-blue-500 absolute right-0  text-white text-center w-25 h-10 rounded-full font-bold">
              <a href="https://sarkariresult.com.cm/result/" target="_blank" rel="noopener noreferrer"
              >
                View More
              </a>
            </button>
          </div>

        </div>

        {/* Documents */}
        <div className="border border-red-900">
          <h1 className="bg-red-800 py-3 text-white text-2xl text-center font-bold">
            Documents
          </h1>
          <div className="p-4">
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  UKPSC PCS Final Result 2026 – Out
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  IIT JEE Advanced Result 2026 – Out
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  RRB Technician Gr-III CEN 02/2025 Result 2026 – Out
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  HPSC HCS Pre Revised Result 2026 – Out
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  IBPS RRB XIV 14th Reserve Lists 2026 – Out
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  RRB Paramedical Staff CEN 03/2025 Result 2026 – Out
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  Bihar BCECE Senior Resident/ Tutor Provisional List 2026
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  SSC Delhi Police HC (AWO/TPO) Result 2026 – Out
                </a>
              </li>

              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  RRB NTPC 10+2 Inter Level 06/2024 Final Result – Out
                </a>
              </li>

            </ul>
          </div>

          <div className="relative">
            <button type="button" className="bg-blue-500 absolute right-0  text-white text-center w-25 h-10 rounded-full font-bold">
              <a href="https://sarkariresult.com.cm/result/" target="_blank" rel="noopener noreferrer"
              >
                View More
              </a>
            </button>
          </div>

        </div>

        {/* Admission */}
        <div className="border border-red-900">
          <h1 className="bg-red-800 py-3 text-white text-2xl text-center font-bold">
            Admission
          </h1>

          <div className="p-4">
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  UKPSC PCS Final Result 2026 – Out
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  IIT JEE Advanced Result 2026 – Out
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  RRB Technician Gr-III CEN 02/2025 Result 2026 – Out
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  HPSC HCS Pre Revised Result 2026 – Out
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  IBPS RRB XIV 14th Reserve Lists 2026 – Out
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  RRB Paramedical Staff CEN 03/2025 Result 2026 – Out
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  Bihar BCECE Senior Resident/ Tutor Provisional List 2026
                </a>
              </li>
              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  SSC Delhi Police HC (AWO/TPO) Result 2026 – Out
                </a>
              </li>

              <li>
                <a href="https://sarkariresult.com.cm/ukpsc-pcs-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline"
                >
                  RRB NTPC 10+2 Inter Level 06/2024 Final Result – Out
                </a>
              </li>

            </ul>
          </div>

          <div className="relative">
            <button type="button" className="bg-blue-500 absolute right-0  text-white text-center w-25 h-10 rounded-full font-bold">
              <a href="https://sarkariresult.com.cm/result/" target="_blank" rel="noopener noreferrer"
              >
                View More
              </a>
            </button>
          </div>
        </div>

      </div>

      <div className="border border-gray-300 rounded-sm h-full w-full text-center mb-20 mt-15">
        <p className="text-center font-bold"><span className="font-bold underline">Sarkari Result ™ 2026 :</span>{" "} Find latest Sarkari job vacancies and Sarkari exam results at Sarkariresult.com.cm Get all the information you need on govt jobs and online from, exam, results, admit card in one place.</p>
        <span className="text-green-500">*******</span>
        <span className="underline text-black">Top     </span>{" "}
        <span className="underline text-red-500">Sarkari </span>{" "}
        <span className="underline text-yellow-950">Result  </span>{" "}
        <span className="underline text-blue-500">Pages   </span>{" "}
        <span className="text-green-500">*******</span>{" "}

        <div className="flex justify-center">
          <table className=" border-collapse border border-black text-center">
            <tbody>
              <tr>
                <td className="border border-black text-blue-700 w-50  " >
                  <a href="https://sarkariresult.com.cm/result/" target="_blank" rel="noopener noreferrer">Bharat Result</a>
                </td>

                <td className="border border-black text-blue-700 w-50  " >
                  <a href="https://sarkariresult.com.cm/up-police-computer-operator-2023/" target="_blank" rel="noopener noreferrer">Up Police Result</a>
                </td>

                <td className="border border-black text-blue-700 w-50  " >
                  <a href="https://sarkariresult.com.cm/bihar-police-csbc-constable-final-result-2025/" target="_blank" rel="noopener noreferrer">Bihar Police Result</a>
                </td>
              </tr>

              <tr>
                <td className="border border-black  w-50">Sarkari Exam</td>
                <td className="border border-black  w-50">SarkariResult Hindi</td>
                <td className="border border-black  w-50">Sarkari Exam</td>
              </tr>

              <tr>
                <td className="border border-black text-blue-700 w-50  " >
                  <a href="https://sarkariresult.com.cm/sarkari-result-2024/" target="_blank" rel="noopener noreferrer">Sarkari Result 2026</a>
                </td>
                <td className="border border-black text-blue-700 w-50  " >
                  <a href="./Home" target="_blank" rel="noopener noreferrer">Sarkari result</a>
                </td>
                <td className="border border-black  w-50">Sarkari</td>
              </tr>

              <tr>
                <td className="border border-black w-50">Sarkari Naukri</td>
                <td className="border border-black w-50">Sarkari Result 10th</td>
                <td className="border border-black w-50">Sarkari Result Center</td>
              </tr>

              <tr>
                <td className="border border-black w-50">Sarkari Result Center</td>
                <td className="border border-black text-blue-700 w-50  " >
                  <a href="./Home" target="_blank" rel="noopener noreferrer">Sarkariresult</a>
                </td>
                <td className="border border-black w-50">Sarkari Result SSC</td>
              </tr>
            </tbody>
          </table>
        </div>

      </div>

      

    </div>
  );
};

export default Home;