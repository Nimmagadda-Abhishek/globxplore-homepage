export const cities = [
  ['New York','New York University','nyu.edu','Northeast'],
  ['Boston','Northeastern University','northeastern.edu','Northeast'],
  ['Chicago','University of Illinois Chicago','uic.edu','Midwest'],
  ['San Francisco','University of San Francisco','usfca.edu','West'],
  ['Seattle','University of Washington','washington.edu','West'],
  ['Austin','University of Texas at Austin','utexas.edu','South']
]
const americanSchools = [
 ...cities,
 ['Durham, North Carolina','Duke University','duke.edu','South'],
 ['Hoboken, New Jersey','Stevens Institute of Technology','stevens.edu','Northeast'],
 ['New Orleans, Louisiana','Tulane University','tulane.edu','South'],
 ['Lubbock, Texas','Texas Tech University','ttu.edu','South'],
 ['San Diego, California','San Diego State University','sdsu.edu','West'],
 ['Fairfield, Connecticut','Sacred Heart University','sacredheart.edu','Northeast'],
 ['California · Multiple campuses','California State University','calstate.edu','West'],
 ['Cincinnati, Ohio','University of Cincinnati','uc.edu','Midwest'],
 ['Las Vegas, Nevada','University of Nevada, Las Vegas','unlv.edu','West']
]

