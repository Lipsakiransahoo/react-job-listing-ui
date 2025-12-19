
import React from 'react'
import Card from './component/Card'


const App = () => {
    const jobs = [
  {
    id: 1,
    company: "Amazon",
    logo: "https://1000logos.net/wp-content/uploads/2016/10/Amazon-logo-meaning.jpg",
    datePosted: "5 days ago",
    position: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$40/hr",
    location: "Bangalore, India"
  },
  {
    id: 2,
    company: "Google",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/1200px-Google_%22G%22_logo.svg.png",
    datePosted: "1 week ago",
    position: "Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$70/hr",
    location: "Hyderabad, India"
  },
  {
    id: 3,
    company: "Microsoft",
    logo: "https://static.vecteezy.com/system/resources/previews/027/127/473/non_2x/microsoft-logo-microsoft-icon-transparent-free-png.png",
    datePosted: "3 days ago",
    position: "UI Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$35/hr",
    location: "Pune, India"
  },
  {
    id: 4,
    company: "Meta",
    logo: "https://img.freepik.com/premium-vector/meta-company-logo_265339-667.jpg?semt=ais_hybrid&w=740&q=80",
    datePosted: "10 days ago",
    position: "React Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$65/hr",
    location: "Mumbai, India"
  },
  {
    id: 5,
    company: "Netflix",
    logo: "https://images.ctfassets.net/y2ske730sjqp/5QQ9SVIdc1tmkqrtFnG9U1/de758bba0f65dcc1c6bc1f31f161003d/BrandAssets_Logos_02-NSymbol.jpg?w=940",
    datePosted: "2 weeks ago",
    position: "Web Engineer",
    tag1: "Remote",
    tag2: "Senior Level",
    pay: "$80/hr",
    location: "Remote, India"
  },
  {
    id: 6,
    company: "Apple",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCvh-j7HsTHJ8ZckknAoiZMx9VcFmsFkv72g&s",
    datePosted: "4 days ago",
    position: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$60/hr",
    location: "Bangalore, India"
  },
  {
    id: 7,
    company: "Uber",
    logo: "https://thumbs.dreamstime.com/z/web-183282931.jpg",
    datePosted: "6 days ago",
    position: "JavaScript Developer",
    tag1: "Contract",
    tag2: "Junior Level",
    pay: "$45/hr",
    location: "Delhi, India"
  },
  {
    id: 8,
    company: "Flipkart",
    logo: "https://i.pinimg.com/736x/aa/70/8d/aa708d1f97a04f6f5a208213f89e1e67.jpg",
    datePosted: "8 days ago",
    position: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$30/hr",
    location: "Bangalore, India"
  },
  {
    id: 9,
    company: "Infosys",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Infosys_logo.svg/1280px-Infosys_logo.svg.png",
    datePosted: "12 days ago",
    position: "Web Developer",
    tag1: "Full Time",
    tag2: "Fresher",
    pay: "$20/hr",
    location: "Chennai, India"
  },
  {
    id: 10,
    company: "TCS",
    logo: "https://upload.wikimedia.org/wikipedia/commons/f/f8/TCS_Logo_%28cropped%29.jpg",
    datePosted: "1 day ago",
    position: "UI Developer",
    tag1: "Full Time",
    tag2: "Fresher",
    pay: "$18/hr",
    location: "Kolkata, India"
  }
];
console.log(jobs);

return (
    <div className='parent'>
        {jobs.map(function(elem){
            return <Card company={elem.company} position={elem.position} logo={elem.logo} datePosted={elem.datePosted} 
            tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem.location}/>
        })}
    </div>
    
  )
}

export default App

