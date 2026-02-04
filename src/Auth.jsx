'use client';


// import React, { useState } from "react";
// import "./Auth.css";

// export default function Auth() {
//   const [isSignup, setIsSignup] = useState(false);
//   const [form, setForm] = useState({
//     username: "",
//     email: "",
//     password: ""
//   });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//   e.preventDefault();

//   const url = isSignup
//     ? "https://dev341395.service-now.com/api/1843863/auth_api/signup"
//     : "https://dev341395.service-now.com/api/1843863/login_api/login";

//   // 🔑 IMPORTANT: auth changes based on mode
//   const authHeader = isSignup
//   ? "Basic " + btoa("admin:+Z9IVo4/pbwB")
//   : "Basic " + btoa(form.username + ":" + form.password);


//   try {
//     const res = await fetch(url, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         "Accept": "application/json",
//         "Authorization": authHeader
//       },
//       body: isSignup ? JSON.stringify(form) : "{}"
//     });

//     if (!res.ok) {
//       alert("Invalid credentials ❌");
//       return;
//     }

//     const data = await res.json();

//     if (isSignup) {
//       alert(data.result.message);
//     } else {
//       alert("Login successful 🎉");
//     }
//   } catch (err) {
//     alert("Request failed");
//   }
// };


//   return (
//     <div className="auth-container">
//       <div className="auth-box">
//         <h2>{isSignup ? "Signup" : "Login"}</h2>

//         <form onSubmit={handleSubmit}>
//           <input
//             type="text"
//             name="username"
//             placeholder="Username"
//             onChange={handleChange}
//             required
//           />

//           {isSignup && (
//             <input
//               type="email"
//               name="email"
//               placeholder="Email"
//               onChange={handleChange}
//               required
//             />
//           )}

//           <input
//             type="password"
//             name="password"
//             placeholder="Password"
//             onChange={handleChange}
//             required
//           />

//           <button type="submit">
//             {isSignup ? "Signup" : "Login"}
//           </button>
//         </form>

//         <p onClick={() => setIsSignup(!isSignup)}>
//           {isSignup
//             ? "Already have an account? Login"
//             : "New user? Signup"}
//         </p>
//       </div>
//     </div>
//   );
// }
import React, { useState } from "react";
import "./Auth.css";

export default function Auth() {
  const [isSignup, setIsSignup] = useState(false);
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const url = isSignup
      ? "https://dev341395.service-now.com/api/1843863/auth_api/signup"
      : "https://dev341395.service-now.com/api/1843863/auth_api/login";

    // For Login, we send credentials in the Body, so we use a generic 
    // Auth header or unauthenticated access if the Scripted REST API allows it.
    // Note: In your script, you handle auth manually, so 'Requires Authentication' 
    // should be UNCHECKED on the ServiceNow Resource setting.
    const authHeader = "Basic " + btoa("admin:+Z9IVo4/pbwB"); 

    const payload = isSignup 
      ? { username: form.username, email: form.email, password: form.password }
      : { username: form.username, password: form.password };

    console.log("[v0] Request URL:", url);
    console.log("[v0] Request Payload:", payload);

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
          "Authorization": authHeader
        },
        body: JSON.stringify(payload) 
      });

      const data = await res.json();

      if (!res.ok) {
        // This will now catch the 401 'Invalid credentials' from your script
        alert(data.result?.message || "Action failed ❌");
        return;
      }

      if (isSignup) {
        alert(data.result.message);
      } else {
        alert("Login successful 🎉");
        console.log("User Data:", data.result.user);
      }
    } catch (err) {
      alert("Request failed: " + err.message);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>{isSignup ? "Signup" : "Login"}</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Username"
            onChange={handleChange}
            required
          />
          {isSignup && (
            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={handleChange}
              required
            />
          )}
          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            required
          />
          <button type="submit">
            {isSignup ? "Signup" : "Login"}
          </button>
        </form>
        <p style={{cursor: 'pointer', color: 'blue'}} onClick={() => setIsSignup(!isSignup)}>
          {isSignup ? "Already have an account? Login" : "New user? Signup"}
        </p>
      </div>
    </div>
  );
}
