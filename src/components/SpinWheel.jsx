import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Confetti from "react-confetti";
import { topics } from "../utils/topics";
import PagesInfo from "./PagesInfo";

const SEGMENTS = 10;
const SEGMENT_ANGLE = 360 / SEGMENTS;

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwOAnfQpSiU9LQ7O_xmAr77AHrN8l3wLL6bgqpaCoBqR0PpSNoU7tgzoQKQTlg8NsfH/exec";

const colors = [
    "#0ea5e9",
    "#6366f1",
    "#22d3ee",
    "#818cf8",
    "#38bdf8",
    "#0ea5e9",
    "#6366f1",
    "#22d3ee",
    "#818cf8",
    "#38bdf8",
];

const SpinWheel = () => {

    const [rotation, setRotation] = useState(0);
    const [isSpinning, setIsSpinning] = useState(false);
    const [result, setResult] = useState(null);
    const [hasSpun, setHasSpun] = useState(false);
    const [showConfetti, setShowConfetti] = useState(false);
    const [showPagesInfo, setShowPagesInfo] = useState(false);

    useEffect(() => {

        const spun =
            localStorage.getItem("hasSpun");

        const saved =
            localStorage.getItem("spinResult");

        if (spun && saved) {

            setHasSpun(true);
            setResult(JSON.parse(saved));

        }

    }, []);


    // GOOGLE SHEET SAVE

    const saveToGoogleSheet = async (data) => {

        try {

            await fetch(

                GOOGLE_SCRIPT_URL,

                {

                    method: "POST",
                    mode: "no-cors",


                    body: JSON.stringify(data)

                }

            );

            console.log("Saved Successfully");

        } catch (err) {

            console.log(err);

        }

    };


    // SPIN

    const spinWheel = () => {

        if (hasSpun || isSpinning) return;

        setIsSpinning(true);

        const randomIndex =
            Math.floor(Math.random() * SEGMENTS);

        const randomNum = randomIndex + 1;

        const topic =
            topics[randomNum];

        const stopAngle =

            360 * 5 +

            (

                360 -

                (randomNum - 1) * SEGMENT_ANGLE -

                SEGMENT_ANGLE / 2

            );

        setRotation(stopAngle);

        setTimeout(async () => {

            const teamData =

                JSON.parse(

                    localStorage.getItem("teamData") || "{}"

                );

            const finalResult = {

                number: randomNum,
                topic

            };

            setResult(finalResult);

            setHasSpun(true);

            localStorage.setItem(
                "hasSpun",
                "true"
            );

            localStorage.setItem(
                "spinResult",
                JSON.stringify(finalResult)
            );


            // SAVE TO GOOGLE SHEET

            await saveToGoogleSheet({

                teamName:
                    teamData.teamName || "Unknown",

                leaderName:
                    teamData.leaderName || "Unknown",

                numberReceived:
                    randomNum,

                topicReceived:
                    topic,

                dateTime:
                    new Date().toLocaleString(),

                browser:
                    navigator.userAgent

            });


            setShowConfetti(true);

            setIsSpinning(false);

            setTimeout(() => {

                setShowConfetti(false);

            }, 5000);

        }, 5000);

    };


    // CREATE SEGMENTS

    const createSegments = () => {

        const radius = 140;

        const center = 160;

        return Array.from(

            { length: SEGMENTS },

            (_, i) => {

                const startAngle =
                    (i * SEGMENT_ANGLE - 90) *
                    (Math.PI / 180);

                const endAngle =
                    ((i + 1) * SEGMENT_ANGLE - 90) *
                    (Math.PI / 180);


                // arc points

                const x1 =
                    center +
                    radius *
                    Math.cos(startAngle);

                const y1 =
                    center +
                    radius *
                    Math.sin(startAngle);

                const x2 =
                    center +
                    radius *
                    Math.cos(endAngle);

                const y2 =
                    center +
                    radius *
                    Math.sin(endAngle);


                // arc path

                const path =

                    `

M ${center} ${center}

L ${x1} ${y1}

A ${radius} ${radius} 0 0 1 ${x2} ${y2}

Z

`;


                const textAngle =
                    startAngle +
                    (endAngle - startAngle) / 2;

                const textRadius = 85;

                const textX =
                    center +
                    textRadius *
                    Math.cos(textAngle);

                const textY =
                    center +
                    textRadius *
                    Math.sin(textAngle);


                return (

                    <g key={i}>

                        <path

                            d={path}

                            fill={colors[i]}

                            stroke="rgba(255,255,255,0.08)"

                            strokeWidth="1"

                        />

                        <text

                            x={textX}

                            y={textY}

                            fill="white"

                            fontSize="18"

                            fontWeight="600"

                            textAnchor="middle"

                            dominantBaseline="middle"

                        >

                            {i + 1}

                        </text>

                    </g>

                );

            }

        );

    };


    // UI

    if (showPagesInfo) {
        return <PagesInfo />;
    }

    return (

        <div className="min-h-screen flex items-center justify-center

bg-gradient-to-br

from-[#020617]

via-[#020617]

to-[#0f172a]">

            {showConfetti && <Confetti />}

            <div className="text-center">

                <h1

                    className="text-4xl font-semibold text-white mb-10"

                >

                    ⚡ Domain Allocator

                </h1>


                {!hasSpun ? (

                    <>

                        <div className="relative flex justify-center">


                            {/* POINTER */}

                            <div className="absolute -top-5 z-20">

                                <div

                                    className="w-0 h-0

border-l-[18px]

border-r-[18px]

border-b-[30px]

border-l-transparent

border-r-transparent

border-b-cyan-400

drop-shadow-[0_0_12px_#22d3ee]"

                                />

                            </div>


                            <motion.svg

                                width="320"

                                height="320"

                                viewBox="0 0 320 320"

                                animate={{ rotate: rotation }}

                                transition={{

                                    duration: 5,
                                    ease: "easeOut"

                                }}

                                className="drop-shadow-[0_0_35px_rgba(34,211,238,0.5)]"

                            >

                                {createSegments()}

                                <circle

                                    cx="160"
                                    cy="160"
                                    r="25"

                                    fill="#020617"

                                    stroke="#22d3ee"

                                    strokeWidth="2"

                                />

                            </motion.svg>

                        </div>


                        <motion.button

                            whileHover={{ scale: 1.1 }}

                            whileTap={{ scale: 0.9 }}

                            disabled={isSpinning}

                            onClick={spinWheel}

                            className="mt-10 px-10 py-4

rounded-lg

bg-gradient-to-r

from-cyan-500

to-indigo-600

text-white

font-semibold

shadow-[0_0_20px_rgba(34,211,238,0.6)]"

                        >

                            {isSpinning ?

                                "Allocating..."

                                :

                                "Allocate Domain ⚡"

                            }

                        </motion.button>

                    </>

                ) :

                    (

                        <AnimatePresence>

                            <motion.div

                                initial={{ opacity: 0, y: 40 }}

                                animate={{ opacity: 1, y: 0 }}

                                className="bg-white/10

backdrop-blur-lg

rounded-2xl

p-10

shadow-2xl"

                            >

                                <h2

                                    className="text-3xl font-bold text-white"

                                >

                                    You got Number {result.number} 🎉

                                </h2>

                                <p className="text-white mt-4">

                                    Your Topic :

                                </p>

                                <div

                                    className="mt-4

text-yellow-300

text-2xl

font-semibold

bg-black/30

rounded-lg

p-4"

                                >

                                    {result.topic}

                                </div>

                                <p className="text-white/70 mt-4">

                                    Allocation saved successfully ✅

                                </p>

                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => setShowPagesInfo(true)}
                                    className="mt-8 px-10 py-3 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold shadow-[0_0_15px_rgba(16,185,129,0.5)] w-full block"
                                >
                                    View Next Steps ➡
                                </motion.button>

                            </motion.div>

                        </AnimatePresence>

                    )}

            </div>

        </div>

    );

};

export default SpinWheel;