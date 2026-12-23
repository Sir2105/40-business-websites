// Sample data — dates are relative to today so the dashboard always looks alive.
function seedDate(offset){var d=new Date();d.setDate(d.getDate()+offset);
return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
const SEED_SERVICES=[
{id:1,name:"Haircut",price:800,duration:30},
{id:2,name:"Hair Color",price:4500,duration:90},
{id:3,name:"Bridal Makeup",price:15000,duration:120},
{id:4,name:"Facial",price:2500,duration:60},
{id:5,name:"Beard Trim",price:400,duration:20},
{id:6,name:"Manicure & Pedicure",price:1800,duration:60}];
const SEED_APPOINTMENTS=[
{id:1,customer:"Ayesha Khan",phone:"0300-1112233",service:"Facial",stylist:"Sana",date:seedDate(0),time:"11:00",price:2500,status:"done"},
{id:2,customer:"Fatima Noor",phone:"0321-4445566",service:"Haircut",stylist:"Ali",date:seedDate(0),time:"13:00",price:800,status:"booked"},
{id:3,customer:"Zainab Tariq",phone:"0333-7778899",service:"Hair Color",stylist:"Sana",date:seedDate(0),time:"16:30",price:4500,status:"booked"},
{id:4,customer:"Usman Ghani",phone:"0345-1234567",service:"Beard Trim",stylist:"Ali",date:seedDate(0),time:"18:00",price:400,status:"booked"},
{id:5,customer:"Maryam Aslam",phone:"0301-9876543",service:"Bridal Makeup",stylist:"Sana",date:seedDate(1),time:"10:00",price:15000,status:"booked"},
{id:6,customer:"Hira Shahid",phone:"",service:"Manicure & Pedicure",stylist:"Nimra",date:seedDate(1),time:"12:00",price:1800,status:"booked"},
{id:7,customer:"Bilal Ahmed",phone:"0300-5556677",service:"Haircut",stylist:"Ali",date:seedDate(-1),time:"15:00",price:800,status:"done"},
{id:8,customer:"Iqra Bibi",phone:"0322-3334455",service:"Facial",stylist:"Nimra",date:seedDate(-1),time:"17:00",price:2500,status:"cancelled"}];
