 "use client";

 import { Header } from "../components/Header";

 export default function AboutPage() {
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
               <h1>About Me</h1>
               <div className="hero-line" aria-hidden="true"></div>
             </div>

             <p className="hero-subtext">
               I&apos;m an aspiring software engineer who enjoys building
               polished, user‑friendly experiences while diving deep into Java,
               data structures, and AI‑driven solutions.
             </p>

             <div className="hero-actions">
               <button className="btn-primary" type="button">
                 View Resume
               </button>
               <button className="btn-ghost" type="button">
                 <span className="play-circle">▶</span>
                 <span>Know My Story</span>
               </button>
             </div>

             <div className="hero-page-indicator">
               Page | <span>03</span>
             </div>
           </div>
         </section>
       </main>
     </>
   );
 }

