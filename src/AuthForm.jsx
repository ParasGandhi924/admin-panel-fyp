// import React, { useState } from "react";
// import HallTicket from "./HallTicket";
// import "./AuthForm.css";

// const AuthForm = () => {
//   const [step, setStep] = useState(1);
//   const [formData, setFormData] = useState({
//     name: "",
//     studentCode: "",
//     otp: "",
//   });
//   const [sentOtp, setSentOtp] = useState("");
//   const [isVerified, setIsVerified] = useState(false);

//   // handle input changes
//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   // Step 1: send OTP
//   const handleSendOtp = async (e) => {
//     e.preventDefault();

//     if (!formData.studentCode || !formData.name) {
//       alert("Please fill all fields");
//       return;
//     }

//     // Here you’ll call backend API, for now simulate email fetch & OTP send:
//     const generatedOtp = Math.floor(1000 + Math.random() * 9000).toString();
//     setSentOtp(generatedOtp);

//     alert(`OTP sent to registered email (simulated): ${generatedOtp}`);
//     setStep(2);
//   };

//   // Step 2: verify OTP
//   const handleVerifyOtp = (e) => {
//     e.preventDefault();
//     if (formData.otp === sentOtp) {
//       alert("OTP Verified ✅");
//       setIsVerified(true);
//     } else {
//       alert("Incorrect OTP ❌");
//     }
//   };

//   if (isVerified) {
//     return <HallTicket />;
//   }

//   return (
//     <div className="auth-form-container">
//       <h1>Hall Ticket Authentication</h1>
//       {step === 1 && (
//         <form onSubmit={handleSendOtp} className="auth-form">
//           <input
//             type="text"
//             name="name"
//             placeholder="Enter Your Name"
//             value={formData.name}
//             onChange={handleChange}
//             required
//           />
//           <input
//             type="text"
//             name="studentCode"
//             placeholder="Enter Student Code"
//             value={formData.studentCode}
//             onChange={handleChange}
//             required
//           />
//           <button type="submit" className="btn">
//             Send OTP
//           </button>
//         </form>
//       )}

//       {step === 2 && (
//         <form onSubmit={handleVerifyOtp} className="auth-form">
//           <input
//             type="text"
//             name="otp"
//             placeholder="Enter 4-digit OTP"
//             value={formData.otp}
//             onChange={handleChange}
//             required
//           />
//           <button type="submit" className="btn">
//             Verify & View Hall Ticket
//           </button>
//         </form>
//       )}
//     </div>
//   );
// };

// export default AuthForm;

import React, { useState } from "react";
import HallTicket from "./HallTicket";
import "./AuthForm.css";

const dummyStudents = [
  {
    studentCode: "ZC101",
    name: "Akanksha Wadile",
    fathersName: "Kailas Wadile",
    mobileNumber: "9876543210",
    category: "NT-B",
    address: "XYZ Colony, Pune",
    hallTicketNo: "ZT101",
    email: "akanksha@zeal.edu",
  },
  {
    studentCode: "ZC102",
    name: "Ravi Patil",
    fathersName: "Suresh Patil",
    mobileNumber: "9123456789",
    category: "OBC",
    address: "Warje, Pune",
    hallTicketNo: "ZT102",
    email: "ravi@zeal.edu",
  },
  {
    studentCode: "ZC103",
    name: "Sneha Kulkarni",
    fathersName: "Vijay Kulkarni",
    mobileNumber: "9988776655",
    category: "General",
    address: "Kothrud, Pune",
    hallTicketNo: "ZT103",
    email: "sneha@zeal.edu",
  }
];

const AuthForm = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    studentCode: "",
    otp: "",
  });
  const [sentOtp, setSentOtp] = useState("");
  const [verifiedStudent, setVerifiedStudent] = useState(null);

  // handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Step 1: send OTP
  const handleSendOtp = async (e) => {
    e.preventDefault();

    const foundStudent = dummyStudents.find(
      (s) =>
        s.name.toLowerCase() === formData.name.toLowerCase() &&
        s.studentCode.toLowerCase() === formData.studentCode.toLowerCase()
    );

    if (!foundStudent) {
      alert("Invalid name or student code ❌");
      return;
    }

    const generatedOtp = Math.floor(1000 + Math.random() * 9000).toString();
    setSentOtp(generatedOtp);
    setVerifiedStudent(foundStudent);

    alert(`OTP sent to ${foundStudent.email} (simulated): ${generatedOtp}`);
    setStep(2);
  };

  // Step 2: verify OTP
  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (formData.otp === sentOtp) {
      alert("OTP Verified ✅");
      setStep(3);
    } else {
      alert("Incorrect OTP ❌");
    }
  };

  if (step === 3 && verifiedStudent) {
    return <HallTicket student={verifiedStudent} />;
  }

  return (
    <div className="auth-form-container">
      <h1>Hall Ticket Authentication</h1>
      {step === 1 && (
        <form onSubmit={handleSendOtp} className="auth-form">
          <input
            type="text"
            name="name"
            placeholder="Enter Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="studentCode"
            placeholder="Enter Student Code"
            value={formData.studentCode}
            onChange={handleChange}
            required
          />
          <button type="submit" className="btn">
            Send OTP
          </button>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={handleVerifyOtp} className="auth-form">
          <input
            type="text"
            name="otp"
            placeholder="Enter 4-digit OTP"
            value={formData.otp}
            onChange={handleChange}
            required
          />
          <button type="submit" className="btn">
            Verify & View Hall Ticket
          </button>
        </form>
      )}
    </div>
  );
};

export default AuthForm;

