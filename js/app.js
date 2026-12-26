// Demo prototype: data is stored only in this browser using localStorage.
const read=(k,d=[])=>JSON.parse(localStorage.getItem(k)||JSON.stringify(d));
const write=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
if(!localStorage.getItem('ct_buses'))write('ct_buses',[{no:'CDGI-01',route:'Vijay Nagar',capacity:30,status:'On Time'},{no:'CDGI-02',route:'Rau',capacity:25,status:'On Time'},{no:'CDGI-03',route:'Bhawarkua',capacity:28,status:'On Time'}]);
if(!localStorage.getItem('ct_students'))write('ct_students',[]);
if(!localStorage.getItem('ct_notices'))write('ct_notices',['Welcome to the CampusTransit demo.']);
function allocate(s,students,buses){for(const b of buses.filter(x=>x.route.toLowerCase()===s.route.toLowerCase())){const used=students.filter(x=>x.bus===b.no&&!x.waiting).map(x=>+x.seat);for(let n=4;n<=b.capacity;n++){if(!used.includes(n)){s.bus=b.no;s.seat=n;s.waiting=false;return;}}}s.bus='';s.seat='';s.waiting=true;}
function msg(t){document.getElementById('msg').textContent=t;}
