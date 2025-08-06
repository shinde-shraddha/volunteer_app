const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

const applicantSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  message: String,
  status: {
    type: String,
    enum: ['Pending', 'Approved', 'Rejected'],
    default: 'Pending'
  }
});

const Applicant = mongoose.model('Applicant', applicantSchema);

app.post('/api/apply', async (req, res) => {
  const { name, email, phone, message } = req.body;
  const newApplicant = new Applicant({ name, email, phone, message });
  await newApplicant.save();
  res.status(201).json({ message: 'Application submitted' });
});

app.get('/api/applicants', async (req, res) => {
  const applicants = await Applicant.find();
  res.json(applicants);
});

app.put('/api/applicants/:id/status', async (req, res) => {
  const { status } = req.body;
  await Applicant.findByIdAndUpdate(req.params.id, { status });
  res.json({ message: "Status updated" });
});

app.delete('/api/applicants/:id', async (req, res) => {
  await Applicant.findByIdAndDelete(req.params.id);
  res.json({ message: "Applicant deleted" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