export const countries = ['United Kingdom','United States','Canada','Australia','Ireland','France']
export const universities = [
 ...americanSchools.map(([city,name,url])=>[city,name,url,'United States']),
 ['London','University College London','ucl.ac.uk','United Kingdom'],
 ['Manchester','University of Manchester','manchester.ac.uk','United Kingdom'],
 ['Edinburgh','University of Edinburgh','ed.ac.uk','United Kingdom'],
 ['Glasgow','University of Glasgow','gla.ac.uk','United Kingdom'],
 ['Birmingham','University of Birmingham','birmingham.ac.uk','United Kingdom'],
 ['Leeds','University of Leeds','leeds.ac.uk','United Kingdom'],
 ['Bristol','University of Bristol','bristol.ac.uk','United Kingdom'],
 ['Cardiff','Cardiff University','cardiff.ac.uk','United Kingdom'],
 ['Belfast','Queen’s University Belfast','qub.ac.uk','United Kingdom'],
 ['Toronto','University of Toronto','utoronto.ca','Canada'],
 ['Vancouver','University of British Columbia','ubc.ca','Canada'],
 ['Melbourne','University of Melbourne','unimelb.edu.au','Australia'],
 ['Sydney','University of Sydney','sydney.edu.au','Australia'],
 ['Dublin','Trinity College Dublin','tcd.ie','Ireland'],
 ['Cork','University College Cork','ucc.ie','Ireland'],
 ['Paris','Sorbonne University','sorbonne-universite.fr','France'],
 ['Lyon','Université Claude Bernard Lyon 1','univ-lyon1.fr','France']
]
export const ukGuide = [
 ['Why study in the UK?',9,'Explore universities across England, Scotland, Wales and Northern Ireland. Start with two courses in your subject and compare their modules, teaching styles and assessments.','For example, a computing course with an industry project offers a different experience from one centred on a research dissertation. Ask which options are available to international students.'],
 ['Choosing a UK course and intake',10,'Check the university course page for start dates and entry requirements. For undergraduate applications, review the UCAS course listing. For postgraduate study, follow the application instructions for your chosen department.', ['Compare required and optional modules','Check how the university assesses your Indian qualifications','Confirm the application route and deadline','Prepare your references and supporting documents']],
 ['Budgeting for a UK degree',13,'Use the international tuition fee for your chosen course and entry year. Check how much you need to pay to secure your place and when the remaining fees are due.','Build a monthly budget in pounds for rent, food, transport and personal expenses. Compare the full cost of studying in London with another university city before choosing an offer.'],
 ['Accommodation and student life',12,'Compare university halls with private rentals. A lower weekly rent can cost more overall if the contract runs through the summer or bills are separate.', ['Check the contract length and total rent','Compare travel time to lectures','Ask what is included in the deposit and bills','Check move-in dates against your arrival plans']],
 ['English language requirements',11,'Check the exact test and minimum section scores listed for your course. If you have already studied in English, ask the admissions team what evidence it accepts.','Confirm the version of the test you need before paying the booking fee.'],
 ['Your offer, CAS and UK Student visa',13,'Read each condition in your offer and ask your university what it needs before it can issue a Confirmation of Acceptance for Studies (CAS). Check the details on your CAS against your passport and course information.', ['Track outstanding offer conditions','Confirm your course dates and fees with the university','Use GOV.UK to check which documents apply to you']],
 ['UK scholarships and funding',9,'Look for scholarships on the university’s international funding page and on your department’s website. Check whether students from India are eligible and whether you need a separate application.','Compare confirmed awards against the total cost of your degree. If you plan to use an education loan, discuss payment dates with your lender before the university deposit deadline.']
]
export const services = [
 ['Career and Course Planning',7,'Compare career paths with a counsellor.','Start with the classes you enjoy, the work you want to do and your academic record. We compare degree options and identify the skills each program expects. Bring a transcript and a few examples of roles that interest you.'],
 ['Visa Assistance',13,'Prepare your documents and practise for your interview.','Organise your admission documents and funding records. In a practice interview, explain your choice of program, your financial plan and what you hope to do after graduation. Follow the official visa guidance for your destination.'],
 ['University Admissions Counselling',9,'Plan applications, essays and recommendations.','Build a calendar for each university. We review your statement of purpose, help you choose referees and track transcripts and score reports. Once decisions arrive, compare offers by curriculum, funding and total cost.'],
 ['Information on Institutions',10,'Compare courses, campuses and funding.','Compare universities across the UK and other study destinations. Compare the department’s course catalogue with your goals and check the campus location, class format and resources for international students.'],
 ['Flight Booking and Travel Assistance',14,'Plan your flight, baggage and transfer to campus.','Share your departure city, travel window and accommodation check-in time. We help compare routes, baggage allowances and fare conditions before booking. We also help plan your airport transfer and a backup route for late arrivals.'],
 ['Student Accommodation',12,'Compare rooms near campus by rent, facilities and commute.','Tell us your university, move-in date and monthly budget. We help you compare halls, shared flats and private rooms. Check contract length, deposits, bills and the cost of getting to class before choosing a room.'],
 ['Organizing On-Spot Admissions',13,'Prepare for meetings with admissions teams.','For meetings with visiting university representatives, prepare a short introduction and copies of academic records. Ask about prerequisites, scholarship deadlines and how to follow up. Admissions decisions rest with each university.'],
 ['Pre-Departure Briefings',14,'Get ready for your first week abroad.','Plan the first few days after landing, from picking up your keys to attending orientation. Make a checklist of campus contacts, transport, health coverage and course registration.'],
 ['Academic Profile Assessment',7,'Find programs that match your grades, experience and goals.','Bring your marksheets, English test results and a summary of your projects or work experience. We compare them with course prerequisites, flag gaps and put together a shortlist that fits your budget and preferred intake.'],
 ['Test Preparation',11,'Choose the right exam and build a practice schedule.','Check which scores each department accepts before booking IELTS, TOEFL or PTE. Depending on your degree, you may also need to plan for the SAT, ACT, GRE or GMAT. Start with a practice test and set aside time for feedback before your application deadline.'],
 ['Statement of Purpose and Application Review',13,'Get feedback on your essays, references and application forms.','Explain what drew you to your field with a concrete example from a project, internship or class. We review how clearly your statement connects that experience to the program. We also help you check your CV, brief referees and catch missing documents.'],
 ['Scholarship Search',9,'Identify awards and prepare scholarship applications.','Check whether each award is open to international students and whether it requires a separate application. We help you track deadlines, plan essays and choose examples that show how you meet the selection criteria.'],
 ['Education Loan Assistance',13,'Prepare for conversations with education loan providers.','Bring your offer letter and the university’s cost estimate. We help you list the expenses left after confirmed scholarships and prepare questions for lenders about documents, fees and payment dates. The lender decides whether to approve an application.'],
 ['Student Job Search',7,'Find part-time roles and explore graduate opportunities.','We help you identify university job boards, campus vacancies and local employers. Bring your CV and timetable to discuss applications and interview practice. Check the work conditions attached to your immigration status before accepting a role.'],
 ['Student Communities',11,'Meet people who share your course, city or interests.','Looking for an Indian student society, a sports club or a group for new arrivals? Tell us your campus and interests. We help you find student union groups, welcome events and peer mentoring programmes.'],
 ['Local Information',4,'Plan your commute and find essential services in your city.','Start with your neighbourhood and campus postcode. We help you find local transport routes, student travel options, healthcare registration information and the university offices that handle housing or wellbeing questions.'],
 ['Safety and Emergency Contacts',10,'Prepare a list of official support contacts before departure.','We help you locate official emergency, medical and campus security contacts for your destination and organise them for offline access. GlobXplore enquiries are for advance planning. In an emergency, contact local emergency services directly.'],
 ['Destination and Budget Comparison',13,'Compare cities and universities using your own monthly budget.','Bring two offers or a shortlist of cities. We help you compare tuition after confirmed scholarships, rent over the full contract, bills, food and travel in a common currency. We separate one-off arrival costs from recurring expenses so you can see what you need upfront.']
]
export const guide = [
 ['Why study in the USA?',15,'What would you like to do outside the classroom? Compare opportunities to join a research lab, take part in industry projects or meet other international students through campus organisations.','Compare a research university, a teaching-focused college and a two-year college. Check when students can join projects and which courses you need to complete first.'],
 ['Education System and Courses Available',10,'Undergraduate students can explore associate and bachelor’s degrees. Graduate options include professional master’s degrees and research degrees. Read the department catalogue to see how much room you have for electives.', ['Computer science and artificial intelligence','Engineering and technology','Business and management','Public health and life sciences','Design and communication']],
 ['Cost of Education in the USA',13,'Use the university’s published cost of attendance for international students. Check whether the estimate covers a full year or a single semester.','Add tuition, mandatory fees, housing, meals, insurance, books and travel. Subtract confirmed scholarships and compare the remaining cost over the full degree.'],
 ['Accommodation Costs and Options',12,'A residence hall can simplify the first semester. An apartment may give you more flexibility, but you may need to arrange utilities and furniture yourself.', ['Residence hall with a meal plan','Shared apartment near campus','Private studio near a transit route','Temporary housing before move-in']],
 ['English Language Proficiency',11,'Check which exams your department accepts and whether it sets minimum section scores. Leave time to send official scores before the deadline.','If you plan to take IELTS Academic, explore the four test sections and try a timed practice task.'],
 ['Student Visa Preparation',8,'Once you accept an offer, ask the international student office which documents it needs. Keep a folder with your university correspondence and follow official US guidance for your circumstances.', ['Passport and admission letter','University-issued eligibility documents','Academic and funding records','Appointment and application confirmations']],
 ['Scholarships and Education Loans',9,'Start with funding listed by the university and your department. Record the amount, eligibility rules and renewal conditions for each award.','If you are considering an education loan, take the cost estimate and your confirmed funding letters to the lender. Ask when the funds can reach your university and which documents you need before the tuition deadline.']
]
export const tests = [
 ['Listening','About 30 minutes','Listen to four recordings and answer 40 questions. Practise identifying a speaker’s purpose as well as details such as names, dates and directions.','Try a conversation about a campus tour. Write down the meeting point and any changes to the schedule.'],
 ['Reading','60 minutes','Read three academic passages and answer 40 questions. You may need to match headings, find specific information or complete a summary.','Read the opening sentence of each paragraph and write a short heading before reviewing the questions.'],
 ['Writing','60 minutes','For Academic Task 1, describe visual information in at least 150 words. For Task 2, write an essay of at least 250 words.','Reserve about 20 minutes for the first task and 40 minutes for the essay, including a final check.'],
 ['Speaking','11–14 minutes','The interview includes familiar questions, a short individual talk and a discussion related to your talk.','Record yourself describing a course you enjoyed. Give a specific example and explain why it mattered.']
]
