// import { useState } from "react";
// import { motion } from "framer-motion";

// const TeamForm = ({ onNext }) => {

// const [teamName,setTeamName]=useState("");
// const [leaderName,setLeaderName]=useState("");

// const [errors,setErrors]=useState({});


// const validate = ()=>{

// const newErrors={};

// if(!teamName.trim())
// newErrors.teamName="Team Name Required";

// if(!leaderName.trim())
// newErrors.leaderName="Leader Name Required";

// setErrors(newErrors);

// return Object.keys(newErrors).length===0;

// };


// const handleSubmit=(e)=>{

// e.preventDefault();

// if(!validate()) return;


// // Save locally

// localStorage.setItem(

// "teamData",

// JSON.stringify({

// teamName:
// teamName.trim(),

// leaderName:
// leaderName.trim()

// })

// );

// onNext();

// };


// return(

// <div

// className="min-h-screen

// flex

// items-center

// justify-center

// bg-gradient-to-br

// from-[#020617]

// via-[#020617]

// to-[#0f172a]

// p-6"

// >

// <motion.div

// initial={{opacity:0,y:40}}

// animate={{opacity:1,y:0}}

// transition={{duration:0.7}}

// className="

// w-full

// max-w-md

// rounded-2xl

// bg-white/5

// backdrop-blur-xl

// border

// border-white/10

// p-10

// shadow-[0_0_40px_rgba(34,211,238,0.2)]

// "

// >

// <h1

// className="text-3xl

// font-semibold

// text-center

// text-white

// mb-10"

// >

// ⚡ Team Registration

// </h1>


// <form

// onSubmit={handleSubmit}

// className="space-y-6"

// >

// {/* TEAM NAME */}

// <div>

// <label

// className="text-sm

// text-gray-300

// mb-2

// block"

// >

// Team Name

// </label>

// <input

// type="text"

// value={teamName}

// onChange={(e)=>{

// setTeamName(e.target.value);

// setErrors({...errors,teamName:null});

// }}

// placeholder="Enter Team Name"

// className="

// w-full

// px-4

// py-3

// rounded-lg

// bg-[#020617]

// border

// border-white/10

// text-white

// placeholder-gray-500

// focus:outline-none

// focus:ring-2

// focus:ring-cyan-400

// transition

// "

// />

// {errors.teamName &&(

// <p className="text-red-400 text-sm mt-1">

// {errors.teamName}

// </p>

// )}

// </div>


// {/* LEADER NAME */}

// <div>

// <label

// className="text-sm

// text-gray-300

// mb-2

// block"

// >

// Team Leader Name

// </label>

// <input

// type="text"

// value={leaderName}

// onChange={(e)=>{

// setLeaderName(e.target.value);

// setErrors({...errors,leaderName:null});

// }}

// placeholder="Enter Leader Name"

// className="

// w-full

// px-4

// py-3

// rounded-lg

// bg-[#020617]

// border

// border-white/10

// text-white

// placeholder-gray-500

// focus:outline-none

// focus:ring-2

// focus:ring-cyan-400

// transition

// "

// />

// {errors.leaderName &&(

// <p className="text-red-400 text-sm mt-1">

// {errors.leaderName}

// </p>

// )}

// </div>



// <motion.button

// whileHover={{scale:1.05}}

// whileTap={{scale:0.95}}

// type="submit"

// className="

// w-full

// mt-6

// py-3

// rounded-lg

// font-semibold

// text-white

// bg-gradient-to-r

// from-cyan-500

// to-indigo-600

// shadow-[0_0_18px_rgba(34,211,238,0.6)]

// "

// >

// Continue →

// </motion.button>


// </form>

// </motion.div>

// </div>

// );

// };

// export default TeamForm;

import { useState } from "react";
import { motion } from "framer-motion";

