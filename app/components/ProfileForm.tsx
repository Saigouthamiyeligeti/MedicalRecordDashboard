"use client";

import { useEffect, useState, ChangeEvent } from "react";

interface ProfileFormProps {
  BACKEND_URL: string;
}

export default function ProfileForm({ BACKEND_URL }: ProfileFormProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [gender, setGender] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [profileImageUrl, setProfileImageUrl] = useState("");
  const [profileImageFile, setProfileImageFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(true);

  // Fetch profile on mount
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch(`${BACKEND_URL}/api/user/profile`, {
          credentials: "include",
        });

        if (!res.ok) throw new Error("Failed to fetch profile");

        const data = await res.json();
        setFullName(data.fullName);
        setEmail(data.email);
        setGender(data.gender || "");
        setPhoneNumber(data.phoneNumber || "");
        setProfileImageUrl(data.profileImageUrl || "");
      } catch (error) {
        console.error("Error fetching profile:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [BACKEND_URL]);

  //  useEffect(()=>{
  //   localStorage.setItem("fullName",fullName)
    
  // },[]);
  const Name=localStorage.setItem("fullName",fullName)
  console.log(fullName);

  // Handle image file selection
  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setProfileImageFile(e.target.files[0]);
      // Preview the image immediately
      setProfileImageUrl(URL.createObjectURL(e.target.files[0]));
    }
  };

  // Save profile changes
  const handleSave = async () => {
    const formData = new FormData();
    formData.append("FullName", fullName);
    formData.append("Email", email);
    formData.append("Gender", gender);
    formData.append("PhoneNumber", phoneNumber);
    if (profileImageFile) formData.append("ProfileImage", profileImageFile);

    try {
      const res = await fetch(`${BACKEND_URL}/api/user/profile`, {
        method: "POST",
        body: formData,
        credentials: "include",
      });

      if (!res.ok) {
        const text = await res.text(); // handle non-JSON error
        throw new Error(text);
      }

      const data = await res.json();
      alert("Profile updated successfully");

      // If backend returned new image URL, update it
      if (data.ProfileImageUrl) {
        setProfileImageUrl(`${BACKEND_URL}${data.ProfileImageUrl}`);
      }
    } catch (error: any) {
      console.error("Error saving profile:", error);
      alert(error.message || "Failed to save profile");
    }
  };

  if (loading) return <p className="p-6 text-center">Loading profile...</p>;

return (

<div className="bg-blue-100 rounded-xl border border-black shadow p-6 text-black">
  <h2 className="text-center text-blue-700 text-lg font-semibold mb-1">
    Your Profile
  </h2>
  <div className="w-48 h-[2px] bg-blue-700 mx-auto mb-6"></div>

  {/* Main content: image on left, form on right */}
  <div className="flex flex-col md:flex-row gap-6 ">
    {/* Left: Profile Image */}
    <div className="flex flex-col items-center md:w-1/3">
      <img
        src={
          profileImageFile
            ? URL.createObjectURL(profileImageFile)
            : profileImageUrl
            ? `${BACKEND_URL}${profileImageUrl}`
            : "/avatar.png"
        }
        alt="Profile"
        className="w-42 h-42 rounded-full border mb-2"
      />
      <label className="cursor-pointer text-base text-blue-700 hover:text-fuchsia-800 ">
        Change Image
        <input
          type="file"
          hidden
          accept="image/*"
          onChange={handleImageChange}
        />
      </label>
    </div>

    {/* Right: Profile Details */}
    <div className="flex-1 flex flex-col gap-4">

      {/* Full Name */}
      <input
        type="text"
        placeholder="Full Name"
        className="w-full border border-gray-400 rounded-xl px-4 py-3 focus:outline-none"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        />

      {/* Email */}
      <input
        type="email"
        placeholder="Email"
        className="w-full border border-gray-400 rounded-xl px-4 py-3 focus:outline-none"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      {/* Gender */}
      <select
        className="w-full border border-gray-400 rounded-xl px-4 py-3 focus:outline-none"
        value={gender}
        onChange={(e) => setGender(e.target.value)}
      >
        <option value="">Select Gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
      </select>

      {/* Phone Number */}
      <input
        type="text"
        maxLength={10}
        placeholder="Phone Number"
        className="w-full border border-gray-400 rounded-xl px-4 py-3 focus:outline-none"
        value={phoneNumber}
        onChange={(e) => setPhoneNumber(e.target.value)}
      />

      {/* Save Button */}
      <button
        className="w-full bg-blue-800 text-white py-2 rounded-xl mt-2 hover:bg-fuchsia-950 cursor-pointer"
        onClick={handleSave}
      >
        Save
      </button>
    </div>
  </div>
</div>
  );
}


