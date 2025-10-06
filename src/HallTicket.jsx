// // // src/HallTicket.jsx
// // import React from "react";
// // import "./HallTicket.css";
// // // import photo from "./assets/akanksha.jpg";   // put your jpg here
// // // import signImg from "./assets/sign.png";     // optional
// // // import tickImg from "./assets/tick.png";     // optional

// // const HallTicket = () => {
// //   // temporary static student (we'll replace with dynamic fetching later)
// //   const student = {
// //     name: "Akanksha Wadile",
// //     fathersName: "Kailas Wadile",
// //     mobileNumber: "1234567890",
// //     category: "NT-B",
// //     address: "xyz colony, Pune",
// //     // photo, // imported image
// //     hallTicketNo: "abcd1234xyz",
// //     testDate: "08/10/2025",
// //     testDay: "Sunday",
// //     testTime: "10.00 AM To 1.00 PM",
// //     testCenter: "Blossom Public High School, Katraj, Pune, Maharashtra",
// //     centerPhone: "1231231231",
// //   };

// //   return (
// //     <div className="container">
// //       <div className="head">
// //         <h1 className="institudeName">Zeal College of Engineering</h1>
// //         <h2 className="hallTicket">Hall Ticket</h2>
// //         <h3 className="infoFurnish">(Information as furnished by the candidate)</h3>
// //         <hr />

// //         <div className="content">
// //           <div className="details">
// //             <p><strong>Name :</strong> {student.name}</p>
// //             <p><strong>Father name :</strong> {student.fathersName}</p>
// //             <p><strong>Mobile no :</strong> {student.mobileNumber}</p>
// //             <p><strong>Category :</strong> {student.category}</p>
// //             <p><strong>Address :</strong> {student.address}</p>
// //           </div>

// //           <div className="photo">
// //             <p id="hallticket">
// //               <strong>Hall Ticket No</strong><br />
// //               <strong id="hallticketNo">{student.hallTicketNo}</strong>
// //             </p>
// //             {/* <img src={student.photo} alt="Student" width="100" height="120" /> */}
// //           </div>
// //         </div>

// //         <div className="TwoBoxes">
// //           <div className="box" id="BoxOne">
// //             <h3 className="heading">Test Date & Time</h3>
// //             <p className="boxContent">{student.testDate}</p>
// //             <p className="boxContent">{student.testDay}</p>
// //             <p className="boxContent">{student.testTime}</p>
// //           </div>

// //           <div className="box" id="BoxTwo">
// //             <h3 className="heading">Test Center</h3>
// //             <p className="boxContent">{student.testCenter}</p>
// //             <p className="boxContent">Phone No: {student.centerPhone}</p>
// //           </div>
// //         </div>
// // {/* 
// //         <div className="footer">
// //           <p><strong>Signature of the Candidate</strong><br/>(To be Signed in the presence of the Invigilator)</p>
// //           {signImg && <img src={signImg} alt="Signature" className="sign" />}
// //           <div className="convener">
// //             <p>CONVENER</p>
// //             {tickImg && <img src={tickImg} alt="Tick Mark" />}
// //           </div>
// //         </div> */}

// //         <div className="button-area">
// //           <button className="print-btn" onClick={() => window.print()}>Print</button>
// //           <button className="cancel-btn" onClick={() => window.history.back()}>Cancel</button>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default HallTicket;

// import React, { useState, useEffect } from "react";
// import "./HallTicket.css";
// import studentsData from "./students.json";

// const HallTicket = () => {
//   const [studentId, setStudentId] = useState(1);
//   const [student, setStudent] = useState(null);

//   useEffect(() => {
//     const foundStudent = studentsData.find((s) => s.id === studentId);
//     setStudent(foundStudent);
//   }, [studentId]);

//   if (!student) {
//     return <div className="container">Loading student data...</div>;
//   }

//   return (
//     <div className="container">
//       <div className="head">
//         <h1 className="institudeName">Zeal College of Engineering</h1>
//         <h2 className="hallTicket">Hall Ticket</h2>
//         <h3 className="infoFurnish">(Information as furnished by the candidate)</h3>
//         <hr />

