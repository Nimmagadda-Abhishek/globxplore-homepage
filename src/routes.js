import {articles} from './articles.js'

export const routes = {
 home:['/', 'Study Abroad Consultants in India for UK Admissions','Plan UK university applications with GlobXplore. Compare courses, scholarships and English tests, or explore the USA, Canada, Australia, Ireland and France.'],
 uk:['/study-in-uk/','Study in the UK for Indian Students','Compare UK courses, tuition, accommodation and scholarships. Plan your application, understand CAS and practise interview questions.'],
 usa:['/study-in-usa/','Study in the USA for Indian Students','Explore American universities, degree options, living costs, student funding and interview preparation with GlobXplore.'],
 services:['/services/','Overseas Education Counselling and Application Services','Explore profile assessment, course selection, statement of purpose review, test preparation and student visa support for overseas study.'],
 ielts:['/ielts/','IELTS Academic Preparation and Exam Format','Explore IELTS Academic and General Training and practise listening, reading, writing and speaking with sample exercises.'],
 contact:['/contact/','Contact GlobXplore for Study Abroad Counselling','Request a study abroad consultation. Tell us your preferred country, course and intake to discuss applications and funding.'],
 blog:['/blog/','UK Study Abroad Blog for Indian Students','Read practical guides on UK admissions, UCAS applications, scholarships, student budgets, CAS and IELTS preparation.'],
 ...Object.fromEntries(articles.map(a=>[a.slug,['/blog/'+a.slug+'/',a.title,a.description]]))
}
export function href(route){
 const [key,anchor]=route.replace(/^#/,'').split('/')
 return routes[key][0]+(anchor?'#'+anchor:'')
}
export function routeFor(path){
 return Object.keys(routes).find(k=>routes[k][0]===path.replace(/\/?$/,'/')) || 'home'
}