// ==========================================================================================================================


// "use client";

// import { useState, useEffect } from "react";
// import { useRouter } from "next/navigation";

// interface ProfileFormProps {
//   BACKEND_URL: string;
// }

// export default function ProfileForm({ BACKEND_URL }: ProfileFormProps) {
//   const [fullName, setFullName] = useState("");
//   const [email, setEmail] = useState("");
//   const [gender, setGender] = useState("");
//   const [phoneNumber, setPhoneNumber] = useState("");
//   const [profileImage, setProfileImage] = useState<File | null>(null);
//   const [profileImageUrl, setProfileImageUrl] = useState("");
//   const router = useRouter(); // ✅ Correct, TypeScript infers the type automatically

//   // Fetch user profile on load
//   useEffect(() => {
//     const fetchProfile = async () => {
//       try {
//         const res = await fetch(`${BACKEND_URL}/api/user/profile`, {
//           credentials: "include",
//         });

//          // If response is not OK, read it as text and throw
//         if (!res.ok) {
//           const text = await res.text(); // <-- handle plain text like "Please login"
//           throw new Error(text);
//         }

//         const data = await res.json();
//         // setFullName(data.fullName);
//         setEmail(data.email);
//         setGender(data.gender || "");
//         setPhoneNumber(data.phoneNumber || "");
//         setProfileImageUrl(data.profileImageUrl || "");
//       } catch (error: any) {
//         console.error("Error fetching profile:", error.message);
//         alert(`Failed to fetch profile: ${error.message}`);
//       if (error.message.includes("Please login")) 
//         router.push("/login"); // redirect to login if unauthorized
//       }
//     };

//     fetchProfile();
//   }, [BACKEND_URL, router]);

//   // Save profile
//   const handleSave = async () => {
//     const formData = new FormData();
//     // formData.append("FullName", fullName);
//     // formData.append("Email", email);
//     formData.append("Gender", gender);
//     formData.append("PhoneNumber", phoneNumber);
//     if (profileImage) formData.append("ProfileImage", profileImage);

//     try {
//       const res = await fetch(`${BACKEND_URL}/api/user/profile`, {
//         method: "POST",
//         body: formData,
//         credentials: "include",
//       });

//       const data = await res.json();
//       alert(data.message);
//       if (data.ProfileImageUrl) setProfileImageUrl(data.ProfileImageUrl);
//     } catch (error) {
//       console.error("Error updating profile:", error);
//       alert("Failed to update profile");
//     }
//   };

//   return (
//     <div className="bg-blue-100 rounded-xl p-6 shadow text-black relative">
//       {/* File ID */}
//       <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded text-sm font-semibold">
//         FH54J7GCV76B
//       </div>

//       <div className="flex gap-6 items-center">
//         {/* Profile Image */}
//         <div className="flex flex-col items-center">
//           <img
//             src={
//               profileImage
//                 ? URL.createObjectURL(profileImage)
//                 : profileImageUrl || "/default-user.png"
//             }
//             className="w-28 h-28 rounded-full border-4 border-white object-cover"
//           />
//           <label className="text-sm text-gray-700 mt-2 cursor-pointer">
//             Change
//             <input
//               type="file"
//               accept="image/*"
//               hidden
//               onChange={(e) => setProfileImage(e.target.files?.[0] || null)}
//             />
//           </label>
//         </div>

