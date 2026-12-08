/* ====== EDIT THIS: your details ====== */
const CONFIG = {
  name: "Nasser Hossam",
  github: "NasserHossam",
  tagline: "I build AI that works on messy real data.",
  intro: "Computer Science student at E-JUST (Egypt-Japan University of Science and Technology) in Alexandria, focused on AI and machine learning: brain signals, Arabic speech, medical images and network traffic. I also build the apps around the models.",
  email: "",                           // add your email to show a 'Say hello' email button
  linkedin: "",                        // e.g. "https://www.linkedin.com/in/your-id"
  cv: "",                              // set to "cv.pdf" after adding your CV PDF next to index.html (button hidden while empty)
  about: [
    "I'm a Computer Science student at E-JUST in Alexandria, Egypt, focusing on AI and machine learning. I like projects where the model meets messy real data: EEG recordings, Arabic speech, skin lesion images and NetFlow traffic.",
    "My work leans towards honest evaluation: I run noise-input controls, unseen-subject tests and multi-seed comparisons, and I report negative results when that's what the data shows.",
    "Beyond research, I build the products around the models: REST APIs, Angular and Spring Boot apps, Streamlit demos and dashboards. Currently exploring EEG representation learning, adversarial robustness and reinforcement learning."
  ],
  skills: {
    "ML & AI": ["Python","PyTorch","TensorFlow","scikit-learn","OpenCV","Hugging Face","Stable-Baselines3","LangGraph","MuJoCo"],
    "Web & backend": ["Java","Spring Boot","Node.js","Express","Angular","TypeScript","JavaScript","HTML/CSS","Flask","Streamlit"],
    "Data, systems & tools": ["MySQL","Azure","MPI (mpi4py)","Cisco Packet Tracer","EVE-NG","Jupyter","Git"]
  },
  experience: [
    {when:"Present", title:"B.Sc. Computer Science (AI & ML focus)", org:"Egypt-Japan University of Science and Technology (E-JUST)", text:"Coursework projects in machine learning, reinforcement learning, evolutionary computation, networks, distributed systems and data science. Based in Alexandria, Egypt."}
    // Add jobs, internships, awards from your CV here:
    // {when:"2025", title:"Role", org:"Company", text:"What you did and the impact."},
  ]
};
/* ===================================== */

