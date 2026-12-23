// Sample data — dates are relative to today so the dashboard always looks alive.
function seedDate(offset){var d=new Date();d.setDate(d.getDate()+offset);
return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
const SEED_TABLES=[
{id:1,number:1,seats:2,status:"free"},
{id:2,number:2,seats:2,status:"occupied"},
{id:3,number:3,seats:4,status:"booked"},
{id:4,number:4,seats:4,status:"free"},
{id:5,number:5,seats:4,status:"occupied"},
{id:6,number:6,seats:6,status:"booked"},
{id:7,number:7,seats:6,status:"free"},
{id:8,number:8,seats:8,status:"free"},
{id:9,number:9,seats:2,status:"free"},
{id:10,number:10,seats:10,status:"booked"}];
const SEED_BOOKINGS=[
{id:1,customer:"Ahmed Raza",phone:"0300-1112233",tableId:3,date:seedDate(0),time:"19:00",guests:4,status:"booked"},
{id:2,customer:"Fatima Noor",phone:"0321-4445566",tableId:6,date:seedDate(0),time:"20:00",guests:6,status:"booked"},
{id:3,customer:"Usman Ghani",phone:"0333-7778899",tableId:10,date:seedDate(0),time:"21:00",guests:9,status:"booked"},
{id:4,customer:"Maryam Aslam",phone:"0345-1234567",tableId:4,date:seedDate(1),time:"13:00",guests:3,status:"booked"},
{id:5,customer:"Bilal Ahmed",phone:"0301-9876543",tableId:7,date:seedDate(1),time:"19:30",guests:5,status:"booked"},
{id:6,customer:"Hira Shahid",phone:"",tableId:1,date:seedDate(-1),time:"18:00",guests:2,status:"completed"},
{id:7,customer:"Zainab Tariq",phone:"0322-3334455",tableId:8,date:seedDate(-1),time:"20:00",guests:7,status:"cancelled"}];
