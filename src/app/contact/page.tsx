 "use client";

 import { Header } from "../components/Header";
 import { profile } from "@/data/resume";

 export default function ContactPage() {
   return (
     <>
       <Header />

       <main className="page">
         <section className="hero">
           <div className="hero-image">
             <img src="/profile.jpg" alt="Lingamgari Srujana portrait" />
           </div>

           <div className="hero-content">
             <div className="hero-heading-row">
               <h1>Contact</h1>
               <div className="hero-line" aria-hidden="true"></div>
             </div>

             <p className="hero-subtext">
               Interested in collaborating, discussing ideas, or learning more
               about my work? Feel free to reach out anytime.
             </p>

             <div className="hero-actions">
               <a href={`mailto:${profile.email}`} className="btn-primary" type="button">
                 Email Me
               </a>
               <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-ghost" type="button">
                 <span className="play-circle">▶</span>
                 <span>Let&apos;s Connect</span>
               </a>
             </div>

             <div className="hero-page-indicator">
               Page | <span>04</span>
             </div>
           </div>
         </section>
       </main>
     </>
   );
 }