//         <div className="id-selector">
//           <label>Select Student ID: </label>
//           <select value={studentId} onChange={(e) => setStudentId(Number(e.target.value))}>
//             {[1, 2, 3, 4, 5].map((id) => (
//               <option key={id} value={id}>
//                 {id}
//               </option>
//             ))}
//           </select>
//         </div>

//         <div className="content">
//           <div className="details">
//             <p><strong>Name :</strong> {student.name}</p>
//             <p><strong>Father name :</strong> {student.fathersName}</p>
//             <p><strong>Mobile no :</strong> {student.mobileNumber}</p>
//             <p><strong>Category :</strong> {student.category}</p>
//             <p><strong>Address :</strong> {student.address}</p>
//           </div>

//           <div className="photo">
//             <p id="hallticket">
//               <strong>Hall Ticket No</strong><br />
//               <strong id="hallticketNo">{student.hallTicketNo}</strong>
//             </p>
//           </div>
//         </div>

//         <div className="TwoBoxes">
//           <div className="box" id="BoxOne">
//             <h3 className="heading">Test Date & Time</h3>
//             <p className="boxContent">08/10/2025</p>
//             <p className="boxContent">Sunday</p>
//             <p className="boxContent">10.00 AM To 1.00 PM</p>
//           </div>

//           <div className="box" id="BoxTwo">
//             <h3 className="heading">Test Center</h3>
//             <p className="boxContent">Blossom Public High School</p>
//             <p className="boxContent">Katraj, Pune, Maharashtra</p>
//             <p className="boxContent">Phone No: 1231231231</p>
//           </div>
//         </div>

//         <div className="footer">
//           <p>
//             <strong>Signature of the Candidate</strong>
//             <br />
//             (To be Signed in the presence of the Invigilator)
//           </p>
//         </div>

//         <div className="button-area">
//           <button className="print-btn" onClick={() => window.print()}>
//             Print
//           </button>
//           <button className="cancel-btn" onClick={() => window.history.back()}>
//             Cancel
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default HallTicket;

import React from "react";
import "./HallTicket.css";

const HallTicket = ({ student }) => {
  if (!student) {
    return <div className="container">No student data available.</div>;
  }

  return (
    <div className="container">
      <div className="head">
        <h1 className="institudeName">Zeal College of Engineering</h1>
        <h2 className="hallTicket">Hall Ticket</h2>
        <h3 className="infoFurnish">(Information as furnished by the candidate)</h3>
        <hr />

        <div className="content">
          <div className="details">
            <p><strong>Name :</strong> {student.name}</p>
            <p><strong>Father name :</strong> {student.fathersName}</p>
            <p><strong>Mobile no :</strong> {student.mobileNumber}</p>
            <p><strong>Category :</strong> {student.category}</p>
            <p><strong>Address :</strong> {student.address}</p>
          </div>

          <div className="photo">
            <p id="hallticket">
              <strong>Hall Ticket No</strong><br />
              <strong id="hallticketNo">{student.hallTicketNo}</strong>
            </p>
          </div>
        </div>

        <div className="TwoBoxes">
          <div className="box" id="BoxOne">
            <h3 className="heading">Test Date & Time</h3>
            <p className="boxContent">08/10/2025</p>
            <p className="boxContent">Sunday</p>
            <p className="boxContent">10.00 AM To 1.00 PM</p>
          </div>

          <div className="box" id="BoxTwo">
            <h3 className="heading">Test Center</h3>
            <p className="boxContent">Blossom Public High School</p>
            <p className="boxContent">Katraj, Pune, Maharashtra</p>
            <p className="boxContent">Phone No: 1231231231</p>
          </div>
        </div>

        <div className="footer">
          <p>
            <strong>Signature of the Candidate</strong>
            <br />
            (To be Signed in the presence of the Invigilator)
          </p>
        </div>

        <div className="button-area">
          <button className="print-btn" onClick={() => window.print()}>
            Print
          </button>
          <button className="cancel-btn" onClick={() => window.history.back()}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default HallTicket;
