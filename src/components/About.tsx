const About = () => {
  return (
    <section id="about">
      <h1>Student Portfolio</h1>
      {/* Palitan ang src ng totoong image path mo o URL */}
      <img src="https://www.facebook.com/Angelyouiiii" alt=" My Profile" className="profile-img"/>
      <h2>About Me</h2>
      <p> I'm <strong> Begasa, Glory Ann </strong> I'm third year college right now I'm taking of bachelor of science in information technology.in OMSC Mamburao campus.</p>
      
      <h3>Interests & Goals</h3>
      <ul>
        <li><strong>Accomplishment:</strong>  
Biggest Accomplishment
My biggest accomplishment is surviving college despite all the challenges and difficulties I faced. It helped me become more responsible, disciplined, and stronger as a student.  </li>
        <li><strong>Area of Interest:</strong> Web Development, AI, at Mobile Apps.</li>
      </ul>
    </section>
  );
};

export default About;