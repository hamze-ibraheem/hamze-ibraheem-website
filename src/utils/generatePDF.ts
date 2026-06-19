import { jsPDF } from 'jspdf';

export const generateCV = () => {
  const doc = new jsPDF();
  
  let yPos = 20;
  const lineHeight = 7;
  const margin = 20;
  const pageWidth = doc.internal.pageSize.width;
  
  // Title
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text("HAMZA IBRAHIM", margin, yPos);
  
  yPos += 15;
  
  // Contact Info
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text("Address: Amman - Jordan -Abu Nusayr - Muhammad Al Qurtuby", margin, yPos);
  yPos += lineHeight;
  doc.text("E-mail: hamza.sarsour@icloud.com", margin, yPos);
  yPos += lineHeight;
  doc.text("Phone: +962780691315", margin, yPos);
  yPos += lineHeight;
  doc.text("Linkedin: linkedin.com/in/hamza-ibrahim-8380144a", margin, yPos);
  
  yPos += 15;
  
  // Summary
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("Summary", margin, yPos);
  yPos += 8;
  
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  const summaryLines = doc.splitTextToSize(
    "A highly organized and hardworking individual making use of his interpersonal skills to achieve the company's goals that focuses on building mobile applications that suit the organization needs and are also eye friendly to consumers. Having great experience in development and designing mobile applications. More interested to serve in remote work to different companies all around the world especially in the UK, USA and Canada.",
    pageWidth - (margin * 2)
  );
  doc.text(summaryLines, margin, yPos);
  yPos += (summaryLines.length * lineHeight) + 10;
  
  // Experience
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("Experience", margin, yPos);
  yPos += 8;
  
  const experiences = [
    { title: "Senior Mobile Developer", company: "Nextwo Co.", date: "Nov 2022 - May 2026 (3 year 6 months)" },
    { title: "Quality Control / Web Developer", company: "Eivan's Photo and Video", date: "Mar 2022 - Aug 2023 (1 year 6 months)" },
    { title: "Senior Mobile Developer", company: "Nextwo Co.", date: "Jun 2021 - Sep 2021 (4 months)" },
    { title: "Android Developer", company: "AWM for Creativity", date: "May 2020 - Jan 2021 (9 months)" },
    { title: "Android Developer", company: "Competitive intelligence", date: "Jul 2018 - Feb 2019 (8 months)" },
    { title: "Android Developer", company: "Exso", date: "Jan 2016 - Aug 2016 (8 months)" },
    { title: "Android Developer", company: "Control Call", date: "Jan 2015 - Jul 2015 (7 months)" },
  ];
  
  experiences.forEach(exp => {
    // Check if we need a new page
    if (yPos > 270) {
      doc.addPage();
      yPos = 20;
    }
    
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text(exp.title, margin, yPos);
    yPos += 5;
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text(exp.company, margin, yPos);
    yPos += 5;
    
    doc.setFont("helvetica", "italic");
    doc.setTextColor(100, 100, 100);
    doc.text(exp.date, margin, yPos);
    doc.setTextColor(0, 0, 0);
    
    yPos += 10;
  });
  
  // Save position, check pages
  if (yPos > 240) {
    doc.addPage();
    yPos = 20;
  }
  
  // Education
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("Education", margin, yPos);
  yPos += 8;
  
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text("University of Jordan", margin, yPos);
  yPos += 5;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text("Bachelor's Degree, computer information systems (CIS)", margin, yPos);
  yPos += 5;
  doc.setFont("helvetica", "italic");
  doc.setTextColor(100, 100, 100);
  doc.text("2004 - 2011", margin, yPos);
  doc.setTextColor(0, 0, 0);
  yPos += 12;
  
  // Technical Skills
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("Technical Skills", margin, yPos);
  yPos += 8;
  
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  
  const skills1 = [
    "Dart", "Flutter Cross-platform Development", "Mobile Applications",
    "Android Development", "iOS Development", "Creative Writing", "A+", "SQL"
  ];
  const skills2 = [
    "SOLID Principles", "Problem Solving", "Technical leadership", 
    "Applications administration", "SDLC documentation", "Technical design"
  ];
  
  let startY = yPos;
  skills1.forEach(skill => {
    doc.text(`• ${skill}`, margin, startY);
    startY += 6;
  });
  
  let startY2 = yPos;
  skills2.forEach(skill => {
    doc.text(`• ${skill}`, margin + 80, startY2);
    startY2 += 6;
  });
  
  yPos = Math.max(startY, startY2) + 10;
  
  if (yPos > 240) {
    doc.addPage();
    yPos = 20;
  }
  
  // Certifications
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("Certifications", margin, yPos);
  yPos += 8;
  
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  
  const certs = [
    "Android Level 1 - Pioneers Academy",
    "ASP.NET - University of Jordan",
    "Enterprise Java Beans - University of Jordan",
    "MCITP - Pioneers Academy",
    "CCNA - Pioneers Academy",
    "A+ - Pioneers Academy",
    "ICDL - Pioneers Academy",
    "Macromedia Flash - University of Jordan",
    "3D Max - University of Jordan",
    "Android Development Track - Udacity",
    "Full Stack Development Track - Udacity",
    "Certificate of Completion - SEO - Udemy",
    "Certificate of Completion - Basic Scrum, Agile and Project Delivery - Udemy",
    "Certificate of Completion - Digital Marketing Foundation - Udemy",
    "Certificate of Completion - Java Design Patterns and Architecture - Udemy",
    "CompTIA A+ - Pioneers Academy",
    "TOEFL ITP - Amideast",
    "Introduction to cloud computing - Udemy",
    "Pro Android: Modern Android Architectures - MVVM MVP MVC - Udemy",
    "Jira Complete from Scratch to Expert - Udemy",
    "Architect Android apps with MVP, Dagger, Retrofit & RxJava - Udemy",
    "Modern Android app using Java, MVVM, Dagger2, RxJava &more - Udemy",
    "Building Adaptive Android Apps with Fragments - LinkedIn",
    "Android 11: First Look for Developers - LinkedIn",
    "Android Development: Understanding Intents - LinkedIn",
    "Kotlin Essential Training - LinkedIn",
    "Creating Your First Android App with Kotlin - LinkedIn",
    "Android Studio Essential Training 2020 - LinkedIn",
    "Android Development Essential Training: Your First App with Kotlin - LinkedIn",
    "Android Development Essential Training: The User Interface with Kotlin",
    "Android Development Essential Training: App Architecture with Kotlin - Linkedin",
    "Modern Android app using kotlin, MVVM, Dagger2, RxJava &more - Udemy",
    "iOS App Development: Essential Courses - LinkedIn",
    "The Ultimate Hands-On Flutter & MVVM - Build Real Projects - Udemy",
    "Java (Basic) - HackerRank",
    "Clean Code - Udemy",
    "Flutter BLoC- From Zero to Hero Complete Course - Udemy",
    "Flutter REST API Crash Course: Build a Coronavirus App - Udemy",
    "Flutter & Dart - The Complete Guide [2022 Edition] - Udemy",
    "Enhancing the Android application experience - Pluralsight",
    "Flutter Clean Architecture [2022] [Flutter 3] (In Arabic) - Udemy",
    "Learn GetX Flutter & Firebase - Build Android & iOS Apps - Udemy",
    "Dropshipping with Aliexpress: Build and Launch your Store! - Udemy",
  ];
  
  certs.forEach((cert, i) => {
    if (yPos > 280) {
      doc.addPage();
      yPos = 20;
    }
    const text = `${i + 1}. ${cert}`;
    const clines = doc.splitTextToSize(text, pageWidth - (margin * 2));
    doc.text(clines, margin, yPos);
    yPos += clines.length * 5;
  });
  
  doc.save("Hamza_Ibrahim_CV.pdf");
};
