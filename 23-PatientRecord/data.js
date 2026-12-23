// Sample data — dates are relative to today so the dashboard always looks alive.
function seedDate(offset){var d=new Date();d.setDate(d.getDate()+offset);
return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
const SEED_PATIENTS=[
{id:1,name:"Muhammad Ramzan",age:58,gender:"Male",phone:"0300-1112233",disease:"Diabetes — sugar check, medicine refill",lastVisit:seedDate(0),visits:6,feePaid:4500,feePending:0},
{id:2,name:"Shazia Bibi",age:34,gender:"Female",phone:"0321-4445566",disease:"Fever and throat infection",lastVisit:seedDate(0),visits:2,feePaid:500,feePending:500},
{id:3,name:"Ali Hassan",age:9,gender:"Male",phone:"0333-7778899",disease:"Cough — syrup given, review in 3 days",lastVisit:seedDate(-1),visits:1,feePaid:300,feePending:0},
{id:4,name:"Naseem Akhtar",age:67,gender:"Female",phone:"0345-1234567",disease:"High BP — monthly checkup",lastVisit:seedDate(-2),visits:11,feePaid:8000,feePending:1000},
{id:5,name:"Imran Shahid",age:41,gender:"Male",phone:"0301-9876543",disease:"Back pain — physiotherapy advised",lastVisit:seedDate(-4),visits:3,feePaid:1500,feePending:0},
{id:6,name:"Amina Tariq",age:26,gender:"Female",phone:"",disease:"Migraine — tests advised",lastVisit:seedDate(-6),visits:2,feePaid:0,feePending:1500}];
const SEED_VISITS=[
{id:1,patientId:1,patientName:"Muhammad Ramzan",date:seedDate(0),notes:"Sugar check — fasting 128, same medicine",fee:500,paid:500},
{id:2,patientId:2,patientName:"Shazia Bibi",date:seedDate(0),notes:"Fever 101, antibiotic started",fee:1000,paid:500},
{id:3,patientId:3,patientName:"Ali Hassan",date:seedDate(-1),notes:"Cough syrup given",fee:300,paid:300},
{id:4,patientId:4,patientName:"Naseem Akhtar",date:seedDate(-2),notes:"BP 150/95, dose adjusted",fee:1000,paid:0}];