//         {/* Profile Details */}
//         <div className="flex-1">
//           <h2 className="text-2xl font-bold text-blue-700 mb-4">
//             {fullName || "User"}
//           </h2>

//           {/* Full Name
//           <div className="flex items-center gap-2 mb-2">
//             <label className="w-20 font-medium">Name:</label>
//             <input
//               type="text"
//               className="border px-3 py-1 rounded w-64"
//               value={fullName}
//               onChange={(e) => setFullName(e.target.value)}
//             />
//           </div> */}

//           {/* Email */}
//           <div className="flex items-center gap-2 mb-2">
//             <label className="w-20 font-medium">Email:</label>
//             <input
//               type="email"
//               className="border px-3 py-1 rounded w-64"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//             />
//           </div>

//           {/* Phone */}
//           <div className="flex items-center gap-2 mb-2">
//             <label className="w-20 font-medium">Phone:</label>
//             <input
//               type="text"
//               maxLength={10}
//               className="border px-3 py-1 rounded w-64"
//               value={phoneNumber}
//               onChange={(e) => {
//                 const digits = e.target.value.replace(/\D/g, "");
//                 setPhoneNumber(digits);
//               }}
//             />
//           </div>

//           {/* Gender */}
//           <div className="flex items-center gap-4 mt-2">
//             <span className="font-medium">Gender:</span>

//             <label className="flex items-center gap-1">
//               <input
//                 type="radio"
//                 checked={gender === "Male"}
//                 onChange={() => setGender("Male")}
//               />
//               Male
//             </label>

//             <label className="flex items-center gap-1">
//               <input
//                 type="radio"
//                 checked={gender === "Female"}
//                 onChange={() => setGender("Female")}
//               />
//               Female
//             </label>
//           </div>
//         </div>
//       </div>

//       {/* Save Button */}
//       <div className="flex justify-end mt-6">
//         <button
//           onClick={handleSave}
//           className="bg-yellow-400 px-8 py-2 rounded font-semibold shadow cursor-pointer"
//         >
//           Save
//         </button>
//       </div>
//     </div>
//   );
// }



// ==========================================================================================================================



// "use client";
// import { useEffect, useState } from "react";
// import { UserProfile } from "@/types";

// export default function ProfileForm() {
//   const [profile, setProfile] = useState<UserProfile>({
//     fullName: "",
//     email: "",
//     gender: "",
//     phoneNumber: "",
//     profileImageUrl: ""
//   });
//   const [imageFile, setImageFile] = useState<File | null>(null);
//   const [previewUrl, setPreviewUrl] = useState<string>("");

//   // Fetch user profile on load
//   const fetchProfile = async () => {
//     try {
//       const res = await fetch("/api/user/profile", { credentials: "include" });
//       if (!res.ok) {
//         const err = await res.text();
//         alert("Error fetching profile: " + err);
//         return;
//       }
//       const data = await res.json();
//       setProfile(data);
//       setPreviewUrl(data.profileImageUrl || "/default-user.png");
//     } catch (error) {
//       console.error(error);
//       alert("Failed to load profile");
//     }
//   };

//   useEffect(() => { fetchProfile(); }, []);

//   // Handle Save
//   const handleSave = async () => {
//     try {
//       const formData = new FormData();
//       formData.append("FullName", profile.fullName || "");
//       formData.append("Email", profile.email || "");
//       formData.append("Gender", profile.gender || "");
//       formData.append("PhoneNumber", profile.phoneNumber || "");
//       if (imageFile) formData.append("ProfileImage", imageFile);

//       const res = await fetch("/api/user/profile", {
//         method: "POST",
//         body: formData,
//         credentials: "include",
//       });

