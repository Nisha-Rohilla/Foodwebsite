// import React, { useContext, useEffect } from "react";
// import { ShopContext } from "../components/ShopContext";
// import axios from "axios";
// import { Link } from "react-router-dom";

// const Thanku = () => {
//   //   const { backendUrl } = useContext(ShopContext);
//   //   const [foodList, setFoodList] = useState([]);

//   //   const apiResponse = async () => {
//   //     try {
//   //       const {
//   //         data: { data },
//   //       } = await axios.get(backendUrl + "/api/payment/paymentVerification");
//   //       console.log(data, "res");
//   //       setFoodList(data);
//   //     } catch (error) {
//   //       console.error(error);
//   //     }
//   //   };

//   //   useEffect(() => {
//   //     apiResponse();
//   //   });

//   return (
//     <div className="text-bold text-7xl h-screen w-screen flex flex-col justify-center items-center">
//       <h1>Thank You For Purchasing</h1>
//       <Link to="/">
//         <button className="border-2 p-10">Home</button>
//       </Link>
//     </div>
//   );
// };

// export default Thanku;

import React from "react";

const ThankYouPage = () => {
  return (
    <div className="bg-gradient-to-r from-blue-50 via-white to-blue-50 min-h-screen flex items-center justify-center">
      <div className="max-w-lg w-full bg-white shadow-xl rounded-3xl p-8 text-center">
        {/* Animated Check Icon */}
        <div className="relative w-20 h-20 mx-auto mb-6">
          <div className="absolute inset-0 animate-ping bg-green-100 rounded-full"></div>
          <div className="bg-green-500 text-white rounded-full p-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-12 w-12"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-10.707a1 1 0 00-1.414-1.414L9 9.586 7.707 8.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        </div>
        {/* Heading */}
        <h1 className="text-3xl font-extrabold text-gray-800">Thank You!</h1>
        <p className="text-gray-500 mt-3">
          Your order has been placed successfully. We’re excited to serve you!
        </p>
        {/* Order Details */}
        <div className="mt-6 bg-gray-50 p-4 rounded-lg shadow-inner">
          <p className="text-gray-600 text-sm">
            Order Number: <span className="font-semibold">#123456</span>
          </p>
          {/* <p className="text-gray-600 text-sm">
            Estimated Delivery: <span className="font-semibold">3-5 days</span>
          </p> */}
        </div>
        {/* Button */}
        <button
          onClick={() => (window.location.href = "/")}
          className="mt-8 px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-sm font-semibold rounded-full shadow-lg hover:scale-105 transform transition duration-300"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default ThankYouPage;
