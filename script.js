// Sample job applications for the Introduction to Programming course.
// Every company here is invented. Your own applications go in as company and role only.
// Fields: company, role, daysAgo (days since you applied), status, replied (true or false).

const applications = [

  { company: "Lakeshore Logistics", role: "Office Systems Manager", daysAgo: 18, level: "assistant", industry: "logistics", status: "rejected", replied: true },
  { company: "Ridgeview Health", role: "Operations Senior Analyst", daysAgo: 1, level: "junior", industry: "healthcare", status: "interview", replied: true },
  { company: "Maple Street Credit Union", role: "Senior Data Analyst", daysAgo: 9, level: "junior", industry: "banking", status: "applied", replied: false },
  { company: "Northcoast Analytics", role: "Senior Web Developer", daysAgo: 21, level: "junior", industry: "analytics", status: "applied", replied: false },
  { company: "Brightwater Utilities", role: "Director of Technical Support Specialist", daysAgo: 15, level: "other", industry: "utilities", status: "applied", replied: false },
  { company: "Harbor Light Insurance", role: "Senior Web Developer", daysAgo: 30, level: "junior", industry: "insurance", status: "applied", replied: false },
  { company: "Cuyahoga Data Co.", role: "Office Systems Director", daysAgo: 6, status: "rejected", replied: true },
  { company: "Ironbridge Manufacturing", role: "Customer Success Manager", daysAgo: 17, status: "rejected", replied: true },
  { company: "Summit Pediatric Group", role: "Senior Data Analyst", daysAgo: 18, status: "rejected", replied: true },
  { company: "Greenfield Grocers", role: "Office Systems Manager", daysAgo: 1, status: "applied", replied: false },
  { company: "Old Mill Software", role: "Senior Data Analyst", daysAgo: 22, status: "applied", replied: false },
  { company: "Bluestone Bank", role: "QA Director", daysAgo: 19, status: "applied", replied: false },
  { company: "Riverbend Schools", role: "Senior Web Developer", daysAgo: 21, status: "interview", replied: true },
  { company: "Keystone Freight", role: "QA Tester", daysAgo: 20, status: "applied", replied: false },
  { company: "Lantern Media", role: "QA Tester", daysAgo: 5, status: "rejected", replied: true },
  { company: "Silverline Pharmacy", role: "IT Help Desk Manager", daysAgo: 9, status: "applied", replied: false },
  { company: "Oakhurst Property", role: "Senior Web Developer", daysAgo: 8, status: "interview", replied: true },
  { company: "Cedar Point Hospitality", role: "Technical Support Director", daysAgo: 25, status: "applied", replied: false },
  { company: "Union Square Legal", role: "IT Help Desk Manager", daysAgo: 10, status: "applied", replied: false },
  { company: "Westgate Retail", role: "Technical Support Manager", daysAgo: 16, status: "interview", replied: true },
  { company: "Copperleaf Energy", role: "Customer Success Senior", daysAgo: 15, status: "rejected", replied: true },
  { company: "Foundry Robotics", role: "Data Support Manager", daysAgo: 17, status: "applied", replied: false },
  { company: "Pinecrest Senior Living", role: "Senior Web Developer", daysAgo: 30, status: "interview", replied: true },
  { company: "Harborview Port Authority", role: "QA Tester", daysAgo: 16, status: "rejected", replied: true },
  { company: "Clearwater Labs", role: "Office Systems Assistant Manager", daysAgo: 30, status: "applied", replied: false },
  { company: "Granite State Mutual", role: "IT Help Desk Director", daysAgo: 9, status: "rejected", replied: true },
  { company: "Meadowbrook Dental", role: "IT Help Desk Manager", daysAgo: 22, status: "applied", replied: false },
  { company: "Ember Coffee Roasters", role: "Operations Senior Analyst", daysAgo: 17, status: "applied", replied: false },
  { company: "Northfield Library", role: "Customer Success Manager", daysAgo: 30, status: "applied", replied: false },
  { company: "Tidewater Shipping", role: "Office Systems Director", daysAgo: 30, status: "applied", replied: false },
  { company: "Starling Marketing", role: "Senior Data Analyst", daysAgo: 10, status: "applied", replied: false },
  { company: "Quarry Hill Construction", role: "Senior Data Analyst", daysAgo: 22, status: "interview", replied: true },
  { company: "Bayside Clinic", role: "Senior Web Content Coordinator", daysAgo: 10, status: "rejected", replied: true },
  { company: "Fairmont Hotels Group", role: "IT Help Desk Manager", daysAgo: 12, status: "applied", replied: false },
  { company: "Elmwood Engineering", role: "QA Manager", daysAgo: 24, status: "applied", replied: false },
  { company: "Prairie Wind Farms", role: "Data Support Manager", daysAgo: 17, status: "offer", replied: true },
  { company: "Kingsbury Auto Parts", role: "Customer Success Manager", daysAgo: 23, status: "applied", replied: false },
  { company: "Lighthouse Nonprofit Network", role: "Technical Support Manager", daysAgo: 18, status: "applied", replied: false },
  { company: "Redwood Payroll", role: "Manager of Data Analytics", daysAgo: 30, status: "applied", replied: false },
  { company: "Sunrise Home Care", role: "Technical Support Manager", daysAgo: 24, status: "rejected", replied: true },
];


