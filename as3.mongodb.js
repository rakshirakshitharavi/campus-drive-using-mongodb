use("placementDB");

db.students.insertOne({
  name: "Arun Kumar",
  rollNo: "101",
  department: "MCA",
  cgpa: 8.5,
  skills: ["Java", "MongoDB", "Python"],
  email: "arun@gmail.com"
});
use("placementDB");

db.students.insertMany([
  {
    name: "Priya Sharma",
    rollNo: "102",
    department: "MCA",
    cgpa: 7.8,
    skills: ["Python", "ML"],
    email: "priya@gmail.com"
  },
  {
    name: "Rahul Verma",
    rollNo: "103",
    department: "MCA",
    cgpa: 9.1,
    skills: ["Java", "DSA"],
    email: "rahul@gmail.com"
  }
]);
db.students.find();
use("placementDB");

db.companies.insertMany([
  {
    companyName: "TCS",
    location: "Chennai",
    package: 4.5,
    requiredSkills: ["Java"],
    minCGPA: 6.5
  },
  {
    companyName: "Infosys",
    location: "Bangalore",
    package: 5.5,
    requiredSkills: ["Python"],
    minCGPA: 7
  }
]);
db.students.find({
  cgpa: { $gte: 7 },
  skills: { $in: ["Python"] }
});
