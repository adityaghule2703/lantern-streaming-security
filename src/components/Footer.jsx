// import React from 'react';

// const Footer = () => {
//   return (
//     <footer className="fixed bottom-0 left-0 w-full h-15 flex justify-center items-center text-center bg-white border-t border-gray-200 shadow z-20">
//       <div className="text-center py-3 text-md text-black ">
//         © {new Date().getFullYear()} Lantern Streaming Security. All rights reserved.
//       </div>
//     </footer>
//   );
// };

// export default Footer;


import React from 'react';

const Footer = () => {
  return (
    <footer 
      className="fixed bottom-0 left-0 w-full h-15 flex justify-center items-center text-center bg-white border-t border-gray-200 shadow z-20"
      style={{ fontFamily: 'Calibri, sans-serif', fontSize: '11px' }}
    >
      <div className="text-center py-3 text-black">
        © {new Date().getFullYear()} Lantern Streaming Security. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
