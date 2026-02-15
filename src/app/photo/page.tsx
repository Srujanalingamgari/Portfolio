 "use client";

 import { Header } from "../components/Header";

 export default function PhotoPage() {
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
               <h1>Photo Gallery</h1>
               <div className="hero-line" aria-hidden="true"></div>
             </div>

             <p className="hero-subtext">
               A visual glimpse into my journey, projects, and moments that
               inspire my creativity and problem‑solving mindset.
             </p>

             <div className="hero-actions">
               <button className="btn-primary" type="button">
                 View Highlights
               </button>
               <button className="btn-ghost" type="button">
                 <span className="play-circle">▶</span>
                 <span>Slideshow</span>
               </button>
             </div>

             <div className="hero-page-indicator">
               Page | <span>02</span>
             </div>
           </div>
         </section>
       </main>
     </>
   );
 }

