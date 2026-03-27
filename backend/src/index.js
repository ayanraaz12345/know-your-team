const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const teamMembers = [
  {
    id: 1,
    name: "Gaurav Tiwari",
    role: "Ariba Team Lead",
    department: "Devops",
    email: "gaura.tiwari@knowyourteam.io",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Arjun",
    skills: ["Java", "docker", "Kubernetes", "AWS"],
    location: "Madhya pradesh, India",
    bio: "10+ years building scalable systems. Loves chai and clean code.",
    joined: "2020-03-15",
    status: "On site"
  },
  {
    id: 2,
    name: "Tabasum Khan",
    role: "sub team lead",
    department: "devops",
    email: "tabasum.khan@knowyourteam.io",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya",
    skills: ["Github Action", "Ansible", "Kubernetes", "AWS"],
    location: "Katara Hills",
    bio: "Passionate about building products that users love. Ex-Flipkart.",
    joined: "2021-01-10",
    status: "online"
  },
  {
    id: 3,
    name: "Raj Singh ",
    role: "Devops",
    department: "Devops",
    email: "raj.singh@knowyourteam.io",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul",
    skills: ["Docker", "Kubernetes", "ArgoCD", "Terraform", "CI/CD"],
    location: "Pune, India",
    bio: "Making infra boring (in a good way). GitOps advocate.",
    joined: "2021-06-01",
    status: "away"
  },
  {
    id: 4,
    name: "Frhaj Qureshi",
    role: "Devops",
    department: "Devops",
    email: "farhaj.qureshi@knowyourteam.io",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sneha",
    skills: ["Docker", "Kubernetes", "ArgoCD", "Terraform", "CI/CD"],
    location: "Sehore, India",
    bio: "Designing experiences that feel effortless. Design is how it works.",
    joined: "2022-02-14",
    status: "online"
  },
  {
    id: 5,
    name: "Sauranh thakur",
    role: "Devops",
    department: "Engineering",
    email: "saurabh.team@knowyourteam.io",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Vikram",
    skills: ["Python", "FastAPI", "PostgreSQL", "Redis", "Kafka"],
    location: "Rajasthan, India",
    bio: "Microservices enthusiast. Writes unit tests before features.",
    joined: "2021-09-20",
    status: "offline"
  },
  {
    id: 6,
    name: "Harsh Jaiswal",
    role: "Devops Engineer",
    department: "Devops",
    email: "harsh.jaiswal@knowyourteam.io",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Meera",
    skills: ["React", "Mongodb", "linux", "kubernetes", "docker"],
    location: "Chennai, India",
    bio: "Turning raw data into gold. Pipeline architect.",
    joined: "2022-07-05",
    status: "online"
  }
];

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString(), service: 'know-your-team-api' });
});

// Get all team members
app.get('/api/team', (req, res) => {
  const { department, status, search } = req.query;
  let result = [...teamMembers];
  if (department) result = result.filter(m => m.department.toLowerCase() === department.toLowerCase());
  if (status) result = result.filter(m => m.status === status);
  if (search) result = result.filter(m =>
    m.name.toLowerCase().includes(search.toLowerCase()) ||
    m.role.toLowerCase().includes(search.toLowerCase()) ||
    m.skills.some(s => s.toLowerCase().includes(search.toLowerCase()))
  );
  res.json({ success: true, count: result.length, data: result });
});

// Get single member
app.get('/api/team/:id', (req, res) => {
  const member = teamMembers.find(m => m.id === parseInt(req.params.id));
  if (!member) return res.status(404).json({ success: false, message: 'Member not found' });
  res.json({ success: true, data: member });
});

// Get departments
app.get('/api/departments', (req, res) => {
  const departments = [...new Set(teamMembers.map(m => m.department))];
  const stats = departments.map(dept => ({
    name: dept,
    count: teamMembers.filter(m => m.department === dept).length
  }));
  res.json({ success: true, data: stats });
});

// Stats endpoint
app.get('/api/stats', (req, res) => {
  res.json({
    success: true,
    data: {
      totalMembers: teamMembers.length,
      online: teamMembers.filter(m => m.status === 'online').length,
      away: teamMembers.filter(m => m.status === 'away').length,
      offline: teamMembers.filter(m => m.status === 'offline').length,
      departments: [...new Set(teamMembers.map(m => m.department))].length
    }
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Know Your Team API running on port ${PORT}`);
});
