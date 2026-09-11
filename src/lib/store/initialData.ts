// src/lib/store/initialData.ts

// Simple seeded random to keep data consistent across reloads
let seed = 12345;
function random() {
  const x = Math.sin(seed++) * 10000;
  return x - Math.floor(x);
}

function randomInt(min: number, max: number) {
  return Math.floor(random() * (max - min + 1)) + min;
}

function randomChoice<T>(arr: T[]): T {
  return arr[randomInt(0, arr.length - 1)];
}

const namesFemale = ["सुनीता", "रेखा", "माया", "पूजा", "संगीता", "आशा", "कविता", "गीता", "सरिता", "उषा", "कमला", "पार्वती", "राधा", "मीना", "सुषमा", "सुमित्रा", "नीता", "विमला", "लीला", "रंजना", "ममता", "पुष्पा", "आरती", "शीला", "सरला", "श्यामा", "किरण", "रमा", "शोभा", "उर्मिला", "सुजाता", "मंजू", "सविता", "तारा", "निर्मला", "लता", "कांता", "सुमन", "गायत्री", "सरस्वती", "ललिता", "सुशीला", "सुनीती", "शांति", "अंजली", "सुभाषिनी", "रुक्मिणी", "जानकी", "सुलोचना", "देविका", "रेणुका", "अमृता"];
const namesMale = ["अमित", "राहुल", "राजू", "राम", "श्याम", "सुनील", "अनिल", "दिनेश", "रमेश", "सुरेश", "महेश", "नरेश", "राजेश", "कमलेश", "विमलेश", "रोहित", "मोहित", "सोनू", "मोनू", "गोलू", "दीपक", "संदीप", "प्रदीप", "कुलदीप", "मंदीप", "अशोक", "विजय", "संजय", "अजय", "मुकेश", "राकेश", "प्रकाश", "विकास", "आकाश", "सूरज", "नीरज", "धीरज", "पंकज", "संजय", "संतोष"];
const surnames = ["पाटील", "शर्मा", "जोशी", "देवी", "वर्मा", "शेख", "कुमार", "सिंह", "दास", "चौधरी", "गुप्ता", "मिश्रा", "यादव", "ठाकुर", "पांडे", "तिवारी", "राव", "मोरे", "शिंदे", "कदम", "देशमुख", "पवार", "काले", "माने", "जाधव", "कांबले"];

export const initialLocations = [
  { id: "loc_1", name: "Squirrel Resort", type: "Resort" },
  { id: "loc_2", name: "One Mala", type: "Hall" },
  { id: "loc_3", name: "Amit Hall", type: "Hall" },
  { id: "loc_4", name: "Outside Event", type: "Outside" }
];

function generateWorkers() {
  const workers = [];
  let wId = 1;
  
  // 52 Women Cooks
  for (let i = 0; i < 52; i++) {
    workers.push({
      id: `w_${wId++}`,
      name: `${randomChoice(namesFemale)} ${randomChoice(surnames)}`,
      phone: `98${randomInt(10000000, 99999999)}`,
      role: "Women Cook",
      isActive: true,
      paymentType: "Daily",
      defaultRate: randomChoice([800, 850, 900])
    });
  }
  
  // 18 Helpers
  for (let i = 0; i < 18; i++) {
    workers.push({
      id: `w_${wId++}`,
      name: `${randomChoice([...namesFemale, ...namesMale])} ${randomChoice(surnames)}`,
      phone: `98${randomInt(10000000, 99999999)}`,
      role: "Helper",
      isActive: true,
      paymentType: "Daily",
      defaultRate: randomChoice([500, 600])
    });
  }
  
  // 10 Waiters
  for (let i = 0; i < 10; i++) {
    workers.push({
      id: `w_${wId++}`,
      name: `${randomChoice(namesMale)} ${randomChoice(surnames)}`,
      phone: `98${randomInt(10000000, 99999999)}`,
      role: "Waiter",
      isActive: true,
      paymentType: "Daily",
      defaultRate: randomChoice([500, 550])
    });
  }
  
  // 6 Cleaners
  for (let i = 0; i < 6; i++) {
    workers.push({
      id: `w_${wId++}`,
      name: `${randomChoice([...namesFemale, ...namesMale])} ${randomChoice(surnames)}`,
      phone: `98${randomInt(10000000, 99999999)}`,
      role: "Cleaner",
      isActive: true,
      paymentType: "Daily",
      defaultRate: randomChoice([400, 450])
    });
  }
  
  return workers;
}

export const initialWorkers = generateWorkers();

