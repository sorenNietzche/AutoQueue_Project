# AutoQueue — Design Notes

**Student:** [Tombali Soren B.]  
**Section:** [IDA4]  
**Theme:** Automotive appointment scheduling and service monitoring

## 1. Target Audience
The primary users are vehicle owners who want to request a service schedule without physically waiting at the shop. The secondary users are receptionists, service advisors, and shop supervisors who organize appointments, assign bays, and update vehicle progress.

## 2. Persuasive Goal and Elements
The persuasive goal is to encourage customers to request an appointment before visiting the shop, helping reduce unnecessary lining up and making workshop arrivals easier to organize. 
## 3. Four POUR Accessibility Findings
- **Perceivable:** Text uses a readable size and strong foreground/background contrast. Service states include written labels, not color alone. 
- **Operable:** Navigation and form controls can be reached using a keyboard. Focus indicators are visible.
- **Understandable:** Pages use consistent navigation, familiar wording, clear form labels, and hint/error guidance. 
- **Robust:** All visual styling is held in the single external `css/style.css` file, with no inline style attributes. The site uses standard HTML elements, semantic landmarks, native form controls, and responsive CSS intended to work in current browsers and assistive technologies.

## 4. Two Design Trade-offs
1. **Appointment slots versus walk-ins:** A fully booked calendar may reduce flexibility for urgent or unexpected work. The concept therefore explains that staff should keep capacity for walk-ins and urgent safety concerns rather than treating every slot as guaranteed.
2. **Detailed information versus simple forms:** Collecting vehicle and contact details helps the shop prepare, but too many fields can discourage users. The booking form asks for essential details and makes additional concerns optional.

## 5. Ethical Consideration
A real appointment system would handle names, phone numbers, email addresses, plate numbers, and vehicle service histories. These details should be protected with authentication,secure transmission and storage,and clear customer consent. The prototype avoids real personal information and uses fictional sample data. It also avoids claiming that estimated service times are guaranteed, because repair work can change after inspection.

## 6. Credits
The AutoQueue name, page text, layouts, CSS, JavaScript interactions, SVG illustrations,ChatGPT for the styling and sample audio were created for this student project. The chart uses fictional data created only to demonstrate a labeled chart and its text equivalent. No actual auto shop, customer, mechanic, or vehicle record is represented.
