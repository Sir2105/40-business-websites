// Sample members. Join dates are relative to today so the demo always
// shows active, expiring-soon and expired members.
function daysAgo(n){const d=new Date();d.setDate(d.getDate()-n);return d.toISOString().slice(0,10);}
const SEED_MEMBERS=[
{id:1,name:"Ali Hamza",phone:"0300-1112233",plan:"monthly",joinDate:daysAgo(26),fee:3000,feeStatus:"paid"},
{id:2,name:"Usman Tariq",phone:"0321-4455667",plan:"quarterly",joinDate:daysAgo(40),fee:7500,feeStatus:"paid"},
{id:3,name:"Fatima Noor",phone:"0333-7788990",plan:"yearly",joinDate:daysAgo(120),fee:24000,feeStatus:"paid"},
{id:4,name:"Bilal Ahmed",phone:"0301-2233445",plan:"monthly",joinDate:daysAgo(35),fee:3000,feeStatus:"pending"},
{id:5,name:"Ayesha Khan",phone:"0345-6677889",plan:"monthly",joinDate:daysAgo(5),fee:3000,feeStatus:"pending"},
{id:6,name:"Hassan Raza",phone:"0312-9900112",plan:"quarterly",joinDate:daysAgo(84),fee:7500,feeStatus:"paid"},
{id:7,name:"Zainab Malik",phone:"0308-3344556",plan:"monthly",joinDate:daysAgo(12),fee:3000,feeStatus:"paid"},
{id:8,name:"Omar Farooq",phone:"0322-5566778",plan:"yearly",joinDate:daysAgo(300),fee:24000,feeStatus:"pending"}];