function generateEventsData() {
  const events = [];
  const assignments = [];
  const attendance = [];
  const availability = [];
  const payments = [];
  
  let eventId = 1;
  let assignmentId = 1;
  let attendanceId = 1;
  let paymentId = 1;
  let availId = 1;

  const eventTypes = ["Wedding", "Birthday", "Pooja", "Reception", "Party"];
  const customerNames = ["Rajesh Sharma", "Anil Gupta", "Priya Singh", "Kunal Verma", "Neha Joshi"];

  const startDate = new Date(2026, 0, 1); // Jan 1 2026
  const endDate = new Date(2026, 8, 30); // Sep 30 2026
  
  // Create an array of days
  const days = [];
  let d = new Date(startDate);
  while (d <= endDate) {
    days.push(new Date(d));
    d.setDate(d.getDate() + 1);
  }

  days.forEach(currentDate => {
    // Roughly 10-15% chance of event on a day
    if (random() < 0.15) {
      const dateStr = currentDate.toISOString().split('T')[0];
      const loc = randomChoice(initialLocations);
      const eType = randomChoice(eventTypes);
      const guests = eType === "Wedding" ? randomInt(100, 800) : randomInt(50, 300);
      
      const reqCooks = Math.max(2, Math.floor(guests / 50));
      const reqHelpers = Math.max(1, Math.floor(reqCooks / 2));
      const reqWaiters = Math.max(2, Math.floor(guests / 60));
      const reqCleaners = Math.max(1, Math.floor(guests / 150));
      
      const requirements = [
        { role: "Women Cook", count: reqCooks },
        { role: "Helper", count: reqHelpers },
        { role: "Waiter", count: reqWaiters },
        { role: "Cleaner", count: reqCleaners },
      ];
      
      const evtId = `e_${eventId++}`;
      events.push({
        id: evtId,
        name: `${randomChoice(customerNames)} - ${eType}`,
        type: eType,
        timings: eType === "Wedding" ? ["Morning", "Evening"] : (eType === "Party" ? ["Evening", "Night"] : [randomChoice(["Morning", "Afternoon", "Evening", "Night"])]), 
        date: dateStr,
        locationId: loc.id,
        status: currentDate < new Date(2026, 8, 18) ? "Completed" : "Confirmed", // Anything before Sep 18 is completed
        requirements,
        guests
      });
      
      const assignedWorkers = new Set();
      
      // Assign staff based on requirements
      requirements.forEach(req => {
        const eligible = initialWorkers.filter(w => w.role === req.role);
        // Shuffle eligible
        const shuffled = [...eligible].sort(() => random() - 0.5);
        const selected = shuffled.slice(0, Math.min(shuffled.length, req.count));
        
        selected.forEach(w => {
          // Mark as available
          events[events.length - 1].timings.forEach(t => availability.push({ id: `av_`, workerId: w.id, date: dateStr, timing: t, status: "Available" }));
          
          // Create assignment
          const rate = w.defaultRate + (loc.type === "Outside" ? 100 : 0);
          const asgId = `as_${assignmentId++}`;
          assignments.push({ id: asgId, workerId: w.id, eventId: evtId, role: w.role, rate });
          assignedWorkers.add(w.id);
          
          // Create attendance if past date
          if (currentDate <= new Date(2026, 8, 17)) {
            const r = random();
            let status = "Full Day";
            if (r > 0.85 && r < 0.95) status = "Half Day";
            else if (r >= 0.95) status = "Absent";
            
            const earned = status === "Full Day" ? rate : (status === "Half Day" ? rate / 2 : 0);
            attendance.push({ id: `att_${attendanceId++}`, assignmentId: asgId, status, earned });
          }
        });
      });
      
      // Mark some unassigned workers as available
      const unassigned = initialWorkers.filter(w => !assignedWorkers.has(w.id));
      const unassignedSubset = unassigned.sort(() => random() - 0.5).slice(0, Math.floor(unassigned.length * 0.3));
      unassignedSubset.forEach(w => {
        events[events.length - 1].timings.forEach(t => availability.push({ id: `av_`, workerId: w.id, date: dateStr, timing: t, status: "Available" }));
      });
    }
  });

  // Generate payments
  initialWorkers.forEach(w => {
    const wAssignments = assignments.filter(a => a.workerId === w.id);
    const wAttendance = attendance.filter(att => wAssignments.some(a => a.id === att.assignmentId));
    
    const totalEarned = wAttendance.reduce((acc, att) => acc + att.earned, 0);
    
    if (totalEarned > 0) {
      // Pay roughly 80% of earnings
      const paid = totalEarned * 0.8;
      const numPayments = Math.max(1, Math.floor(paid / 5000));
      const amountPer = Math.floor(paid / numPayments);
      
      for (let i = 0; i < numPayments; i++) {
        const d = new Date(startDate);
        d.setDate(d.getDate() + randomInt(15, 240));
        payments.push({
          id: `p_${paymentId++}`,
          workerId: w.id,
          date: d.toISOString().split('T')[0],
          amount: amountPer,
          type: random() > 0.3 ? "Settlement" : "Advance",
          method: random() > 0.5 ? "Cash" : "UPI"
        });
      }
    }
  });

  return { events, assignments, attendance, availability, payments };
}

const data = generateEventsData();

export const initialEvents = data.events;
export const initialAssignments = data.assignments;
export const initialAttendance = data.attendance;
export const initialAvailability = data.availability;
export const initialPayments = data.payments;