const PROJECTS = [
  {repo:"EEG-Representation-Learning-for-Brain-Signal-Decoding", title:"EEG Representation Learning for Brain Signal Decoding", cat:"Research", featured:true,
   desc:"Can EEG models pick up language information while people read? Pretrained and self-supervised CBraMod representations are tested on ZuCo 1.0/2.0 for sentence decoding, across unseen subjects, another dataset and degraded signal quality.",
   points:["Key finding: on unseen subjects nothing beats a length-matched noise input; above-chance scores come from sentence length","Controls: noise-input, duration-only and band-power baselines"], tags:["PyTorch","Self-supervised","CBraMod","EEG"]},
  {repo:"VLM-Adversarial-Robustness", title:"Adversarial Robustness of Vision-Language Models", cat:"Research", featured:true,
   desc:"Do adversarial images that fool CLIP and SmolVLM survive JPEG, resizing, screenshots and cropping? Naive PGD attacks fade, but attacks optimised through the transforms (EOT) fool the model on 100% of images.",
   points:["Transforms that remove a naive attack are not a defence","Runs in minutes per image on a laptop CPU"], tags:["PGD","EOT","CLIP","SmolVLM"]},
  {repo:"nids-mamba-gnn", title:"Network Intrusion Detection: Mamba, Transformer & GNN", cat:"Research", featured:true,
   desc:"Supervised NetFlow intrusion detection on NF-ToN-IoT-v2 comparing Time-Series Mamba, Vision Mamba, a Transformer, a GNN and a TCN, with GAN-generated flows for rare attack classes. All on a laptop CPU.",
   points:["Mamba + GAN 0.839 macro-F1 vs Transformer 0.832 (3 seeds)","Context beats single flows; GAN balancing gave no gain beyond seed spread","v1: unsupervised TCN autoencoder with EVT thresholds"], tags:["PyTorch","Mamba","GNN","GAN","Cybersecurity"]},
  {repo:"Arabic-Speech-Recognition-ASR", title:"Arabic Audio Understanding & Retrieval", cat:"Research", featured:true,
   desc:"End-to-end Arabic speech pipeline: Whisper fine-tuned on FLEURS ar_eg (about 22% WER) plus emotion detection, speaker gender classification, keyword spotting and summarization.",
   points:["Gradio demo","Five-stage pipeline from audio to summary"], tags:["Whisper","Transformers","Gradio","NLP"]},
  {repo:"3D-Robot-Navigation", title:"Robot Navigation in 3D with GA & GP", cat:"Research", img:"img/robot.png",
   desc:"A drone flies through a MuJoCo world of obstacles. Controllers designed with a Genetic Algorithm, Genetic Programming and a voting ensemble, compared on 30 fixed scenarios, with an offline interactive 3D replay demo.",
   points:["Success rate: baseline 10%, GA 87%, GP 93%, ensemble 93%","Collisions dropped from 90% to 3-7%"], tags:["MuJoCo","Genetic Algorithm","Genetic Programming"]},
  {repo:"Adversarial-Machine-Learning", title:"Adversarial Attacks with Evolutionary Algorithms", cat:"Research", img:"img/adv.png",
   desc:"Black-box attacks on a Fashion-MNIST classifier using GA and GP under an L-infinity budget, plus an ensemble defence.",
   points:["GP attack success drops from 37% to 6% against the ensemble","GA attack success from 84% to 66%"], tags:["PyTorch","Evolutionary algorithms","Robustness"]},
  {repo:"FedKG-Maint-Privacy-Preserving-Predictive-Maintenance", title:"FedKG-Maint: Privacy-Preserving Predictive Maintenance", cat:"Research",
   desc:"Federated learning across simulated factories (NASA C-MAPSS, Azure Predictive Maintenance) with client-level differential privacy and knowledge-graph-grounded explanations, evaluated on held-out factories.",
   points:["FedAvg RMSE 32.9 on unseen FD004 vs 30.3 centralized","Honest finding: meaningful privacy budgets destroy accuracy"], tags:["Federated learning","Differential privacy","Knowledge graphs","Azure"]},
  {repo:"ham10000-skin-lesion-classification", title:"Skin Lesion Classification (HAM10000)", cat:"Machine Learning", img:"img/ham.png",
   desc:"Seven-class dermoscopy classification with PCA/LDA/SVD, 47 interpretable features and filter, wrapper, embedded and metaheuristic feature selection, evaluated with leakage-free lesion-level splits. ResNet18 reference included.",
   points:["Team project, E-JUST AID427"], tags:["scikit-learn","Feature selection","ResNet18"]},
  {repo:"Smart-Dice-Board-Game", title:"Smart Dice Board Game (Reinforcement Learning)", cat:"Machine Learning",
   desc:"Snakes-and-Ladders where the agent picks the dice value. DQN, PPO, A2C plus Q-Learning and SARSA written in NumPy, across three board sizes and six advanced challenges, with a Streamlit app.",
   points:["Includes BFS optimal baseline for comparison"], tags:["Stable-Baselines3","NumPy","Streamlit"]},
  {repo:"Agents-comparison-", title:"One AI Tutor Agent, Built Three Ways", cat:"Machine Learning",
   desc:"The same educational programming tutor built with LangGraph, n8n and Hermes Agent, compared on control, development speed, correctness and reliability using the same LLM and test inputs.",
   points:[], tags:["LangGraph","n8n","LLM agents"]},
  {repo:"Diabetes-Prediction", title:"Diabetes Prediction", cat:"Machine Learning",
   desc:"Compares five classifiers on diagnostic measurements and serves the best one through a small Flask web app returning prediction and probability.",
   points:[], tags:["scikit-learn","Flask"]},
  {repo:"Aswan-Weather-Prediction-Analysis-", title:"Solar & Weather Analysis, Aswan", cat:"Machine Learning",
   desc:"Weather analysis for one of the world's sunniest regions: statistical tests, PCA/LDA/SVD and a comparison of classical and neural classifiers.",
   points:[], tags:["Pandas","PCA","Neural networks"]},
  {repo:"Robot-Hallway-MDP", title:"Robot Hallway MDP", cat:"Machine Learning",
   desc:"A Markov Decision Process solved with value iteration, with convergence plots, Q-value heatmaps and animated episodes.",
   points:[], tags:["Python","Matplotlib"]},
  {repo:"Bookly", title:"Bookly: Online Book Store", cat:"Full-stack",
   desc:"Full-stack bookstore with JWT auth, role-based access, catalog search, cart, checkout and order history.",
   points:["Spring Security + Angular route guards and interceptors"], tags:["Java 21","Spring Boot","Angular 18","MySQL"]},
  {repo:"Airline-Reservation-System", title:"Airline Reservation System", cat:"Full-stack",
   desc:"Search flights, pick seats, pay and get an e-ticket; admins manage flights, bookings and users. Normalized MySQL schema with a JWT-secured REST API and email confirmations.",
   points:[], tags:["Node.js","Express","MySQL","JWT"]},
  {repo:"Swipe-Project-", title:"Swipe Payments Landing Page", cat:"Full-stack", img:"img/swipe.png",
   desc:"Pixel-focused marketing page with an animated WebGL gradient hero. Plain HTML, CSS and JavaScript with no build step.",
   points:[], tags:["HTML","CSS","WebGL"]},
  {repo:"Automated-Timetable-Generation-as-a-Constraint-Satisfaction-Problem-CSP-", title:"University Timetable Generator (CSP)", cat:"Systems",
   desc:"Conflict-free timetables from a CSP solver, with room capacity and instructor checks, PDF reports and an interactive Tkinter viewer.",
   points:[], tags:["Python","CSP","Tkinter"]},
  {repo:"Distributed-Graph-Processing-Engine", title:"Distributed Graph Processing Engine", cat:"Systems",
   desc:"BFS and PageRank over a graph partitioned across MPI processes, with a sequential baseline, 42 correctness tests and a benchmark harness.",
   points:[], tags:["Python","mpi4py","SciPy"]},
  {repo:"Networks-Project", title:"Enterprise Network Design: OSPF, BGP & SDN", cat:"Systems",
   desc:"Medium-scale enterprise network with multi-area OSPF, BGP to a simulated ISP, a centrally controlled SDN segment and a data-center bonus in EVE-NG.",
   points:[], tags:["Cisco Packet Tracer","OSPF","BGP","SDN"]}
];

