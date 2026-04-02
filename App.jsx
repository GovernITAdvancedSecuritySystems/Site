import { motion } from "framer-motion";
import { useState } from "react";

export default function App() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div>

      {/* HERO */}
      <section className="h-screen flex flex-col justify-center items-center text-center px-6">
        <motion.h1 initial={{ opacity: 0, y: 80 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}
          style={{ fontSize: "64px", fontWeight: "bold" }}>
          The Operating System for Global Security
        </motion.h1>

        <p style={{ marginTop: 20, color: "#aaa", maxWidth: 700 }}>
          GovernIT unifies governance, identity and AI-driven risk into one platform.
        </p>

        <div style={{ marginTop: 30, display: "flex", gap: 10 }}>
          <button style={{ padding: 12, background: "white", color: "black", borderRadius: 10 }}>
            Enter Platform
          </button>

          <button onClick={()=>setShowForm(true)} style={{ padding: 12, border: "1px solid white", borderRadius: 10 }}>
            Request Investor Deck
          </button>
        </div>
      </section>

      {/* INVESTOR FORM */}
      {showForm && (
        <section style={{ padding: 40, textAlign:"center" }}>
          <h2>Investor Request</h2>

          <form action="https://formsubmit.co/cauesoto@gmail.com" method="POST" style={{ maxWidth:400, margin:"20px auto" }}>
            <input name="name" placeholder="Name" required style={{ width:"100%", padding:10, margin:5 }} />
            <input name="email" type="email" placeholder="Email" required style={{ width:"100%", padding:10, margin:5 }} />
            <input name="company" placeholder="Company" style={{ width:"100%", padding:10, margin:5 }} />
            <textarea name="message" placeholder="Message" style={{ width:"100%", padding:10, margin:5 }} />

            <input type="hidden" name="_captcha" value="false"/>
            <input type="hidden" name="_subject" value="GovernIT Investor Lead"/>

            <button type="submit" style={{ padding:12, background:"white", color:"black", marginTop:10 }}>
              Submit
            </button>
          </form>
        </section>
      )}

    </div>
  );
}
