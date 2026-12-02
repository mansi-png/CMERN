// // import React from 'react'

// // export default function App() {
// //   return (
// //     <div>
// //       <h1>App</h1>
// //     </div>
// //   )
// // }

// import React, { useState } from 'react'


// // export default function App() {
// //   var num=0;
// //   const increment=()=>{
// //     num++;
// //     console.log("Incremented count to: " + num);
// //   }

// //    const decrement=()=>{
// //     num--;
// //     console.log("Decremented count to: " + num);
// //   }
// //   return (
// //     <div>
// //       <h1>Counter</h1>
// //       <p>Count: {num}</p>
// //       <button onClick={increment}>Increment</button>
// //       <button onClick={decrement}>Decrement</button>
// //     </div>
// //   )
// // }

// export default function App() {
//   const [count, setCount] = useState(0);

//   const increment = () => {
//     setCount(count + 1);
//   };

//   const decrement = () => {
//     setCount(count - 1);
//   };

//   return (
//     <div>
//       <h1>Counter Application</h1>
//       <p>{count}</p>
//       <button onClick={()=> setCount((prev)=> prev + 1)}>Increment</button>
//       <button onClick={()=> setCount((prev)=> prev - 1)}>Decrement</button>
//     </div>
//   );
// }

import ContactForm from "./ContactForm";

function App() {
  return (
    <>
      <ContactForm />
    </>
  );
}

export default App;