//sample data above

//this says what ACTIVE means - why can't i get just 1 day to print here?
function isActive(application) {
  return application.status === "applied" || application.status === "interview";
}
//This defines dayWord and says what a LINE looks like

function toLine(application) {
  let dayWord;
if (application.daysAgo === 1) {
  dayWord = "day";
} else {
  dayWord = "days";
}
return `${application.daysAgo} ${dayWord}: ${application.company}, ${application.role} (${application.status})`;
} 
  

//query selector finds the list and the sammary paragraph by their IDs, with a HASH sign in front
const report = document.querySelector("#report");
const summary = document.querySelector("#summary");


//the drawReport function does the following work in order: 
//1 - keep active applications, sorts by oldest, counts the interviews and length
function drawReport() {
  const active = applications.filter(isActive);
  active.sort((first, second) => second.daysAgo - first.daysAgo);
  const interviews = active.filter((application) => application.status === "interview").length;
 
  
    let directorCount = 0;
    let managerCount = 0;
    let seniorCount = 0;
    let otherCount = 0;

//2- it then empties the list and adds one item per job application
  //createElement makes the item
  //textContent gives it to the LINE
  //append adds the item to the end of the list
  report.textContent = "";
  for (const application of active) {
    let roleCategory;
    const item = document.createElement("li");
    item.textContent = toLine(application);
    report.append(item);
  
//Role count here:
//console.log(role);
//console.log(typeof role);

   
      
if (application.role.includes("Director") || application.role.includes("director")) {
roleCategory = "Director";
 directorCount = directorCount + 1;
} else if (application.role.includes("Manager") || application.role.includes("manager")) {
  roleCategory = "Manager";
  managerCount = managerCount + 1;
}  else if (application.role.includes("Senior") || application.role.includes("senior")) {
  roleCategory = "Senior";
  seniorCount = seniorCount + 1;
} else {
 roleCategory = "Other";
 otherCount = otherCount + 1; 
}
console.log(roleCategory);  
}
//industry count here: CAPSTONE Stretch goal* (if time allows)

//this line writes the count into the summary paragraph
  summary.textContent = `${active.length} active applications: ${active.length - interviews} applied, ${interviews} interviewed,
  
Role Counts:
Director count: ${directorCount}
Manager count: ${managerCount}
Senior count ${seniorCount}
Other count: ${otherCount}`;
}

//this draws the reportin the preview page
drawReport();

//these 3 query selectors find the form and its two boxes
const addForm = document.querySelector("#add-form");
const companyInput = document.querySelector("#company");
const roleInput = document.querySelector("#role");
//preventDefault comes first so the page does not reload and wipe your new line. trim removes spaces on both ends, and an empty company stops the function b/c RETURN, otherwise PUSH adds a new record to the array, draw draws the updated report and reset empties the boxes. (change the data, then redraw the page from the updated data)

addForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const company = companyInput.value.trim();
  if (company === "") {
    return;
  }
  applications.push({ company: company, role: roleInput.value.trim(), daysAgo: 0, status: "applied", replied: false });
  drawReport();
  addForm.reset();
});


