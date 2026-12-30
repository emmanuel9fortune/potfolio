export const portfolio = {
  name: "Elvn Enterprise",
  role: "Software Development Company",
  location: "Nigeria",

  intro:
    "We design and build digital products that help people and businesses work with more clarity.",

  about:
    "At ELVN, we build useful products from idea to implementation. Our work spans web, backend, and mobile applications, pairing thoughtful design with practical engineering.",

  socials: {
    github: "https://github.com/emmanuel9fortune",
  },

  contact: {
    whatsapp: "+2347067172161",
    businessRegistration: "8615938",
  },

  skills: [
    "JavaScript",
    "React",
    "Rust",
    "React Native",
    "Node.js",
    "PHP",
    "Express",
    "Electron",
    "MongoDB",
    "MySQL",
    "PostgreSQL",
    "REST APIs",
    "Git",
    "Tailwind CSS",
  ],

  projects: [
    {
      number: "01",
      slug: "hotel-management-system",
      title: "Regal Empire Hotel Platform",
      description:
        "We built Regal Empire as a property management system for one physical hotel, connecting its public guest website and booking journey with a secure staff portal for front desk, service, finance, and hotel operations.",
      overview:
        "We connected the guest website and the hotel’s day-to-day operations in one platform. Guests can explore the property and book a stay, while staff use a secure portal with access based on their role.",
      modules: [
        {
          title: "Guest website & booking",
          summary: "A public front door for the hotel and its rooms, services, and booking journey.",
          items: ["Hotel information, rooms, facilities, restaurant, spa, gallery, and contact details", "Guests select dates and travelers, check availability, enter details, add rooms to a cart, and pay through the enabled gateway"],
        },
        {
          title: "Front desk & room inventory",
          summary: "Daily room and reservation work for the reception team.",
          items: ["Arrivals, departures, in-house guests, room readiness, reservations, room assignment and moves", "Check-in and check-out", "Room types and physical rooms, nightly prices, photos, housekeeping status, and operational status"],
        },
        {
          title: "Guest accounts & service sales",
          summary: "Stay charges and hotel services recorded in one operational flow.",
          items: ["Guest profiles, stay folios, charges, payments, balances, and printable invoices", "Restaurant, bar, spa, laundry, and other services", "Catalog items, unit prices, quantities, stock, discounts, extra charges, and paid or unpaid bills"],
        },
        {
          title: "Finance & reconciliation",
          summary: "A practical view of what was charged, received, spent, and settled.",
          items: ["Analytics, expenses, and daily close", "Reconcile bookings, gateway settlements, cash and bank receipts, refunds, and expenses", "Payment gateway configuration and payment records"],
        },
        {
          title: "Operations, access & site settings",
          summary: "Tools for keeping the property running and the portal controlled.",
          items: ["Housekeeping tasks and maintenance requests", "Staff accounts, roles, permissions, account status, activity records, and Super Admin access", "Hotel details, logo, public media, colors, social links, and seasonal decorations"],
        },
      ],
      bookingSteps: ["Choose dates & travelers", "Check availability", "Enter guest details", "Add rooms to cart", "Pay & verify"],
      roles: [
        { title: "Guest", text: "Explore the hotel, choose dates and travelers, check room availability, add a room to the cart, and pay. The stay becomes a confirmed reservation after payment is successfully verified." },
        { title: "Receptionist", text: "Review arrivals and departures, see in-house guests and room readiness, assign or move rooms, and complete check-in and check-out." },
        { title: "Service team", text: "Record restaurant, bar, spa, laundry, and other service sales, maintain item quantities, and track paid or unpaid bills." },
        { title: "Finance staff", text: "Review folios and payments, reconcile gateway settlements and cash or bank receipts, record expenses, close the day, and verify refund outcomes." },
        { title: "Super Admin", text: "Manage staff access, roles and permissions, review activity, and update hotel details, branding, public media, and site settings." },
      ],
      paymentNotes: [
        { title: "A payment attempt is not a booking", text: "A temporary room hold is not a confirmed reservation. The system confirms the reservation only after the gateway payment is successfully verified." },
        { title: "A recorded refund is not a money transfer", text: "The hotel handles refunds manually. Staff record the refund request, then verify and record the outcome after the hotel sends the money." },
      ],
      websiteUrl: "https://new-hotel.ellvvnn7.workers.dev/",
      adminUrl: "https://new-hotel.ellvvnn7.workers.dev/admin",
      tags: ["Property management", "Guest booking", "Hotel operations"],
      type: "Hospitality",
    },
    {
      number: "02",
      slug: "hospital-management-system",
      title: "Carepoint Hospital Management System",
      description:
        "We built Carepoint as a hospital operations platform that brings patient care and daily administration into one system. It connects patient records and antenatal care with clinical workflows, prescriptions and pharmacy, lab and scan requests, billing, stock operations, staff expenses, and transaction audits.",
      overview:
        "We designed Carepoint to bring patient care and hospital operations into one workflow. A central engineering challenge was supporting an existing hospital’s processes while moving its records from MongoDB into PostgreSQL. The platform includes migration tools for that transition.",
      modules: [
        {
          title: "Patient care records",
          summary: "Clinical context that staff can follow across a patient's care.",
          items: ["Patient records and antenatal cards", "Clinical notes, diagnoses, and vitals"],
        },
        {
          title: "Orders, pharmacy & results",
          summary: "From a clinical request through its fulfillment or result.",
          items: ["Prescriptions and pharmacy dispensing", "Laboratory and scan requests with result management"],
        },
        {
          title: "Hospital operations & billing",
          summary: "Administrative workflows connected to daily hospital activity.",
          items: ["Consumables and utilities workflows", "Checkout, debtor, and church billing", "Transaction audits and staff expenses"],
        },
        {
          title: "Access & activity",
          summary: "Controls and visibility across staff workflows.",
          items: ["Role-based permissions", "Staff activity history", "Real-time dashboard notifications"],
        },
      ],
      architecture: [
        { label: "Web application", value: "React + TypeScript" },
        { label: "Application server", value: "Express + Node.js" },
        { label: "Database", value: "PostgreSQL" },
        { label: "Deployment", value: "Windows centre server · local hospital network" },
      ],
      migration:
        "We built dedicated migration tools to support an existing hospital’s move from MongoDB records to PostgreSQL. The work centers on carrying forward established records and workflows as the hospital moves to the new data store.",
      tags: ["React", "TypeScript", "Express", "Node.js", "PostgreSQL", "Local network"],
      type: "Healthcare",
    },
  ],
};
