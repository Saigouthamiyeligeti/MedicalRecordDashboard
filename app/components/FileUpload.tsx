"use client";

import { useState } from "react";

interface FileUploadProps {
  onUpload: () => void;
  BACKEND_URL: string; // <-- add backend URL prop
}

export default function FileUpload({ onUpload, BACKEND_URL }: FileUploadProps) {
  const [fileType, setFileType] = useState("Lab Report");
  const [fileName, setFileName] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const handleSubmit = async () => {
    if (!file) return alert("Please select a file");

    const formData = new FormData();
    formData.append("FileType", fileType);
    formData.append("FileName", fileName);
    formData.append("File", file);

    try {
      const res = await fetch(`${BACKEND_URL}/api/medical-records`, {
        method: "POST",
        body: formData,
        credentials: "include", // include session cookie
      });

      const data = await res.json();
      alert(data.message);

      // Reset form
      setFileName("");
      setFile(null);
      setFileType("Lab Report");

      // Refresh parent list
      onUpload();
    } catch (error) {
      console.error(error);
      alert("Failed to upload file");
    }
  };

  return (
    <div className="bg-white rounded-xl  border border-black shadow p-6 text-black">
      {/* Title */}
      <h2 className="text-center text-blue-700 text-lg font-semibold mb-1">
        Please Add Your Medical Records
      </h2>
      <div className="w-48 h-[2px] bg-blue-700 mx-auto mb-6"></div>

      {/* Select File Type */}
      <select
        className="w-full border border-gray-400 rounded-xl px-4 py-3 mb-4 focus:outline-none"
        value={fileType}
        onChange={(e) => setFileType(e.target.value)}
      >
        <option value="">Select file type</option>
        <option>Lab Report</option>
        <option>Prescription</option>
        <option>X-Ray</option>
        <option>Blood Report</option>
        <option>MRI Scan</option>
        <option>CT Scan</option>
      </select>

      {/* File Name */}
      <input
        className="w-full border border-gray-400 rounded-xl px-4 py-3 mb-6 focus:outline-none"
        placeholder="Enter Name of File . . ."
        value={fileName}
        onChange={(e) => setFileName(e.target.value)}
      />

      {/* Buttons */}
      <div className="flex items-center gap-20 ">
        <label className="border border-gray-400 rounded-xl px-6 py-2 cursor-pointer text-center flex-1 text-center">
          Select file
          <input
            type="file"
            accept=".pdf,image/*"
            hidden
            onChange={(e) => setFile(e.target.files?.[0] || null)}
          />
        </label>

        {/* Show selected file name */}
        {file && <span className="text-sm text-gray-700">{file.name}</span>}

        <button
          onClick={handleSubmit}
          className="bg-blue-800 text-white px-8 py-2 rounded-xl hover:bg-fuchsia-950 cursor-pointer"
        >
          Submit
        </button>
      </div>
    </div>
  );
}


// =============================================================================================


// "use client";

// import { useState } from "react";

// export default function FileUpload({ onUpload }: { onUpload: () => void }) {
//   const [fileType, setFileType] = useState("Lab Report");
//   const [fileName, setFileName] = useState("");
//   const [file, setFile] = useState<File | null>(null);

//   const BACKEND_URL = "https://localhost:7251"; // ASP.NET backend

//   const handleSubmit = async () => {
//     if (!file) return alert("Please select a file");

//     const formData = new FormData();
//     formData.append("FileType", fileType);
//     formData.append("FileName", fileName);
//     formData.append("File", file);

//     try {
//       const res = await fetch(`${BACKEND_URL}/api/medical-records`, {
//         method: "POST",
//         body: formData,
//         credentials: "include", // important for session
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         alert(data.message || "Failed to upload file");
//         return;
//       }

//       alert("File uploaded successfully!");

//       // Reset form
//       setFileName("");
//       setFile(null);
//       setFileType("Lab Report");

//       // Notify parent to refresh list
//       onUpload();
//     } catch (err) {
//       console.error(err);
//       alert("Error uploading file");
//     }
//   };

//   // ==========================================================================================

//   //   const res = await fetch("/api/medical-records", {
//   //     method: "POST",
//   //     body: formData,
//   //     credentials: "include"
//   //   });
//   //   const data = await res.json();
//   //   alert(data.message);

//   //   setFileName(""); setFile(null); setFileType("Lab Report");
//   //   onUpload();
//   // };

//   // =============================================================================================

//   return (
//     <div className="bg-white rounded-xl shadow p-6 text-black">
//       {/* Title */}
//       <h2 className="text-center text-blue-700 text-lg font-semibold mb-1">
//         Please Add Your Medical Records
//       </h2>
//       <div className="w-48 h-[2px] bg-blue-700 mx-auto mb-6"></div>

//       {/* Select File Type */}
//       <select
//         className="w-full border border-gray-400 rounded-xl px-4 py-3 mb-4 focus:outline-none"
//         value={fileType}
//         onChange={(e) => setFileType(e.target.value)}
//       >
//         <option value="">Select file type</option>
//         <option>Lab Report</option>
//         <option>Prescription</option>
//         <option>X-Ray</option>
//         <option>Blood Report</option>
//         <option>MRI Scan</option>
//         <option>CT Scan</option>
//       </select>

//       {/* File Name */}
//       <input
//         className="w-full border border-gray-400 rounded-xl px-4 py-3 mb-6 focus:outline-none"
//         placeholder="Enter Name of File . . ."
//         value={fileName}
//         onChange={(e) => setFileName(e.target.value)}
//       />

//       {/* File Select + Name Display */}
//       <div className="flex items-center gap-4">
//         <label className="border border-gray-400 rounded-xl px-6 py-2 cursor-pointer text-center">
//           Select file
//           <input
//             type="file"
//             accept=".pdf,image/*"
//             hidden
//             onChange={(e) => {
//               const selectedFile = e.target.files?.[0] || null;
//               setFile(selectedFile);
//             }}
//           />
//         </label>

//         {/* Display selected file name */}
//         {file && (
//           <span className="text-gray-700">{file.name}</span>
//         )}

//         <button
//           onClick={handleSubmit}
//           className="bg-blue-700 text-white px-8 py-2 rounded-xl"
//         >
//           Submit
//         </button>
//       </div>
//     </div>
//   );
// }


//   // =============================================================================================

//     // <div className="p-4 border rounded shadow-md text-black">
//     //   <h2 className="font-bold mb-4">Upload File</h2>
//     //   <select className="w-full p-2 border rounded mb-2 text-black" value={fileType} onChange={e => setFileType(e.target.value)}>
//     //     <option>Lab Report</option>
//     //     <option>Prescription</option>
//     //     <option>X-Ray</option>
//     //     <option>Blood Report</option>
//     //     <option>MRI Scan</option>
//     //     <option>CT Scan</option>
//     //   </select>
//     //   <input
//     //     className="w-full p-2 border rounded mb-2 text-black"
//     //     placeholder="File Name"
//     //     value={fileName}
//     //     onChange={e => setFileName(e.target.value)}
//     //   />
//     //   <input type="file" accept=".pdf,image/*" onChange={e => setFile(e.target.files?.[0] || null)} className="mb-4" />
//     //   <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={handleSubmit}>Submit</button>
//     // </div>
// //   );
// // }
