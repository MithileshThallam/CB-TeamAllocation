import { motion } from "framer-motion";

const PagesInfo = () => {
    const pagesList = [
        "Landing / Entry Page",
        "Onboarding Flow (Authentication)(Multi-step)",
        "User Dashboard",
        "Search / Discovery Screen",
        "Detail View Page",
        "User Profile / Settings",
        "Error / Empty State Screen (404 page design)"
    ];

    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-[#020617] via-[#020617] to-[#0f172a]">
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 max-w-2xl w-full shadow-2xl border border-white/20"
            >
                <h2 className="text-3xl font-bold text-white mb-6 text-center">
                    Project Requirements 🚀
                </h2>

                <div className="bg-orange-500/20 border border-orange-500/50 rounded-lg p-5 mb-8">
                    <p className="text-orange-200 text-lg font-medium text-center">
                        Your website should have a minimum of 6 to 8 pages.
                    </p>
                </div>

                <h3 className="text-xl font-semibold text-cyan-400 mb-6">Suggested Pages List:</h3>

                <ul className="space-y-4">
                    {pagesList.map((page, index) => (
                        <motion.li
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-center text-white/90 bg-white/5 rounded-xl p-4 hover:bg-white/10 transition-colors border border-white/5 hover:border-cyan-500/30"
                        >
                            <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 text-white mr-4 font-bold shadow-lg">
                                {index + 1}
                            </div>
                            <span className="text-lg">{page}</span>
                        </motion.li>
                    ))}
                </ul>

            </motion.div>
        </div>
    );
};

export default PagesInfo;