//       if (!res.ok) {
//         const err = await res.text();
//         alert("Error: " + err);
//         return;
//       }

//       const data = await res.json();
//       alert(data.message || "Profile saved successfully!");
//       if (data.ProfileImageUrl) {
//         setProfile({ ...profile, profileImageUrl: data.ProfileImageUrl });
//         setPreviewUrl(data.ProfileImageUrl);
//       }
//       setImageFile(null); // clear selected file
//     } catch (error) {
//       console.error(error);
//       alert("Something went wrong while saving profile.");
//     }
//   };

//   return (
//     <div className="bg-blue-100 rounded-xl p-6 shadow text-black relative">
//       {/* File ID */}
//       <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded text-sm font-semibold">
//         FH54J7GCV76B
//       </div>

//       <div className="flex gap-6 items-center">
//         {/* Profile Image */}
//         <div className="flex flex-col items-center">
//           <img
//             src={previewUrl || "/default-user.png"}
//             className="w-28 h-28 rounded-full border-4 border-white object-cover"
//           />
//           <label className="text-sm text-gray-700 mt-2 cursor-pointer">
//             Change
//             <input
//               type="file"
//               accept="image/*"
//               hidden
//               onChange={(e) => {
//                 const file = e.target.files?.[0] || null;
//                 setImageFile(file);
//                 if (file) setPreviewUrl(URL.createObjectURL(file));
//               }}
//             />
//           </label>
//         </div>

//         {/* Profile Details */}
//         <div className="flex-1">
//           <h2 className="text-2xl font-bold text-blue-700 mb-4">
//             {profile.fullName || "User Name"}
//           </h2>

//           {/* Full Name
//           <div className="flex items-center gap-2 mb-2">
//             <label className="w-20 font-medium">Full Name:</label>
//             <input
//               type="text"
//               className="border px-3 py-1 rounded w-64"
//               value={profile.fullName || ""}
//               onChange={(e) =>
//                 setProfile({ ...profile, fullName: e.target.value })
//               }
//             />
//           </div> */}

//           {/* Email */}
//           <div className="flex items-center gap-2 mb-2">
//             <label className="w-20 font-medium">Email:</label>
//             <input
//               type="email"
//               className="border px-3 py-1 rounded w-64"
//               value={profile.email || ""}
//               onChange={(e) =>
//                 setProfile({ ...profile, email: e.target.value })
//               }
//             />
//           </div>

//           {/* Phone */}
//           <div className="flex items-center gap-2 mb-2">
//             <label className="w-20 font-medium">Phone:</label>
//             <input
//               type="text"
//               maxLength={10}
//               className="border px-3 py-1 rounded w-64"
//               value={profile.phoneNumber || ""}
//               onChange={(e) => {
//                 const digits = e.target.value.replace(/\D/g, "");
//                 setProfile({ ...profile, phoneNumber: digits });
//               }}
//             />
//           </div>

//           {/* Gender */}
//           <div className="flex items-center gap-4 mt-2">
//             <span className="font-medium">Gender:</span>

//             <label className="flex items-center gap-1">
//               <input
//                 type="radio"
//                 checked={profile.gender === "Male"}
//                 onChange={() =>
//                   setProfile({ ...profile, gender: "Male" })
//                 }
//               />
//               Male
//             </label>

//             <label className="flex items-center gap-1">
//               <input
//                 type="radio"
//                 checked={profile.gender === "Female"}
//                 onChange={() =>
//                   setProfile({ ...profile, gender: "Female" })
//                 }
//               />
//               Female
//             </label>
//           </div>
//         </div>
//       </div>

//       {/* Save Button */}
//       <div className="flex justify-end mt-6">
//         <button
//           onClick={handleSave}
//           className="bg-yellow-400 px-8 py-2 rounded font-semibold shadow"
//         >
//           Save
//         </button>
//       </div>
//     </div>
//   );
// }