const $ = s => document.querySelector(s);
const esc = s => (s||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const C = CONFIG, GH = `https://github.com/${C.github}`;

document.title = `${C.name} | AI & Machine Learning`;
$("#name").textContent = C.name + ".";
$("#tagline").textContent = C.tagline;
$("#intro").textContent = C.intro;
$("#gh-link").href = GH;
if (C.cv) $("#cv-link").href = C.cv; else $("#cv-link").remove();
$("#about-text").innerHTML = C.about.map(p=>`<p>${esc(p)}</p>`).join("");
$("#skills").innerHTML = Object.entries(C.skills).map(([g,l])=>`<p class="mono small muted">${esc(g)}</p><ul class="chips">${l.map(s=>`<li>${esc(s)}</li>`).join("")}</ul>`).join("");
$("#timeline").innerHTML = C.experience.map(e=>`<li><span class="when mono">${esc(e.when)}</span><h4>${esc(e.title)}<br><span class="muted">${esc(e.org)}</span></h4><p>${esc(e.text)}</p></li>`).join("");
$("#year").textContent = new Date().getFullYear();
const links = [[GH,"GitHub"]];
if (C.linkedin) links.push([C.linkedin,"LinkedIn"]);
if (C.email) links.unshift([`mailto:${C.email}`,"Email me"]);
$("#contact-links").innerHTML = links.map(([h,t],i)=>`<a class="btn ${i?"":"primary"}" href="${esc(h)}" target="_blank" rel="noopener">${t}</a>`).join("");

const root = document.documentElement;
if (localStorage.theme === "light") root.classList.add("light");
$("#theme").onclick = () => localStorage.theme = root.classList.toggle("light") ? "light" : "dark";

const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("in")), {threshold:.08});
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

const cats = ["All",...new Set(PROJECTS.map(p=>p.cat))];
$("#stats").innerHTML = `<li><b>${PROJECTS.length}</b><span>Projects</span></li><li><b>${cats.length-1}</b><span>Areas</span></li><li><b>E-JUST</b><span>Computer Science</span></li>`;

let filter = "All", stars = {};
const card = p => `
  <article class="card ${p.featured?"featured":""}">
    ${p.img?`<img class="shot" src="${p.img}" alt="${esc(p.title)}" loading="lazy">`:""}
    <div class="body">
      <span class="cat mono">${esc(p.cat)}${stars[p.repo]?` · ★ ${stars[p.repo]}`:""}</span>
      <h4>${esc(p.title)}</h4>
      <p>${esc(p.desc)}</p>
      ${p.points.length?`<ul>${p.points.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}
      <ul class="tags">${p.tags.map(t=>`<li>${esc(t)}</li>`).join("")}</ul>
      <div class="links"><a href="${GH}/${p.repo}" target="_blank" rel="noopener">View on GitHub ↗</a></div>
    </div>
  </article>`;
function render(){
  const list = PROJECTS.filter(p => filter==="All" || p.cat===filter).sort((a,b)=>(!!b.featured-!!a.featured));
  $("#repos").innerHTML = list.map(card).join("");
}
$("#filters").innerHTML = cats.map(l=>`<button class="${l==="All"?"on":""}" data-l="${esc(l)}">${esc(l)}</button>`).join("");
$("#filters").onclick = e => { const b=e.target.closest("button"); if(!b) return; filter=b.dataset.l;
  document.querySelectorAll("#filters button").forEach(x=>x.classList.toggle("on",x===b)); render(); };
render();

fetch(`https://api.github.com/users/${C.github}/repos?per_page=100`).then(r=>r.ok?r.json():[])
  .then(all=>{ all.forEach(r=>{ if(r.stargazers_count) stars[r.name]=r.stargazers_count; }); render(); }).catch(()=>{});
