export default function FullPageSpinner() {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white dark:bg-black">
            {/* Optional subtle background */}
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-gray-50/30 to-transparent dark:via-gray-900/50" />

            <div className="relative">
                {/* Outer static ring (faint) */}
                <div className="h-20 w-20 rounded-full border-2 border-gray-200 dark:border-gray-800" />

                {/* Inner spinning ring */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="h-14 w-14 rounded-full border-4 border-transparent border-t-blue-600 border-r-blue-600 animate-spin"></div>
                </div>

                {/* Super tiny center dot */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="h-2 w-2 rounded-full bg-blue-600"></div>
                </div>
            </div>
        </div>
    );
}


// export default function FullPageSpinner() {
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-50 dark:bg-gray-900">
//       {/* Optional: Subtle background blur */}
//       <div className="absolute inset-0 backdrop-blur-sm bg-white/70 dark:bg-black/70" />

//       <div className="relative">
//         {/* Outer rotating ring with gradient */}
//         <div className="relative flex items-center justify-center">
//           <div
//             className="absolute inset-0 rounded-full animate-ping"
//             style={{
//               width: '120px',
//               height: '120px',
//               background: 'conic-gradient(from 0deg, #3b82f6, #8b5cf6, #ec4899, #f59e0b, #10b981, #3b82f6)',
//               filter: 'blur(20px)',
//               opacity: 0.4,
//             }}
//           />

//           {/* Main spinning circle with gradient border */}
//           <div className="relative">
//             <svg
//               className="animate-spin"
//               width="100"
//               height="100"
//               viewBox="0 0 100 100"
//               fill="none"
//               xmlns="http://www.w3.org/2000/svg"
//             >
//               <circle
//                 cx="50"
//                 cy="50"
//                 r="44"
//                 stroke="url(#gradient)"
//                 strokeWidth="8"
//                 strokeLinecap="round"
//                 strokeDasharray="280"
//                 strokeDashoffset="80"
//                 className="opacity-80"
//               />
//               <defs>
//                 <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
//                   <stop offset="0%" stopColor="#3b82f6" />
//                   <stop offset="50%" stopColor="#8b5cf6" />
//                   <stop offset="100%" stopColor="#ec4899" />
//                 </linearGradient>
//               </defs>
//             </svg>
//           </div>

//           {/* Inner pulsing dot */}
//           <div className="absolute inset-0 flex items-center justify-center">
//             <div className="h-12 w-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 animate-pulse shadow-2xl" />
//           </div>
//         </div>

//         {/* Optional text */}
//         <div className="mt-8 text-center">
//           <p className="text-lg font-medium text-gray-700 dark:text-gray-300 tracking-wider animate-pulse">
//             Loading...
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }