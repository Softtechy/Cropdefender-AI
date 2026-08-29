import React from 'react';

const teamMembers = [
  {
    name: 'Himanshu',
    role: 'Machine & Deep Learning | UI & UX Designer | Web Developer',
    image: '/images/Himanshu_image.jpg',
    social: {
      linkedin: '#',
      twitter: '#',
      facebook: '#'
    }
  },
  {
    name: 'Ankita Yadav',
    role: 'Machine Learning & Web Designer',
    image: '/images/ankita-new.png',
    social: {
      linkedin: '#',
      twitter: '#',
      facebook: '#'
    }
  },
  {
    name: 'Dr. Prakash Singh',
    role: 'AI & ML Expert | HOD CSE Department',
    image: '/images/Prakash.JPG',
    social: {
      linkedin: '#',
      twitter: '#',
      facebook: '#'
    }
  }
];

export default function TeamSection() {
  return (
    <section className="team" id="team">
      <h2 className="heading">Our <span>Team</span></h2>

      <div className="box-container">
        {teamMembers.map((member, index) => (
          <div className="box" key={index}>
            <div className="avatar-wrapper">
              <img src={member.image} alt={member.name} onError={(e) => { e.target.src = '/images/Saket.jpg'; }} />
            </div>
            <div className="info">
              <h3>{member.name}</h3>
              <p>{member.role}</p>
              <div className="share">
                <a href={member.social.facebook} aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
                <a href={member.social.twitter} aria-label="Twitter"><i className="fab fa-twitter"></i></a>
                <a href={member.social.linkedin} aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