const TeamForm = ({ onNext }) => {

const [teamName,setTeamName]=useState("");
const [leaderName,setLeaderName]=useState("");

const [errors,setErrors]=useState({});


const validate = ()=>{

const newErrors={};

if(!teamName.trim())
newErrors.teamName="Team Name Required";

if(!leaderName.trim())
newErrors.leaderName="Leader Name Required";

setErrors(newErrors);

return Object.keys(newErrors).length===0;

};


const handleSubmit=(e)=>{

e.preventDefault();

if(!validate()) return;


// Save locally

localStorage.setItem(

"teamData",

JSON.stringify({

teamName: teamName.trim(),

leaderName: leaderName.trim()

})

);

onNext();

};



return(

<div

className="
min-h-screen
flex
items-center
justify-center
bg-gradient-to-br
from-[#020617]
via-[#020617]
to-[#0f172a]
p-6
"

>

<motion.div

initial={{opacity:0,y:40}}

animate={{opacity:1,y:0}}

transition={{duration:0.7}}

className="

w-full
max-w-md
rounded-2xl
bg-white/5
backdrop-blur-xl
border
border-white/10
p-10
shadow-[0_0_40px_rgba(34,211,238,0.2)]

"

>

{/* WELCOME HERO TEXT */}

<motion.div

initial={{ opacity:0, y:-20, scale:0.9 }}

animate={{ opacity:1, y:0, scale:1 }}

transition={{ duration:0.9 }}

className="mb-10 text-center"

>

<motion.h1

animate={{

textShadow:[

"0 0 12px rgba(34,211,238,0.5)",

"0 0 35px rgba(99,102,241,0.9)",

"0 0 12px rgba(34,211,238,0.5)"

]

}}

transition={{

duration:3,

repeat:Infinity,

ease:"easeInOut"

}}

className="

text-transparent
bg-clip-text
bg-gradient-to-r
from-cyan-400
via-indigo-400
to-purple-500
font-extrabold
tracking-wide
text-3xl
md:text-4xl

"

>

Welcome to Cheat Better

</motion.h1>


<p className="text-gray-400 text-sm mt-2">

Enter your team details to continue

</p>

</motion.div>



<form

onSubmit={handleSubmit}

className="space-y-6"

>

{/* TEAM NAME */}

<div>

<label

className="text-sm text-gray-300 mb-2 block"

>

Team Name

</label>

<input

type="text"

value={teamName}

onChange={(e)=>{

setTeamName(e.target.value);

setErrors({...errors,teamName:null});

}}

placeholder="Enter Team Name"

className="

w-full
px-4
py-3
rounded-lg
bg-[#020617]
border
border-white/10
text-white
placeholder-gray-500
focus:outline-none
focus:ring-2
focus:ring-cyan-400
transition

"

/>

{errors.teamName &&(

<p className="text-red-400 text-sm mt-1">

{errors.teamName}

</p>

)}

</div>



{/* LEADER NAME */}

<div>

<label

className="text-sm text-gray-300 mb-2 block"

>

Team Leader Name

</label>

<input

type="text"

value={leaderName}

onChange={(e)=>{

setLeaderName(e.target.value);

setErrors({...errors,leaderName:null});

}}

placeholder="Enter Leader Name"

className="

w-full
px-4
py-3
rounded-lg
bg-[#020617]
border
border-white/10
text-white
placeholder-gray-500
focus:outline-none
focus:ring-2
focus:ring-cyan-400
transition

"

/>

{errors.leaderName &&(

<p className="text-red-400 text-sm mt-1">

{errors.leaderName}

</p>

)}

</div>



<motion.button

whileHover={{scale:1.05}}

whileTap={{scale:0.95}}

type="submit"

className="

w-full
mt-6
py-3
rounded-lg
font-semibold
text-white
bg-gradient-to-r
from-cyan-500
to-indigo-600
shadow-[0_0_18px_rgba(34,211,238,0.6)]

"

>

Continue →

</motion.button>

</form>

</motion.div>

</div>

);

};

export default TeamForm;