"use client";

import { useEffect, useState } from "react";

interface UploadedFile {
  id: number;
  fileType: string;
  fileName: string;
  fileUrl: string;
}

interface UploadedFilesProps {
  refresh: boolean;
  BACKEND_URL: string; // <-- add this
}

export default function UploadedFiles({ refresh, BACKEND_URL }: UploadedFilesProps) {
  const [files, setFiles] = useState<UploadedFile[]>([]);

  const loadFiles = async () => {
    try {
      const res = await fetch(`${BACKEND_URL}/api/medical-records`, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch files");

      const data = await res.json();
      setFiles(data);
    } catch (error) {
      console.error("Error loading files:", error);
    }
  };

  useEffect(() => {
  if (!BACKEND_URL) return; // wait until BACKEND_URL is defined
  loadFiles();
}, [refresh, BACKEND_URL]);

  // useEffect(() => { loadFiles(); }, [refresh,  BACKEND_URL]);

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure?")) return;
    try {
      const res = await fetch(`${BACKEND_URL}/api/medical-records/${id}`, { method: "DELETE", credentials: "include" });
      if (!res.ok) throw new Error("Failed to delete file");

      const data = await res.json();
      alert(data.message);
      loadFiles();
    } catch (error) {
      console.error("Delete error:", error);
      alert("Failed to delete file");
    }
  };

    if (files.length === 0) {
    return (
      <div className="bg-white mt-6 p-4 rounded-lg shadow text-black text-center">
        <p>No files uploaded yet.</p>
      </div>
    );
  }

  return (
    <div className="bg-white mt-6 p-4 rounded-lg  border border-black shadow text-black">
      <h2 className="text-lg font-bold mb-4">Uploaded Files</h2>
      <ul className="space-y-2">
        {files.map((file) => (
          <li key={file.id} className="flex justify-between items-center border rounded p-2">
            <div>
              <span className="font-medium">{file.fileName}</span>{" "}
              <span className="text-gray-500">({file.fileType})</span>
            </div>
            <div className="flex gap-2">
              <a
                href={`${BACKEND_URL}${file.fileUrl}`}
                target="_blank"
                className="text-blue-700 hover:bg-blue-500 hover:text-white px-2 py-1 border rounded"
              >
                View
              </a>
              <button
                onClick={() => handleDelete(file.id)}
                className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-800 cursor-pointer"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

// =============================================================================================


// "use client";

// import { useEffect, useState } from "react";
// import { MedicalFile } from "@/types";


// export default function UploadedFiles({ refresh }: { refresh: boolean }) {
//   const [files, setFiles] = useState<MedicalFile[]>([]);

//   const loadFiles = async () => {
//     const res = await fetch("/api/medical-records", { credentials: "include" });
//     const data = await res.json();
//     setFiles(data);
//   };

//   useEffect(() => { loadFiles(); }, [refresh]);

//   const handleDelete = async (id: number) => {
//     if (!confirm("Are you sure?")) return;
//     const res = await fetch(`/api/medical-records/${id}`, { method: "DELETE", credentials: "include" });
//     const data = await res.json();
//     alert(data.message);
//     loadFiles();
//   };

//   return (
//         <div className="bg-white mt-6 p-4 rounded-lg shadow text-black">
//       {files.length === 0 ? (
//         <p className="text-gray-600 text-sm">
//           By default, this space will be empty. It should only appear when you add files, e.g., lab reports or prescriptions.
//         </p>
//       ) : (
//         <div className="grid md:grid-cols-2 gap-4">
//           {files.map(f => (
//             <div key={f.id} className="border p-2 flex justify-between items-center rounded">
//               <div>
//                 <p className="font-semibold">{f.fileName}</p>
//                 <p className="text-gray-500 text-sm">{f.fileType}</p>
//               </div>
//               <div className="flex gap-2">
//                 <button className="bg-blue-500 text-white px-2 py-1 rounded" onClick={() => window.open(f.fileUrl, "_blank")}>View</button>
//                 <button className="bg-red-500 text-white px-2 py-1 rounded" onClick={() => handleDelete(f.id)}>Delete</button>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }


// =============================================================================================

//     <div className="bg-white mt-6 p-4 rounded-lg shadow text-black">
//   <div className="flex gap-6">
//     {/* Left vertical preview */}
//     <div className="flex flex-col items-center w-40">
//       <div className="border h-32 w-full flex items-center justify-center text-xs rotate-[-90deg]">
//         Preview of uploaded file
//       </div>
//       <button className="bg-yellow-400 w-full mt-2 py-1 rounded">View</button>
//       <button className="bg-blue-700 text-white w-full mt-2 py-1 rounded">
//         Delete
//       </button>
//     </div>

//     {/* Right content */}
//     <div className="flex-1 text-gray-600 text-sm flex items-center">
//       {files.length === 0 && (
//         <p>
//           By default, this space will be empty. It should only appear when I add
//           files. For example – lab reports, second file – medical prescription.
//         </p>
//       )}
//     </div>
//   </div>
// </div>

    // <div className="p-4 mt-4 border rounded shadow-md text-black">
    //   <h2 className="font-bold mb-4">Uploaded Files</h2>
    //   <div className="grid md:grid-cols-2 gap-4">
    //     {files.map(f => (
    //       <div key={f.id} className="border p-2 flex justify-between items-center rounded">
    //         <div>
    //           <p className="font-semibold">{f.fileName}</p>
    //           <p className="text-gray-500 text-sm">{f.fileType}</p>
    //         </div>
    //         <div className="flex gap-2">
    //           <button className="bg-blue-500 text-white px-2 py-1 rounded" onClick={() => window.open(f.fileUrl, "_blank")}>View</button>
    //           <button className="bg-red-500 text-white px-2 py-1 rounded" onClick={() => handleDelete(f.id)}>Delete</button>
    //         </div>
    //       </div>
    //     ))}
    //   </div>
    // </div>
//   );
// }
